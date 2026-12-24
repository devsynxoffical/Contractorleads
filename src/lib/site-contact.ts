/**
 * Public contact details for the floating contact widget (and anywhere else a
 * public phone, email or WhatsApp link is shown).
 *
 * phone and whatsapp are blank until the real numbers are provided. The widget
 * hides any channel whose value is blank, so a placeholder number is never
 * shown. To turn the call and WhatsApp buttons on, set `phone` and `whatsapp`
 * to the number in international format, digits only (no +, spaces or dashes),
 * e.g. a US number 1 (555) 234-5678 becomes "15552345678".
 */
export const SITE_CONTACT = {
  email: "hello@contractorleads.us",
  phone: "13312843670",
  whatsapp: "13312843670",
} as const;

/** The US number as people read it and as schema.org expects it. */
export const SITE_PHONE_DISPLAY = "+1 (331) 284-3670";
export const SITE_PHONE_E164 = "+13312843670";

/**
 * Prefilled WhatsApp greeting. Names the company, the website and, when
 * known, the page the visitor was on, so the chat opens with context.
 */
export function whatsappGreeting(pathname?: string | null): string {
  const page = pathname && pathname !== "/" ? `contractorleads.us${pathname}` : "contractorleads.us";
  return `Hello Contractor Leads, I found you on ${page} and I have a question.`;
}

/** wa.me link for a digits-only international number. */
export function whatsappLink(digits: string, message?: string): string {
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** tel: link for a digits-only international number. */
export function telLink(digits: string): string {
  return `tel:+${digits}`;
}
