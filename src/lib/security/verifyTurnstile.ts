type TurnstileResult = {
  success: boolean;
  hostname?: string;
  action?: string;
  "error-codes"?: string[];
};

export async function verifyTurnstile(
  token: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret || !token || token.length > 2048) {
    return false;
  }

  const allowedHostnames = new Set([
    "elessenlabs.com",
    "www.elessenlabs.com",
  ]);

  if (process.env.NODE_ENV === "development") {
    allowedHostnames.add("localhost");
  }

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          secret,
          response: token,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      }
    );

    if (!response.ok) {
      return false;
    }

    const result: TurnstileResult =
      await response.json();

    return (
      result.success === true &&
      result.action === "marketplace_proposal" &&
      typeof result.hostname === "string" &&
      allowedHostnames.has(result.hostname)
    );
  } catch {
    console.error("Turnstile verification failed.");
    return false;
  }
}