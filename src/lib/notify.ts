import "server-only";
import type { WaitlistEntry } from "./waitlist";

export async function notifySignUp(entry: WaitlistEntry) {
  const { RESEND_API_KEY, WAITLIST_NOTIFY_TO, WAITLIST_NOTIFY_FROM } = process.env;
  if (!RESEND_API_KEY || !WAITLIST_NOTIFY_TO || !WAITLIST_NOTIFY_FROM) {
    console.warn("Waitlist sign-up saved, but email alerts are not configured.");
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: WAITLIST_NOTIFY_FROM,
      to: WAITLIST_NOTIFY_TO,
      subject: `Idey waitlist: ${entry.organisation} (${entry.type})`,
      text: [
        `Name: ${entry.name}`,
        `Role: ${entry.role}`,
        `Organisation: ${entry.organisation}`,
        `Type: ${entry.type}`,
        `Size: ${entry.size} ${entry.type === "Estate" ? "houses" : "staff"}`,
        `WhatsApp: ${entry.whatsapp}`,
        `Message them: https://wa.me/${entry.whatsapp.slice(1)}`,
      ].join("\n"),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Resend: ${response.status} ${await response.text()}`);
}
