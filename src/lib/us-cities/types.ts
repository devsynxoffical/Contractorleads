/**
 * US city guides (/locations/[state]/[city]).
 *
 * Every field is written by hand for one city. No counts, prices, rankings or results are claimed:
 * only stable, widely documented facts (climate, housing stock, named districts and suburbs, the
 * state or city body that licenses each trade).
 */
export type USCity = {
  /** State slug as used by /locations/[state], e.g. "texas", "new-york". */
  state: string;
  stateName: string;
  stateCode: string;
  slug: string;
  name: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  /** 2 to 3 sentence direct answer to "how do agencies find contractors in <city>?" */
  answer: string;
  /** What shapes the local trade market: housing stock, climate, growth pattern. */
  market: string;
  /** When each kind of work peaks through the year, and why. */
  seasons: string;
  /** Districts, suburbs and nearby cities worth searching one at a time. */
  areas: string[];
  /** Concrete first searches to run, each with the reason it is a good one. */
  searches: Array<{ search: string; why: string }>;
  /** Trade slugs from TRADE_PAGES with a city-specific reason. */
  bestTrades: Array<{ trade: string; why: string }>;
  /** Who licenses contractors here (state board and any city rules). */
  licensing: string;
  faqs: Array<{ q: string; a: string }>;
};
