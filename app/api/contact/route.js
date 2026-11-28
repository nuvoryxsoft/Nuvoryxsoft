import nodemailer from "nodemailer";

export const runtime = "nodejs";

const DEFAULT_RECIPIENT = "contact.nuvoryxsoft@gmail.com";
const MAX_FIELDS = 30;
const MAX_VALUE_LENGTH = 4000;

function text(value, limit = MAX_VALUE_LENGTH) {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function jsonError(message, status) {
  return Response.json({ error: message }, { status });
}

export async function POST(request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 20000) {
    return jsonError("This request is too large. Please shorten the details.", 413);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonError("The request could not be read. Please try again.", 400);
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonError("Please submit a valid request.", 400);
  }

  // Ignore automated submissions that fill the hidden honeypot field.
  if (text(payload.website, 200)) return Response.json({ ok: true });

  const entries = Object.entries(
    payload.fields && typeof payload.fields === "object" && !Array.isArray(payload.fields)
      ? payload.fields
      : {},
  )
    .slice(0, MAX_FIELDS)
    .map(([label, value]) => [
      text(label, 100).replace(/[\r\n:]+/g, " "),
      text(value),
    ])
    .filter(([label, value]) => label && value);

  if (!entries.length) {
    return jsonError("Please add some details to your request.", 400);
  }

  const source =
    text(payload.source, 100).replace(/[\r\n]+/g, " ") || "Website form";
  const subject = text(payload.subject, 120).replace(/[\r\n]+/g, " ");
  const emailFromPayload = text(payload.email, 254).toLowerCase();
  const emailFromFields = entries.find(([label]) => /email/i.test(label))?.[1] || "";
  const replyTo = emailFromPayload || emailFromFields;
  if (replyTo && !isEmail(replyTo)) {
    return jsonError("Enter a valid email address.", 400);
  }

  const host = process.env.SMTP_HOST || "smtp.hostinger.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASS;
  const recipient = process.env.CONTACT_TO || DEFAULT_RECIPIENT;
  if (!user || !password || !Number.isInteger(port) || !isEmail(recipient)) {
    return jsonError(
      "Email delivery is not configured yet. Please email contact.nuvoryxsoft@gmail.com directly.",
      503,
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE.toLowerCase() === "true"
      : port === 465,
    auth: { user, pass: password },
    connectionTimeout: 12000,
    greetingTimeout: 12000,
    socketTimeout: 15000,
  });

  const lines = [
    `Source: ${source}`,
    ...(subject ? [`Request: ${subject}`] : []),
    "",
    ...entries.map(([label, value]) => `${label}: ${value}`),
  ];

  try {
    await transporter.sendMail({
      from: `Nuvoryx Website <${user}>`,
      to: recipient,
      ...(replyTo ? { replyTo } : {}),
      subject: `Website request — ${source}${subject ? `: ${subject}` : ""}`.slice(0, 180),
      text: lines.join("\n"),
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[contact-mail] SMTP delivery failed:", error?.message || "unknown error");
    return jsonError(
      "We could not deliver your request right now. Please try again or email contact.nuvoryxsoft@gmail.com.",
      502,
    );
  }
}
