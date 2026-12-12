import { FREE_EMAIL_PROVIDERS } from "@/lib/email-verifier";
import { plausiblePersonName } from "@/lib/services/owner-discovery";
import { coreNameTokens, strictBusinessNameMatch } from "@/lib/services/business-match";
import { phoneMatchKey, websiteDomain } from "@/lib/services/lead-identity";

/**
 * One place that decides what may be shown or exported as a lead's owner.
 *
 * Stored owner fields came from several sources over time and some do not
 * belong together: a person whose title names another company, an email on
 * another company's domain, a "direct" phone that is the main line. Each
 * field is checked against the business and against the owner's own name.
 * A field that fails is withheld, with the reason, instead of being shown.
 */

export type OwnerSourceLead = {
  businessName: string;
  website?: string | null;
  phone?: string | null;
  ownerName?: string | null;
  ownerTitle?: string | null;
  ownerSourceUrl?: string | null;
  linkedinOwnerUrl?: string | null;
  decisionMakerName?: string | null;
  decisionMakerTitle?: string | null;
  decisionMakerRole?: string | null;
  decisionMakerEmail?: string | null;
  decisionMakerEmailVerification?: string | null;
  decisionMakerDirectPhone?: string | null;
  decisionMakerPhoneType?: string | null;
  decisionMakerLinkedIn?: string | null;
  decisionMakerSource?: string | null;
};

export type OwnerView = {
  name: string | null;
  title: string | null;
  email: string | null;
  /** True only when a mail server confirmed this exact mailbox. */
  emailConfirmed: boolean;
  /** A number for the owner that is different from the business line. */
  phone: string | null;
  linkedin: string | null;
  sourceUrl: string | null;
  /** Plain reasons for anything withheld. Empty when the data is consistent. */
  withheld: string[];
};

const ROLE_LOCAL =
  /^(info|contact|contactus|support|sales|office|admin|help|hello|service|services|team|mail|enquiries|inquiries|billing|accounts|jobs|careers|marketing|dispatch|estimates|quotes|noreply|no-reply|webmaster)$/i;

function clean(value?: string | null): string {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

function nameParts(name: string): { first: string; last: string } {
  const parts = name
    .toLowerCase()
    .replace(/[^a-zà-öø-ÿ\s-]/g, "")
    .split(/\s+/)
    .filter(Boolean);
  return { first: parts[0] ?? "", last: parts.length > 1 ? parts[parts.length - 1] : "" };
}

/** "Owner and President of Airbase" -> "Airbase". Null when no company is named. */
export function companyInTitle(title: string): string | null {
  const m = /\b(?:of|at|@)\s+(?:the\s+)?(.+)$/i.exec(title);
  if (!m) return null;
  const company = clean(m[1].replace(/[|·•].*$/, ""));
  // "Director of Operations" names a function, not a company.
  if (/^(operations|sales|marketing|finance|business development|construction|estimating|field operations|customer service|human resources|hr|it|engineering|projects?)$/i.test(company)) {
    return null;
  }
  return company || null;
}

function titleFitsBusiness(title: string, businessName: string): boolean {
  const company = companyInTitle(title);
  if (!company) return true;
  if (strictBusinessNameMatch(company, businessName, { allowSingleWord: true })) return true;
  // The title may use a shorter form of the name ("Summit Peak" for "Summit Peak Roofing").
  const biz = coreNameTokens(businessName);
  const named = coreNameTokens(company);
  if (!named.length) return true;
  return named.every((t) => biz.includes(t)) && named.length >= Math.min(2, biz.length);
}

/** Does the part before @ plausibly belong to this person? */
export function emailFitsName(email: string, ownerName: string): boolean {
  const local = email.split("@")[0]?.toLowerCase().replace(/[^a-z]/g, "") ?? "";
  if (!local) return false;
  const { first, last } = nameParts(ownerName);
  const f = first.replace(/[^a-z]/g, "");
  const l = last.replace(/[^a-z]/g, "");
  if (!f) return false;
  if (l.length >= 3 && local.includes(l)) return true;
  if (f.length >= 3 && local.includes(f)) return true;
  if (l && (local === `${f[0]}${l}` || local === `${f}${l[0]}` || local === `${f[0]}${l[0]}`)) return true;
  return false;
}

function emailDomain(email: string): string {
  const at = email.lastIndexOf("@");
  return at === -1 ? "" : email.slice(at + 1).trim().toLowerCase();
}

function sameOrSubdomain(a: string, b: string): boolean {
  return a === b || a.endsWith(`.${b}`) || b.endsWith(`.${a}`);
}

export function ownerView(lead: OwnerSourceLead): OwnerView {
  const withheld: string[] = [];
  const view: OwnerView = {
    name: null,
    title: null,
    email: null,
    emailConfirmed: false,
    phone: null,
    linkedin: null,
    sourceUrl: null,
    withheld,
  };

  const rawName = clean(lead.decisionMakerName) || clean(lead.ownerName);
  const rawTitle =
    clean(lead.decisionMakerTitle) || clean(lead.ownerTitle) || clean(lead.decisionMakerRole);
  const rawEmail = clean(lead.decisionMakerEmail).toLowerCase();
  const rawLinkedIn = clean(lead.decisionMakerLinkedIn) || clean(lead.linkedinOwnerUrl);

  if (rawName) {
    if (!plausiblePersonName(rawName, lead.businessName)) {
      withheld.push("The stored owner name is not a person's name.");
    } else if (rawTitle && !titleFitsBusiness(rawTitle, lead.businessName)) {
      withheld.push(
        `The stored person's title names a different company (${companyInTitle(rawTitle)}), so they are not shown as this business's owner.`,
      );
    } else {
      view.name = rawName;
      view.title = rawTitle ? rawTitle.replace(/_/g, " ") : null;
      view.sourceUrl = clean(lead.ownerSourceUrl) || clean(lead.decisionMakerSource) || null;
    }
  }

  // Everything below belongs to a person. With no confirmed person, show none of it.
  if (!view.name) {
    if (rawName && (rawEmail || rawLinkedIn)) {
      withheld.push("Owner email and profile are withheld because the owner could not be confirmed.");
    }
    return view;
  }

  if (rawEmail) {
    const domain = emailDomain(rawEmail);
    const local = rawEmail.split("@")[0] ?? "";
    const site = websiteDomain(lead.website);
    const onBusinessDomain = Boolean(site) && sameOrSubdomain(domain, site);
    const freeMail = FREE_EMAIL_PROVIDERS.has(domain);
    if (ROLE_LOCAL.test(local)) {
      withheld.push("The stored owner email is a shared inbox, not a personal address.");
    } else if (!onBusinessDomain && !freeMail) {
      withheld.push(`The stored owner email is on a different company's domain (${domain}).`);
    } else if (!emailFitsName(rawEmail, view.name)) {
      withheld.push("The stored owner email does not match the owner's name.");
    } else {
      view.email = rawEmail;
      view.emailConfirmed = lead.decisionMakerEmailVerification === "verified";
    }
  }

  const direct = clean(lead.decisionMakerDirectPhone);
  if (
    direct &&
    lead.decisionMakerPhoneType !== "main_company" &&
    phoneMatchKey(direct) !== phoneMatchKey(lead.phone)
  ) {
    view.phone = direct;
  }

  if (rawLinkedIn) {
    const slug = (rawLinkedIn.match(/linkedin\.com\/in\/([^/?#]+)/i)?.[1] ?? "")
      .toLowerCase()
      .replace(/[^a-z]/g, "");
    const { first, last } = nameParts(view.name);
    const f = first.replace(/[^a-z]/g, "");
    const l = last.replace(/[^a-z]/g, "");
    if (!slug) {
      withheld.push("The stored LinkedIn link is not a personal profile.");
    } else if ((l.length >= 3 && slug.includes(l)) || (f.length >= 3 && slug.includes(f))) {
      view.linkedin = rawLinkedIn;
    } else {
      withheld.push("The stored LinkedIn profile does not match the owner's name.");
    }
  }

  return view;
}
