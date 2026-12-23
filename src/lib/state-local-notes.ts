/**
 * Hand-written local notes for single trade + state pages that already earn Google impressions.
 * Each fact names the public body it comes from. This is not a template: add an entry only
 * for a page with real search demand, and only with facts that can be checked at the source.
 */
export type StateLocalNote = {
  heading: string;
  intro: string;
  facts: Array<{ text: string; source: string }>;
  takeaway: string;
  faqs: Array<{ q: string; a: string }>;
};

export const STATE_LOCAL_NOTES: Record<string, StateLocalNote> = {
  "general-contractors/ohio": {
    heading: "Ohio general contractors: local facts for your pitch",
    intro:
      "Ohio has no statewide license for general contractors. That changes where you find them and what you can say to them.",
    facts: [
      {
        text: "Ohio does not issue a statewide license to general contractors. Registration and licensing for general contractors are handled by cities and counties, so the rules in Columbus differ from those in Cleveland or Cincinnati.",
        source: "Ohio Department of Commerce, Construction Industry Licensing Board",
      },
      {
        text: "The Ohio Construction Industry Licensing Board licenses commercial contractors in five trades only: electrical, HVAC, hydronics, plumbing and refrigeration.",
        source: "Ohio Department of Commerce, Construction Industry Licensing Board",
      },
      {
        text: "New homes in Ohio are built to the Residential Code of Ohio, which the Ohio Board of Building Standards adopts.",
        source: "Ohio Board of Building Standards",
      },
      {
        text: "Columbus, Cleveland, Cincinnati, Toledo and Akron are the five largest cities in Ohio by population.",
        source: "US Census Bureau population estimates",
      },
    ],
    takeaway:
      "With no state list of licensed general contractors to pull from, a list built from live Google Business data is a practical way to see which general contractors are active in each Ohio city right now. Start with one city, such as Columbus, and pitch the gaps you can see, such as no website or few reviews.",
    faqs: [
      {
        q: "Do general contractors need a state license in Ohio?",
        a: "No. Ohio has no statewide general contractor license. Cities and counties handle registration, and the Ohio Construction Industry Licensing Board licenses only commercial electrical, HVAC, hydronics, plumbing and refrigeration contractors.",
      },
    ],
  },
};

export function getStateLocalNote(tradeSlug: string, regionSlug: string): StateLocalNote | undefined {
  return STATE_LOCAL_NOTES[`${tradeSlug}/${regionSlug}`];
}
