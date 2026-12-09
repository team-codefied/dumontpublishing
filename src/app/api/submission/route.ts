import { landing } from "@/content/landing";

/**
 * Receives a manuscript submission from the homepage and emails it, with the
 * sample chapters attached, through Resend.
 *
 * Uses the same environment variables as the enquiry form:
 *   RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL
 * Until they are set the route answers 503 and the form says so plainly.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_FILE_BYTES = 3 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const ALLOWED_EXTENSIONS = /\.(pdf|docx?)$/i;

const text = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);
const oneOf = (value: string, options: readonly string[]) => (options.includes(value) ? value : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (text(body.company, 100) !== "") return Response.json({ ok: true });

  const name = text(body.name, 120);
  const email = text(body.email, 200);
  const genre = oneOf(text(body.genre, 80), landing.consult.genres);
  const stage = oneOf(text(body.stage, 80), landing.consult.stages);
  const synopsis = text(body.synopsis, 5000);

  if (name.length < 2 || !EMAIL.test(email) || body.consent !== true) {
    return Response.json({ error: "validation" }, { status: 422 });
  }

  let attachment: { filename: string; content: string } | undefined;
  const file = body.file as { name?: unknown; type?: unknown; data?: unknown } | undefined;
  if (file && typeof file === "object") {
    const filename = text(file.name, 150).replace(/[^\w .()-]/g, "_");
    const content = typeof file.data === "string" ? file.data : "";
    const bytes = Math.floor((content.length * 3) / 4);
    const typeOk = ALLOWED_TYPES.has(String(file.type)) || ALLOWED_EXTENSIONS.test(filename);
    if (!filename || !content || bytes > MAX_FILE_BYTES || !typeOk || !/^[A-Za-z0-9+/=]+$/.test(content)) {
      return Response.json({ error: "validation" }, { status: 422 });
    }
    attachment = { filename, content };
  }

  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) {
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Genre: ${genre || "—"}`,
    `Manuscript stage: ${stage || "—"}`,
    `Sample chapters: ${attachment ? attachment.filename : "not attached"}`,
    "",
    "Synopsis:",
    synopsis || "—",
  ];

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: ENQUIRY_FROM_EMAIL,
      to: [ENQUIRY_TO_EMAIL],
      reply_to: email,
      subject: `Manuscript submission — ${genre || "General"} — ${name}`,
      text: lines.join("\n"),
      attachments: attachment ? [attachment] : undefined,
    }),
  });

  if (!response.ok) return Response.json({ error: "delivery" }, { status: 502 });
  return Response.json({ ok: true });
}
