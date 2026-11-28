export const CONTACT_EMAIL = "contact.nuvoryxsoft@gmail.com";

export async function sendWebsiteInquiry(payload) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      result.error || "We could not send your request. Please try again.",
    );
  }

  return result;
}

export function createContactMailto(subject, body) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
