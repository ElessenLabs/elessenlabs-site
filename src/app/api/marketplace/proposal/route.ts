import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { verifyTurnstile } from "../../../../lib/security/verifyTurnstile";
import { Resolver } from "node:dns/promises";
import { getCountry } from "../../../../data/countries";

import {
  platforms,
  allModules,
  revenueModels,
  timelineOptions,
  customRequirements,
  resolveDependencies,
  calculateMarketplacePrice,
} from "../../../../data/marketplaceModules";

import {
  sendMarketplaceProposal,
  type MarketplaceProposal,
} from "../../../../lib/email/sendMarketplaceProposal";

export const runtime = "nodejs";

const MAX_BODY_SIZE = 20000;
const RATE_LIMIT = 3;
const RATE_WINDOW = 15 * 60 * 1000;

const rateLimits = new Map<
  string,
  { count: number; expires: number }
>();

function failure(message: string, status = 400) {
  return NextResponse.json(
    {
      success: false,
      error: message,
    },
    { status }
  );
}

function isRateLimited(key: string) {
  const now = Date.now();

  for (const [id, entry] of rateLimits) {
    if (entry.expires <= now) {
      rateLimits.delete(id);
    }
  }

  const existing = rateLimits.get(key);

  if (existing) {
    if (existing.count >= RATE_LIMIT) {
      return true;
    }

    existing.count += 1;
    return false;
  }

  if (rateLimits.size >= 10000) {
    return true;
  }

  rateLimits.set(key, {
    count: 1,
    expires: now + RATE_WINDOW,
  });

  return false;
}

function readText(
  body: Record<string, unknown>,
  field: string,
  maxLength: number,
  required = false
): string {
  const value = body[field];

  if (value === undefined && !required) {
    return "";
  }

  if (typeof value !== "string") {
    throw new Error(`Invalid ${field}.`);
  }

  const cleaned = value.trim();

  if (required && !cleaned) {
    throw new Error(`${field} is required.`);
  }

  if (cleaned.length > maxLength) {
    throw new Error(`${field} is too long.`);
  }

  return cleaned;
}

function readArray(
  body: Record<string, unknown>,
  field: string,
  allowedValues: string[]
): string[] {
  const value = body[field];

  if (
    !Array.isArray(value) ||
    value.length > allowedValues.length ||
    !value.every(
      (item) =>
        typeof item === "string" &&
        allowedValues.includes(item)
    )
  ) {
    throw new Error(`Invalid ${field} selection.`);
  }

  return [...new Set(value)] as string[];
}

async function verifyEmailDomain(
  email: string
): Promise<boolean> {
  const domain = email.split("@")[1]?.toLowerCase();

  if (
    !domain ||
    domain.length > 253 ||
    !domain.includes(".") ||
    !domain.split(".").every(
      (label) =>
        /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)
    )
  ) {
    return false;
  }

  const resolver = new Resolver({
    timeout: 2000,
    tries: 1,
  });

  try {
    const records = await resolver.resolveMx(domain);

    return (
      records.length > 0 &&
      records.every(
        (record) =>
          record.exchange !== "" &&
          record.exchange !== "."
      )
    );
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;

    if (code === "ENOTFOUND") return false;
    if (code !== "ENODATA") throw error;

    const results = await Promise.allSettled([
      resolver.resolve4(domain),
      resolver.resolve6(domain),
    ]);

    if (
      results.some(
        (result) =>
          result.status === "fulfilled" &&
          result.value.length > 0
      )
    ) {
      return true;
    }

    for (const result of results) {
      if (result.status === "rejected") {
        const reason = result.reason?.code;

        if (
          reason !== "ENODATA" &&
          reason !== "ENOTFOUND"
        ) {
          throw result.reason;
        }
      }
    }

    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    // Reject cross-origin browser submissions.

    const origin = request.headers.get("origin");

    if (
      origin &&
      origin !== request.nextUrl.origin
    ) {
      return failure("Invalid request origin.", 403);
    }

    // Only accept JSON submissions.

    const contentType =
      request.headers.get("content-type") || "";

    if (
      !contentType
        .toLowerCase()
        .startsWith("application/json")
    ) {
      return failure(
        "Unsupported request format.",
        415
      );
    }

    // Limit request size.

    const declaredLength = Number(
      request.headers.get("content-length") || 0
    );

    if (declaredLength > MAX_BODY_SIZE) {
      return failure("Request is too large.", 413);
    }

    const reader = request.body?.getReader();

    if (!reader) {
      return failure("Request body is missing.");
    }

    const decoder = new TextDecoder();
    let rawBody = "";
    let bytesRead = 0;

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      bytesRead += value.byteLength;

      if (bytesRead > MAX_BODY_SIZE) {
        await reader.cancel();

        return failure("Request is too large.", 413);
      }

      rawBody += decoder.decode(value, {
        stream: true,
      });
    }

    rawBody += decoder.decode();

    let parsed: unknown;

    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return failure("Invalid request data.");
    }

    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      return failure("Invalid request data.");
    }

    const body = parsed as Record<string, unknown>;

    // Reject automated submissions using the spam trap.

    if (
      typeof body.honeypot !== "string" ||
      body.honeypot.trim() !== ""
    ) {
      return failure("Unable to process request.");
    }

    // Verify human interaction before processing the proposal.

const turnstileToken = body.turnstileToken;

if (
  typeof turnstileToken !== "string" ||
  !turnstileToken ||
  turnstileToken.length > 2048
) {
  return failure(
    "Please complete the security verification.",
    403
  );
}

const verified = await verifyTurnstile(turnstileToken);

if (!verified) {
  return failure(
    "Security verification failed. Please try again.",
    403
  );
}

    // Contact permission is mandatory.

    if (body.consent !== true) {
      return failure(
        "Contact permission is required."
      );
    }

    let proposal: MarketplaceProposal;

    try {
      const name = readText(
        body,
        "name",
        120,
        true
      );

      const email = readText(
        body,
        "email",
        254,
        true
      ).toLowerCase();

      const industry = readText(
        body,
        "industry",
        120,
        true
      );

      const countryCode = readText(
  body,
  "country",
  2,
  true
);

const selectedCountry = getCountry(countryCode);

if (!selectedCountry) {
  throw new Error("Please select a valid country.");
}

const country = selectedCountry.name;

      if (
        !/^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/.test(
          email
        )
      ) {
        throw new Error(
          "Please enter a valid email address."
        );
      }

      // Validate platform selection.

      const platformId = readText(
        body,
        "platformId",
        50,
        true
      );

      const platform = platforms.find(
        (item) => item.id === platformId
      );

      if (!platform) {
        throw new Error(
          "Invalid platform selection."
        );
      }

      // Validate optional modules.

      const moduleIds = readArray(
        body,
        "moduleIds",
        allModules.map((module) => module.id)
      );

      const resolvedIds =
        resolveDependencies(moduleIds);

      const hasMobile = platform.channels.some(
        (channel) =>
          channel === "ios" ||
          channel === "android"
      );

      const incompatibleModules =
        allModules.filter(
          (module) =>
            resolvedIds.includes(module.id) &&
            module.mobileRequired &&
            !hasMobile
        );

      if (incompatibleModules.length > 0) {
        throw new Error(
          "One or more selected features require a mobile application."
        );
      }

      if (
        resolvedIds.some(
          (id) => !moduleIds.includes(id)
        )
      ) {
        throw new Error(
          "Required features are missing. Please review your configuration."
        );
      }

      // Validate licensing preference.

      const licence = readText(
        body,
        "licence",
        30,
        true
      );

      if (
        licence !== "managed" &&
        licence !== "perpetual"
      ) {
        throw new Error(
          "Invalid licensing selection."
        );
      }

      const revenueModel = readText(
        body,
        "revenueModel",
        120
      );

      if (
        revenueModel &&
        !revenueModels.includes(revenueModel)
      ) {
        throw new Error(
          "Invalid revenue model."
        );
      }

      const timeline = readText(
        body,
        "timeline",
        120
      );

      if (
        timeline &&
        !timelineOptions.includes(timeline)
      ) {
        throw new Error(
          "Invalid launch timeline."
        );
      }

      const requirements = readArray(
        body,
        "requirements",
        customRequirements
      );

      const website = readText(
        body,
        "website",
        500
      );

      if (website) {
        try {
          const url = new URL(
            /^https?:\/\//i.test(website)
              ? website
              : `https://${website}`
          );

          if (
            !["http:", "https:"].includes(
              url.protocol
            ) ||
            !url.hostname.includes(".") ||
            url.username ||
            url.password
          ) {
            throw new Error();
          }
        } catch {
          throw new Error(
            "Please enter a valid website address."
          );
        }
      }

      proposal = {
        name,
        email,
        industry,
        country,
        platformId,
        moduleIds: resolvedIds,
        licence,
        company: readText(body, "company", 160),
        website,
        revenueModel,
        timeline,
        budget: readText(body, "budget", 100),
        requirements,
        notes: readText(body, "notes", 3000),
        budgetEnquiry: body.budgetEnquiry === true,
        consent: true,
      };
    } catch (error) {
      return failure(
        error instanceof Error
          ? error.message
          : "Invalid proposal configuration."
      );
    }

    // Basic rate limiting.

    const ip =
      request.headers
        .get("x-vercel-forwarded-for")
        ?.split(",")[0]
        ?.trim() ||
      "unknown";

    if (
      isRateLimited(`ip:${ip}`) ||
      isRateLimited(`email:${proposal.email}`)
    ) {
      return failure(
        "Too many requests. Please try again in 15 minutes.",
        429
      );
    }

    // Independently calculate server-side pricing.
    // Never trust pricing supplied by the browser.

    const pricing = calculateMarketplacePrice(
      proposal.platformId,
      proposal.moduleIds
    );

    if (
      !Number.isFinite(pricing.setupTotal) ||
      pricing.moduleCount !==
        proposal.moduleIds.length
    ) {
      return failure(
        "Unable to validate marketplace pricing."
      );
    }


    try {
  const validDomain = await verifyEmailDomain(
    proposal.email
  );

  if (!validDomain) {
    return failure(
      "Please check your email address. This email domain cannot receive mail."
    );
  }
} catch {
  return failure(
    "Email verification is temporarily unavailable. Please try again shortly.",
    503
  );
}

    // Generate a unique proposal reference.

    const reference =
      `EL-MP-${randomUUID()
        .slice(0, 12)
        .toUpperCase()}`;

    // Send internal and customer emails.

    const delivery = await sendMarketplaceProposal(
      proposal,
      reference
    );

    return NextResponse.json({
      success: true,
      reference,
      confirmationSent:
        delivery.confirmationSent,
    });
  } catch {
    console.error(
      "Marketplace proposal submission failed."
    );

    return failure(
      "We could not submit your proposal at this time. Please try again shortly.",
      500
    );
  }
}