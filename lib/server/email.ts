/**
 * Transactional email through the Resend API (see docs/authentication.md for
 * the RESEND_API_KEY and PAWSHION_EMAIL_FROM settings).
 *
 * Returns what actually happened so callers never claim an email was sent
 * when it was not.
 */
export type EmailStatus = "sent" | "unconfigured" | "failed";

export async function sendEmail(message: { to: string; subject: string; text: string }): Promise<EmailStatus> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.PAWSHION_EMAIL_FROM;
  if (!apiKey || !from) return "unconfigured";
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [message.to], subject: message.subject, text: message.text }),
      signal: AbortSignal.timeout(10000),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
