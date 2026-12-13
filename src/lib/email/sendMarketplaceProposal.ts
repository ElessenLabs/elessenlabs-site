import { Resend } from "resend";

import {
  calculateMarketplacePrice,
  formatPrice,
} from "../../data/marketplaceModules";

export type MarketplaceProposal = {
  industry: string;
  platformId: string;
  moduleIds: string[];
  licence: "managed" | "perpetual";
  name: string;
  email: string;
  company: string;
  website: string;
  country: string;
  revenueModel: string;
  timeline: string;
  budget: string;
  requirements: string[];
  notes: string;
  budgetEnquiry: boolean;
  consent: boolean;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid #eee;color:#666;font-size:13px;vertical-align:top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:12px 0 12px 16px;border-bottom:1px solid #eee;color:#222;font-size:13px;font-weight:600;text-align:right;overflow-wrap:anywhere;">
        ${escapeHtml(value || "Not specified")}
      </td>
    </tr>
  `;
}

function heading(title: string) {
  return `
    <h3 style="margin:28px 0 10px;font-size:16px;color:#222;">
      ${escapeHtml(title)}
    </h3>
  `;
}

function table(content: string) {
  return `
    <table role="presentation" style="width:100%;border-collapse:collapse;">
      ${content}
    </table>
  `;
}

function emailTemplate(
  title: string,
  introduction: string,
  content: string,
  reference: string
) {
  return `
    <div style="background:#f6f7f9;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#343e48;">
      <div style="max-width:620px;margin:0 auto;">

        <div style="background:#222C36;padding:24px 28px;border-radius:16px 16px 0 0;">
          <img
            src="https://www.elessenlabs.com/logo.png"
            alt="Elessen Labs"
            style="height:34px;"
          />
        </div>

        <div style="background:#ffffff;padding:28px;border-radius:0 0 16px 16px;">

          <p style="font-size:11px;letter-spacing:2px;font-weight:600;color:#C94A03;margin:0 0 12px;">
            MARKETPLACE-AS-A-SERVICE
          </p>

          <h1 style="font-size:26px;line-height:1.2;color:#222;margin:0 0 16px;">
            ${escapeHtml(title)}
          </h1>

          <p style="font-size:14px;line-height:1.7;color:#555;">
            ${escapeHtml(introduction)}
          </p>

          <p style="font-size:12px;color:#777;">
            Reference: ${escapeHtml(reference)}
          </p>

          ${content}

          <div style="border-top:1px solid #eee;margin-top:28px;padding-top:20px;font-size:12px;line-height:1.7;color:#777;">
            All prices are indicative and in USD.
            Infrastructure, third-party fees, custom requirements
            and applicable taxes are excluded.
            Final pricing and licensing terms are subject to
            an individual proposal.
          </div>

          <p style="font-size:14px;line-height:1.6;margin-top:24px;">
            <strong>Tanya Emma</strong><br/>
            Founder, Elessen Labs
          </p>

        </div>

        <p style="text-align:center;font-size:12px;color:#888;margin-top:20px;">
          © ${new Date().getFullYear()} Elessen Labs<br/>
          <a href="https://www.elessenlabs.com" style="color:#888;">
            www.elessenlabs.com
          </a>
        </p>

      </div>
    </div>
  `;
}

export async function sendMarketplaceProposal(
  proposal: MarketplaceProposal,
  reference: string
) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error("Email service is not configured.");
  }

  const resend = new Resend(apiKey);

  const pricing = calculateMarketplacePrice(
    proposal.platformId,
    proposal.moduleIds
  );

  const managed = proposal.licence === "managed";

  const configuration = `
    ${heading("Marketplace configuration")}

    ${table(
      row("Industry", proposal.industry) +
      row("Platforms", pricing.platform.name) +
      row("Optional modules", String(pricing.moduleCount)) +
      row(
        "Software licence",
        managed
          ? `${pricing.licensingTier.name} managed licence`
          : "Perpetual licence"
      )
    )}

    ${heading("Implementation breakdown")}

    ${table(
      row(
        "Marketplace essentials",
        formatPrice(pricing.basePrice)
      ) +
      row(
        pricing.platform.name,
        formatPrice(pricing.platformPrice)
      ) +
      pricing.selectedModules
        .map((module) =>
          row(
            module.name,
            formatPrice(module.setupPrice)
          )
        )
        .join("")
    )}

    <div style="background:#f6f7f9;border-radius:12px;padding:22px;margin-top:24px;">

      <p style="font-size:12px;color:#666;margin:0;">
        Estimated implementation
      </p>

      <p style="font-size:32px;font-weight:700;color:#C94A03;margin:6px 0 18px;">
        ${formatPrice(pricing.setupTotal)}
      </p>

      <p style="font-size:12px;color:#666;margin:0;">
        Software licence
      </p>

      <p style="font-size:22px;font-weight:600;color:#222;margin:6px 0;">
        ${
          managed
            ? `${formatPrice(pricing.monthlyPrice)}/month`
            : "Separately quoted"
        }
      </p>

      ${
        managed
          ? `
            <div style="border-top:1px solid #ddd;margin-top:18px;padding-top:14px;">
              <p style="font-size:12px;color:#666;margin:0;">
                Estimated first-year software investment
              </p>
              <p style="font-size:20px;font-weight:600;margin:6px 0;">
                ${formatPrice(pricing.firstYearTotal)}
              </p>
            </div>
          `
          : ""
      }

    </div>
  `;

  const project = `
    ${heading("Project requirements")}

    ${table(
      row("Revenue model", proposal.revenueModel) +
      row("Target launch", proposal.timeline) +
      row("Available budget (USD)", proposal.budget) +
      row(
        "Budget-based implementation",
        proposal.budgetEnquiry ? "Yes" : "No"
      ) +
      row(
        "Additional requirements",
        proposal.requirements.join(", ") || "None selected"
      )
    )}

    ${
      proposal.notes
        ? `
          ${heading("Additional notes")}
          <p style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.7;color:#555;">
            ${escapeHtml(proposal.notes)}
          </p>
        `
        : ""
    }
  `;

  const contact = `
    ${heading("Customer details")}

    ${table(
      row("Full name", proposal.name) +
      row("Email", proposal.email) +
      row("Company", proposal.company) +
      row("Country", proposal.country) +
      row("Website", proposal.website) +
      row("Contact permission", "Confirmed")
    )}
  `;

  // Send the internal notification first.

  const adminResult = await resend.emails.send({
    from: "Elessen Labs <hello@elessenlabs.com>",
    to: [
      "hello@elessenlabs.com",
      "tanya@elessenlabs.com",
    ],
    replyTo: proposal.email,
    subject: `New marketplace proposal — ${reference}`,
    html: emailTemplate(
      "New marketplace proposal",
      `${proposal.name} has submitted a marketplace configuration for review.`,
      contact + configuration + project,
      reference
    ),
  });

  if (adminResult.error || !adminResult.data?.id) {
    console.error(
      "Marketplace admin email failed:",
      adminResult.error?.name
    );

    throw new Error("Proposal delivery failed.");
  }

  // Send the customer confirmation only after
  // the internal proposal has been accepted.

  let confirmationSent = false;

  try {
    const customerResult = await resend.emails.send({
      from: "Elessen Labs <hello@elessenlabs.com>",
      to: proposal.email,
      replyTo: "hello@elessenlabs.com",
      subject: `Your marketplace configuration — ${reference}`,
      html: emailTemplate(
        "Your marketplace configuration",
        `Hi ${proposal.name}, thank you for configuring your marketplace with Elessen Labs. We have received your request and will review your requirements before contacting you about the next steps.`,
        configuration + project,
        reference
      ),
    });

    confirmationSent = Boolean(
      !customerResult.error && customerResult.data?.id
    );

    if (!confirmationSent) {
      console.error(
        "Marketplace confirmation email failed:",
        reference
      );
    }
  } catch {
    console.error(
      "Marketplace confirmation email failed:",
      reference
    );
  }

  return {
    adminSent: true,
    confirmationSent,
  };
}