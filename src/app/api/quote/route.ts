/**
 * Receives the quote request forms from the redesigned pages and emails them
 * through Resend. It uses the same environment variables as the other forms:
 *   RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL
 * Until they are set the route answers 503 and the form says so plainly — it
 * never pretends a request was delivered.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const STAGES = ["Finished manuscript", "Draft in progress", "Idea only (ghostwriting)"];
const SERVICES = [
  "Book Writing",
  "Book Publishing",
  "Cover Design",
  "Editing & Proofreading",
  "Audiobooks",
  "Book Marketing",
  "Book Printing",
  "Formatting & Typesetting",
  "Distribution",
  "Not sure yet",
];
const SERVICE_KEYS: Record<string, string> = {
  "book-writing": "Book Writing",
  "book-publishing": "Book Publishing",
  "cover-design": "Cover Design",
  "editing-proofreading": "Editing & Proofreading",
  "audiobooks": "Audiobooks",
  "book-marketing": "Book Marketing",
  "book-printing": "Book Printing",
  "formatting-typesetting": "Formatting & Typesetting",
  "unsure": "Not sure yet",
};

const text = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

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
  if (name.length < 2 || !EMAIL.test(email) || body.consent !== true) {
    return Response.json({ error: "validation" }, { status: 422 });
  }

  const stage = text(body.stage, 80);
  const service = text(body.service, 80);
  const services = (Array.isArray(body.services) ? body.services : [])
    .map((key) => SERVICE_KEYS[String(key)])
    .filter(Boolean);

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Manuscript stage: ${STAGES.includes(stage) ? stage : "—"}`,
    `Service you need: ${SERVICES.includes(service) ? service : "—"}`,
    `Services selected: ${services.length ? services.join(", ") : "—"}`,
    `Approximate word count: ${text(body.words, 40) || "—"}`,
    `Sent from: ${text(body.page, 120) || "—"}`,
    "",
    "About the book:",
    text(body.about, 5000) || "—",
  ];

  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) {
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: ENQUIRY_FROM_EMAIL,
      to: [ENQUIRY_TO_EMAIL],
      reply_to: email,
      subject: `Quote request — ${service || services[0] || "General"} — ${name}`,
      text: lines.join("\n"),
    }),
  });

  if (!response.ok) return Response.json({ error: "delivery" }, { status: 502 });
  return Response.json({ ok: true });
}
