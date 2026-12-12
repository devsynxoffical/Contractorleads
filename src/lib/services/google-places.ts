import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import {
  getAudiencePreset,
  getTierOneCountry,
  isAnyCountry,
  TIER_ONE_COUNTRIES,
} from "@/lib/constants";
import {
  logGooglePlacesError,
  PUBLIC_PLACES_SEARCH_UNAVAILABLE,
  sanitizePlacesErrorForClient,
} from "@/lib/google-places-errors";
import { mapPool } from "@/lib/utils/async-pool";
import { getGooglePlacesKeys } from "@/lib/platform-keys";

export type PlaceResult = {
  placeId: string;
  name: string;
  address: string;
  phone?: string;
  website?: string;
  rating?: number;
  reviewCount?: number;
  mapsUrl: string;
  latitude?: number;
  longitude?: number;
  yearsInBusiness?: number;
  /** Google place types, when the Places API returned them. */
  types?: string[];
  primaryType?: string;
  /** ISO country code the place belongs to, when known (per-query country or parsed from the address). */
  country?: string;
};

/** Trailing-address country detection for Tier 1 countries, e.g. "..., TX 78701, USA". */
export function detectCountryFromAddress(address?: string | null): string | undefined {
  const tail = address?.split(",").pop()?.trim().toLowerCase();
  if (!tail) return undefined;
  if (/^(usa|united states|united states of america|us)$/.test(tail)) return "US";
  if (/^canada$/.test(tail)) return "CA";
  if (/^(uk|united kingdom|great britain|england|scotland|wales|northern ireland)$/.test(tail)) return "GB";
  if (/^australia$/.test(tail)) return "AU";
  if (/^new zealand$/.test(tail)) return "NZ";
  return undefined;
}

export class GooglePlacesError extends Error {
  /** HTTP status when the failure came from a Places API response, if known. */
  statusCode?: number;

  constructor(message: string, statusCode?: number) {
    super(message);
    this.name = "GooglePlacesError";
    if (statusCode) this.statusCode = statusCode;
  }
}

/** Key/billing/quota failures worth retrying with the backup key. */
const PLACES_KEY_FAILURE_STATUSES = new Set([400, 401, 403, 429]);

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

const execFileAsync = promisify(execFile);

/** Better search phrases for preset industries. */
const PRESET_PHRASES: Record<string, string[]> = {
  Painting: ["painting contractors", "house painters"],
  Roofing: ["roofing contractors", "roofers"],
  HVAC: ["HVAC contractors", "heating and air conditioning contractors"],
  Plumbing: ["plumbers", "plumbing contractors"],
  Electrical: ["electricians", "electrical contractors"],
  Solar: ["solar panel installers", "solar companies"],
  Landscaping: ["landscaping contractors", "landscapers"],
  Remodeling: ["home remodeling contractors", "remodeling companies"],
  "Cleaning Services": ["house cleaning services", "cleaning companies"],
  "Pest Control": ["pest control companies", "exterminators"],
  "Pool Services": ["pool service", "pool cleaning companies"],
  "General Contractors": ["general contractors", "construction companies"],
};

/**
 * Natural search phrases for a service / industry.
 * Custom services are NOT forced into "X contractors" — that phrasing kills
 * results for things like window tinting, dog grooming, or gutter cleaning.
 */
function industryPhrases(industry: string): string[] {
  const raw = industry.trim();
  if (!raw) return [];
  const audience = getAudiencePreset(raw);
  if (audience) return [...audience.phrases];
  const preset = PRESET_PHRASES[raw];
  if (preset?.length) return preset;
  const out = new Set<string>([raw]);
  out.add(`${raw} services`);
  out.add(`${raw} companies`);
  out.add(`${raw} company`);
  out.add(`best ${raw}`);
  return [...out];
}

function locationQuery(params: {
  country: string;
  state?: string;
  city?: string;
  zip?: string;
}) {
  const city =
    params.city &&
    params.city.trim().toLowerCase() !== params.state?.trim().toLowerCase() &&
    !/^(florida|texas|california|new york)$/i.test(params.city.trim())
      ? params.city.trim()
      : undefined;

  return [
    city,
    params.state,
    params.zip,
    getTierOneCountry(params.country).name,
  ]
    .filter(Boolean)
    .join(", ");
}

/** Clean + canonicalize a Google Business Profile website URL */
export function normalizeWebsiteUrl(raw?: string | null): string | undefined {
  if (!raw?.trim()) return undefined;
  try {
    let value = raw.trim();
    if (!/^https?:\/\//i.test(value)) value = `https://${value}`;
    const parsed = new URL(value);
    if (!["http:", "https:"].includes(parsed.protocol)) return undefined;

    // Drop tracking noise but keep the real path
    [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "fbclid",
      "gclid",
    ].forEach((p) => parsed.searchParams.delete(p));

    parsed.hash = "";
    // Prefer https
    if (parsed.protocol === "http:") parsed.protocol = "https:";

    const host = parsed.hostname.toLowerCase();
    // Skip Google Maps / short links — keep real business sites (incl. *.business.site)
    if (
      host === "google.com" ||
      host.endsWith(".google.com") ||
      host === "goo.gl" ||
      host.endsWith(".goo.gl") ||
      host === "maps.app.goo.gl"
    ) {
      return undefined;
    }

    return parsed.toString().replace(/\/$/, "") || parsed.origin;
  } catch {
    return undefined;
  }
}

type PlaceDetails = {
  name?: string;
  formatted_address?: string;
  formatted_phone_number?: string;
  international_phone_number?: string;
  website?: string;
  rating?: number;
  user_ratings_total?: number;
  url?: string;
  geometry?: { location?: { lat: number; lng: number } };
};


function buildPlacesQueries(params: {
  industry: string;
  country: string;
  locationScope: "local" | "country";
  state?: string;
  city?: string;
  zip?: string;
  customLocation?: string;
  radius?: number;
  wanted?: number;
}): string[] {
  const country = getTierOneCountry(params.country);
  const loc =
    params.locationScope === "country"
      ? country.name
      : params.customLocation?.trim() || locationQuery(params);
  const phrases = industryPhrases(params.industry);
  if (!phrases.length) return [];

  const queries = new Set<string>();
  const isHighVolume = (params.wanted ?? 10) >= 200;

  for (const phrase of phrases) {
    if (loc) {
      queries.add(`${phrase} in ${loc}`);
      queries.add(`${phrase} near ${loc}`);
      queries.add(`${phrase} ${loc}`);
    } else {
      queries.add(phrase);
    }
  }

  // Local: state-wide, city sub-areas, and postal-code variants for volume/diversity.
  const topPhrases = phrases.slice(0, 3);
  if (params.locationScope === "local") {
    // If state is provided, fan out across major cities in that state to hit volume targets
    const stateKey = params.state?.trim().toUpperCase();
    if (stateKey && US_STATE_CITIES[stateKey]) {
      const stateCities = US_STATE_CITIES[stateKey];
      for (const stCity of stateCities) {
        for (const phrase of topPhrases) {
          queries.add(`${phrase} in ${stCity} ${stateKey}`);
          queries.add(`${phrase} ${stCity} ${stateKey}`);
        }
      }
    }

    if (params.state) {
      for (const phrase of phrases) {
        queries.add(`${phrase} in ${params.state}, ${country.name}`);
        queries.add(`${phrase} near ${params.state}`);
        queries.add(`${phrase} contractors in ${params.state}`);
        queries.add(`${phrase} companies in ${params.state}`);
      }
    }

    // Directional and trade keyword variants for city / local search
    const baseCity = params.city?.trim();
    if (baseCity) {
      const subAreas = ["North", "South", "East", "West", "Central", "Greater", "Downtown"];
      for (const area of subAreas) {
        queries.add(`${topPhrases[0]} in ${area} ${baseCity}`);
      }
      queries.add(`commercial ${params.industry} in ${baseCity}`);
      queries.add(`residential ${params.industry} in ${baseCity}`);
      queries.add(`emergency ${params.industry} in ${baseCity}`);
      queries.add(`${params.industry} contractor in ${baseCity}`);
      queries.add(`${params.industry} contractors in ${baseCity}`);
      queries.add(`${params.industry} repair in ${baseCity}`);
      queries.add(`${params.industry} installation in ${baseCity}`);
      queries.add(`${params.industry} services in ${baseCity}`);
      queries.add(`${params.industry} company in ${baseCity}`);
      queries.add(`best ${params.industry} companies in ${baseCity}`);
    }
  }

  if (params.zip) {
    for (const phrase of topPhrases) {
      queries.add(`${phrase} ${params.zip}`);
    }
  }

  // Country-wide: fan across the country's major metros for volume + diversity.
  // Without this, whole-country searches only run country-level queries and
  // Google returns the same top-relevance results clustered in one big city.
  if (params.locationScope === "country") {
    const metros = COUNTRY_METROS[country.code] ?? [];
    for (const metro of metros) {
      queries.add(`${topPhrases[0]} in ${metro}`);
      queries.add(`${topPhrases[0]} near ${metro}`);
      if (isHighVolume && topPhrases[1]) {
        queries.add(`${topPhrases[1]} in ${metro}`);
        queries.add(`${topPhrases[0]} contractors in ${metro}`);
      }
    }
  }

  return [...queries];
}

/** Top cities per US state to enable reaching high lead volumes (up to 1000) on local/state searches */
const US_STATE_CITIES: Record<string, string[]> = {
  AL: ["Birmingham", "Huntsville", "Montgomery", "Mobile", "Tuscaloosa", "Hoover", "Auburn", "Dothan"],
  AK: ["Anchorage", "Fairbanks", "Juneau", "Wasilla"],
  AZ: ["Phoenix", "Tucson", "Mesa", "Chandler", "Scottsdale", "Glendale", "Gilbert", "Tempe", "Peoria", "Surprise"],
  AR: ["Little Rock", "Fort Smith", "Fayetteville", "Springdale", "Jonesboro", "Rogers", "Conway", "Bentonville"],
  CA: ["Los Angeles", "San Diego", "San Jose", "San Francisco", "Fresno", "Sacramento", "Long Beach", "Oakland", "Bakersfield", "Anaheim", "Santa Ana", "Riverside", "Irvine", "Stockton", "Chula Vista", "Fremont"],
  CO: ["Denver", "Colorado Springs", "Aurora", "Fort Collins", "Lakewood", "Thornton", "Arvada", "Westminster", "Pueblo", "Greeley", "Boulder"],
  CT: ["Bridgeport", "Stamford", "New Haven", "Hartford", "Waterbury", "Norwalk", "Danbury", "New Britain", "Greenwich"],
  DE: ["Wilmington", "Dover", "Newark", "Middletown"],
  FL: ["Miami", "Orlando", "Tampa", "Jacksonville", "St. Petersburg", "Hialeah", "Tallahassee", "Fort Lauderdale", "Cape Coral", "Pembroke Pines", "Hollywood", "Gainesville", "Miramar", "Coral Springs", "Clearwater"],
  GA: ["Atlanta", "Augusta", "Columbus", "Macon", "Savannah", "Athens", "Sandy Springs", "Roswell", "Johns Creek", "Alpharetta", "Marietta"],
  HI: ["Honolulu", "Pearl City", "Hilo", "Kailua"],
  ID: ["Boise", "Meridian", "Nampa", "Idaho Falls", "Caldwell", "Pocatello", "Coeur d'Alene"],
  IL: ["Chicago", "Aurora", "Naperville", "Joliet", "Rockford", "Springfield", "Elgin", "Peoria", "Champaign", "Waukegan", "Cicero"],
  IN: ["Indianapolis", "Fort Wayne", "Evansville", "South Bend", "Carmel", "Fishers", "Bloomington", "Hammond", "Gary", "Lafayette"],
  IA: ["Des Moines", "Cedar Rapids", "Davenport", "Sioux City", "Iowa City", "Waterloo", "Ames", "West Des Moines"],
  KS: ["Wichita", "Overland Park", "Kansas City", "Olathe", "Topeka", "Lawrence", "Shawnee", "Manhattan"],
  KY: ["Louisville", "Lexington", "Bowling Green", "Owensboro", "Covington", "Richmond", "Georgetown", "Florence"],
  LA: ["New Orleans", "Baton Rouge", "Shreveport", "Lafayette", "Lake Charles", "Kenner", "Bossier City", "Monroe"],
  ME: ["Portland", "Lewiston", "Bangor", "South Portland", "Auburn"],
  MD: ["Baltimore", "Columbia", "Germantown", "Silver Spring", "Waldorf", "Frederick", "Ellicott City", "Glen Burnie", "Gaithersburg", "Rockville"],
  MA: ["Boston", "Worcester", "Springfield", "Cambridge", "Lowell", "Brockton", "Quincy", "Lynn", "New Bedford", "Newton"],
  MI: ["Detroit", "Grand Rapids", "Warren", "Sterling Heights", "Ann Arbor", "Lansing", "Dearborn", "Livonia", "Troy", "Westland"],
  MN: ["Minneapolis", "St. Paul", "Rochester", "Bloomington", "Duluth", "Brooklyn Park", "Plymouth", "Woodbury", "Lakeville", "St. Cloud"],
  MS: ["Jackson", "Gulfport", "Southaven", "Hattiesburg", "Biloxi", "Meridian", "Tupelo"],
  MO: ["Kansas City", "St. Louis", "Springfield", "Columbia", "Independence", "Lee's Summit", "O'Fallon", "St. Joseph", "St. Charles"],
  MT: ["Billings", "Missoula", "Great Falls", "Bozeman", "Helena"],
  NE: ["Omaha", "Lincoln", "Bellevue", "Grand Island", "Kearney"],
  NV: ["Las Vegas", "Henderson", "Reno", "North Las Vegas", "Sparks", "Carson City"],
  NH: ["Manchester", "Nashua", "Concord", "Dover", "Rochester"],
  NJ: ["Newark", "Jersey City", "Paterson", "Elizabeth", "Edison", "Woodbridge", "Lakewood", "Toms River", "Hamilton", "Trenton", "Clifton", "Camden"],
  NM: ["Albuquerque", "Las Cruces", "Rio Rancho", "Santa Fe", "Roswell", "Farmington"],
  NY: ["New York", "Buffalo", "Rochester", "Yonkers", "Syracuse", "Albany", "New Rochelle", "Mount Vernon", "Schenectady", "Utica", "White Plains"],
  NC: ["Charlotte", "Raleigh", "Greensboro", "Durham", "Winston-Salem", "Fayetteville", "Cary", "Wilmington", "High Point", "Concord", "Asheville"],
  ND: ["Fargo", "Bismarck", "Grand Forks", "Minot"],
  OH: ["Columbus", "Cleveland", "Cincinnati", "Toledo", "Akron", "Dayton", "Parma", "Canton", "Youngstown", "Lorain", "Hamilton"],
  OK: ["Oklahoma City", "Tulsa", "Norman", "Broken Arrow", "Edmond", "Lawton", "Moore", "Midwest City", "Stillwater"],
  OR: ["Portland", "Salem", "Eugene", "Gresham", "Hillsboro", "Beaverton", "Bend", "Medford", "Springfield", "Corvallis"],
  PA: ["Philadelphia", "Pittsburgh", "Allentown", "Reading", "Erie", "Scranton", "Bethlehem", "Lancaster", "Harrisburg", "York"],
  RI: ["Providence", "Cranston", "Warwick", "Pawtucket", "East Providence"],
  SC: ["Charleston", "Columbia", "North Charleston", "Mount Pleasant", "Rock Hill", "Greenville", "Summerville", "Goose Creek", "Spartanburg"],
  SD: ["Sioux Falls", "Rapid City", "Aberdeen", "Brookings"],
  TN: ["Nashville", "Memphis", "Knoxville", "Chattanooga", "Clarksville", "Murfreesboro", "Franklin", "Johnson City", "Jackson"],
  TX: ["Houston", "Dallas", "Austin", "San Antonio", "Fort Worth", "El Paso", "Arlington", "Plano", "Lubbock", "Corpus Christi", "Irving", "Garland", "Frisco", "McKinney", "Amarillo", "Grand Prairie"],
  UT: ["Salt Lake City", "West Valley City", "Provo", "West Jordan", "Orem", "Sandy", "St. George", "Ogden", "Layton"],
  VT: ["Burlington", "South Burlington", "Rutland", "Barre"],
  VA: ["Virginia Beach", "Norfolk", "Chesapeake", "Richmond", "Newport News", "Alexandria", "Hampton", "Roanoke", "Portsmouth", "Suffolk"],
  WA: ["Seattle", "Spokane", "Tacoma", "Vancouver", "Bellevue", "Kent", "Everett", "Renton", "Spokane Valley", "Federal Way", "Yakima", "Bellingham"],
  WV: ["Charleston", "Huntington", "Morgantown", "Parkersburg", "Wheeling"],
  WI: ["Milwaukee", "Madison", "Green Bay", "Kenosha", "Racine", "Appleton", "Waukesha", "Eau Claire", "Oshkosh", "Janesville"],
  WY: ["Cheyenne", "Casper", "Gillette", "Laramie"],
};

const US_METROS = [
  "New York NY",
  "Los Angeles CA",
  "Chicago IL",
  "Houston TX",
  "Phoenix AZ",
  "Philadelphia PA",
  "San Antonio TX",
  "San Diego CA",
  "Dallas TX",
  "Austin TX",
  "Jacksonville FL",
  "Fort Worth TX",
  "San Jose CA",
  "Columbus OH",
  "Charlotte NC",
  "Indianapolis IN",
  "San Francisco CA",
  "Seattle WA",
  "Denver CO",
  "Washington DC",
  "Boston MA",
  "El Paso TX",
  "Nashville TN",
  "Detroit MI",
  "Oklahoma City OK",
  "Portland OR",
  "Las Vegas NV",
  "Memphis TN",
  "Louisville KY",
  "Baltimore MD",
  "Milwaukee WI",
  "Albuquerque NM",
  "Tucson AZ",
  "Fresno CA",
  "Sacramento CA",
  "Mesa AZ",
  "Kansas City MO",
  "Atlanta GA",
  "Omaha NE",
  "Colorado Springs CO",
  "Raleigh NC",
  "Long Beach CA",
  "Virginia Beach VA",
  "Miami FL",
  "Oakland CA",
  "Minneapolis MN",
  "Tulsa OK",
  "Bakersfield CA",
  "Tampa FL",
  "Wichita KS",
  "Arlington TX",
  "Aurora CO",
  "New Orleans LA",
  "Cleveland OH",
  "Anaheim CA",
  "Honolulu HI",
  "Henderson NV",
  "Stockton CA",
  "Riverside CA",
  "Corpus Christi TX",
  "Lexington KY",
  "Santa Ana CA",
  "Orlando FL",
  "Irvine CA",
  "Cincinnati OH",
  "Pittsburgh PA",
  "St. Louis MO",
  "Greensboro NC",
  "Plano TX",
  "Newark NJ",
];

const GB_METROS = [
  "London",
  "Manchester",
  "Birmingham",
  "Leeds",
  "Glasgow",
  "Liverpool",
  "Newcastle upon Tyne",
  "Sheffield",
  "Bristol",
  "Nottingham",
  "Leicester",
  "Coventry",
  "Cardiff",
  "Edinburgh",
  "Belfast",
  "Southampton",
  "Portsmouth",
  "Brighton",
  "Norwich",
  "Aberdeen",
  "Plymouth",
  "Milton Keynes",
  "Reading",
  "Oxford",
  "Cambridge",
];

const CA_METROS = [
  "Toronto",
  "Montreal",
  "Vancouver",
  "Calgary",
  "Edmonton",
  "Ottawa",
  "Winnipeg",
  "Quebec City",
  "Hamilton",
  "Kitchener",
  "London",
  "Halifax",
  "Victoria",
  "Saskatoon",
  "Regina",
  "Oshawa",
  "Windsor",
  "Kelowna",
  "St. John's",
  "Moncton",
];

const AU_METROS = [
  "Sydney",
  "Melbourne",
  "Brisbane",
  "Perth",
  "Adelaide",
  "Gold Coast",
  "Canberra",
  "Newcastle",
  "Wollongong",
  "Hobart",
  "Geelong",
  "Sunshine Coast",
  "Townsville",
  "Cairns",
  "Darwin",
  "Ballarat",
  "Bendigo",
  "Launceston",
  "Toowoomba",
  "Mackay",
];

const NZ_METROS = [
  "Auckland",
  "Wellington",
  "Christchurch",
  "Hamilton",
  "Tauranga",
  "Dunedin",
  "Queenstown",
  "Napier",
  "Palmerston North",
  "Rotorua",
  "New Plymouth",
  "Nelson",
  "Whangarei",
  "Invercargill",
  "Hastings",
];

/** Major metros per tier-1 country, used to fan country-wide searches. */
const COUNTRY_METROS: Record<string, string[]> = {
  US: US_METROS,
  GB: GB_METROS,
  UK: GB_METROS,
  CA: CA_METROS,
  AU: AU_METROS,
  NZ: NZ_METROS,
};

/**
 * Spread the query budget across the whole pool (not just the first N near-
 * identical "in <loc>" queries). Guarantees the state-wide, postal-code, and
 * metro variants actually get run for volume searches.
 */
function selectQueries(pool: string[], budget: number): string[] {
  if (!pool.length) return [];
  if (budget <= 1) return [pool[0]];
  if (budget >= pool.length) return pool;
  const out: string[] = [];
  for (let i = 0; i < budget; i++) {
    const idx = Math.round((i * (pool.length - 1)) / (budget - 1));
    out.push(pool[idx]);
  }
  return [...new Set(out)];
}

type ScraperLead = {
  place_id?: string;
  name?: string;
  address?: string;
  phone?: string;
  website?: string;
  rating?: number;
  review_count?: number;
  google_maps_url?: string;
  latitude?: number;
  longitude?: number;
};

type PlacesApiPlace = {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  websiteUri?: string;
  internationalPhoneNumber?: string;
  rating?: number;
  userRatingCount?: number;
  location?: { latitude?: number; longitude?: number };
  googleMapsUri?: string;
  businessStatus?: string;
  types?: string[];
  primaryType?: string;
};

type PlacesTextSearchResponse = {
  places?: PlacesApiPlace[];
  nextPageToken?: string;
  error?: { code?: number; status?: string; message?: string };
};

const PLACES_FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.websiteUri",
  "places.internationalPhoneNumber",
  "places.rating",
  "places.userRatingCount",
  "places.location",
  "places.googleMapsUri",
  "places.businessStatus",
  "places.types",
  "places.primaryType",
].join(",");

function parseScraperJson(raw: string): {
  ok?: boolean;
  leads?: ScraperLead[];
  error?: string;
} {
  const trimmed = raw.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    // If any log noise leaked onto stdout, grab the last JSON object.
    const start = trimmed.lastIndexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(trimmed.slice(start, end + 1));
    }
    throw new Error("Scraper returned invalid JSON");
  }
}

function coordsFromMapsUrl(url?: string): { lat?: number; lng?: number } {
  if (!url) return {};
  const m = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (!m) return {};
  return { lat: Number(m[1]), lng: Number(m[2]) };
}

function playwrightBrowsersPath(): string {
  const current = process.env.PLAYWRIGHT_BROWSERS_PATH?.trim();
  // Cursor sandbox injects a temp path that often has no Chromium binaries.
  if (
    current &&
    !current.includes("cursor-sandbox-cache") &&
    existsSync(current)
  ) {
    return current;
  }
  // Docker / Railway image path
  if (existsSync("/ms-playwright")) return "/ms-playwright";
  if (process.platform === "darwin") {
    return path.join(os.homedir(), "Library", "Caches", "ms-playwright");
  }
  if (process.platform === "win32") {
    return path.join(
      process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local"),
      "ms-playwright",
    );
  }
  return path.join(os.homedir(), ".cache", "ms-playwright");
}

function resolveScraperDir(): string {
  const candidates = [
    path.join(process.cwd(), "Gmap-scrapper"),
    path.join(process.cwd(), "..", "Gmap-scrapper"),
    path.join(process.cwd(), "..", "..", "Gmap-scrapper"),
  ];
  for (const dir of candidates) {
    if (existsSync(path.join(dir, "api_runner.py"))) return dir;
  }
  return candidates[0];
}

function resolvePythonBin(): string {
  const fromEnv = process.env.PYTHON_BIN?.trim();
  if (fromEnv) return fromEnv;
  return "python3";
}

async function runScraper(params: {
  query: string;
  workers: number;
  limit: number;
}): Promise<ScraperLead[]> {
  const scraperDir = resolveScraperDir();
  const runnerPath = path.join(scraperDir, "api_runner.py");
  if (!existsSync(runnerPath)) {
    logGooglePlacesError("scraper", `Missing runner at ${runnerPath}`);
    throw new GooglePlacesError(PUBLIC_PLACES_SEARCH_UNAVAILABLE);
  }
  const args = [
    runnerPath,
    "--quick",
    "--query",
    params.query,
    "--workers",
    String(params.workers),
    "--limit",
    String(params.limit),
  ];

  try {
    const { stdout, stderr } = await execFileAsync(resolvePythonBin(), args, {
      cwd: scraperDir,
      timeout: 180000,
      maxBuffer: 16 * 1024 * 1024,
      env: {
        ...process.env,
        PYTHONUNBUFFERED: "1",
        PLAYWRIGHT_BROWSERS_PATH: playwrightBrowsersPath(),
      },
    });
    const raw = stdout.trim();
    if (!raw) {
      logGooglePlacesError(
        "scraper",
        `Empty response. stderr=${stderr?.slice(0, 400)}`,
      );
      throw new GooglePlacesError(PUBLIC_PLACES_SEARCH_UNAVAILABLE);
    }
    const data = parseScraperJson(raw);
    if (!data.ok) {
      const detail = data.error || "unknown scraper error";
      logGooglePlacesError("scraper", detail);
      throw new GooglePlacesError(sanitizePlacesErrorForClient(detail));
    }
    return data.leads ?? [];
  } catch (error) {
    if (error instanceof GooglePlacesError) throw error;
    const msg = error instanceof Error ? error.message : String(error);
    // execFile errors carry why the process stopped; without this the log only shows the
    // progress lines, so a timeout, an out-of-memory kill and a Python crash look the same.
    const e = error as { killed?: boolean; signal?: string | null; code?: number | string | null };
    const why = e.killed
      ? `killed (signal ${e.signal ?? "?"}; 180 s timeout or out of memory)`
      : e.signal
        ? `stopped by signal ${e.signal} (likely out of memory)`
        : `exit code ${e.code ?? "?"}`;
    logGooglePlacesError("scraper", `[${why}] ${msg.slice(-1500)}`);
    throw new GooglePlacesError(sanitizePlacesErrorForClient(msg));
  }
}

async function searchTextOnce(
  apiKey: string,
  body: Record<string, unknown>,
): Promise<PlacesTextSearchResponse> {
  const response = await fetch(
    "https://places.googleapis.com/v1/places:searchText",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": PLACES_FIELD_MASK,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(12000),
    },
  );
  if (!response.ok) {
    const raw = await response.text().catch(() => "");
    let detail = `HTTP ${response.status}`;
    try {
      const parsed = JSON.parse(raw) as {
        error?: { message?: string; status?: string };
      };
      detail = parsed.error?.message || parsed.error?.status || detail;
    } catch {
      // non-JSON error body — keep HTTP status
    }
    logGooglePlacesError("places-api", `searchText ${detail}`);
    throw new GooglePlacesError(
      sanitizePlacesErrorForClient(detail),
      response.status,
    );
  }
  const data = (await response.json()) as PlacesTextSearchResponse;
  if (data.error) {
    const detail = data.error.message || data.error.status || "searchText error";
    logGooglePlacesError("places-api", `searchText ${detail}`);
    throw new GooglePlacesError(sanitizePlacesErrorForClient(detail));
  }
  return data;
}

async function placesTextSearch(opts: {
  query: string;
  /** Omitted (undefined) for cross-country "Any country" queries. */
  regionCode?: string;
  pageToken?: string;
}): Promise<PlacesTextSearchResponse> {
  const { primary, backup } = await getGooglePlacesKeys();
  const keys = [primary.trim(), backup.trim()].filter(Boolean);
  if (!keys.length) {
    throw new GooglePlacesError(PUBLIC_PLACES_SEARCH_UNAVAILABLE);
  }
  const body: Record<string, unknown> = {
    textQuery: opts.query,
    pageSize: 20,
    languageCode: "en",
  };
  if (opts.regionCode) body.regionCode = opts.regionCode;
  if (opts.pageToken) body.pageToken = opts.pageToken;

  let lastError: GooglePlacesError | null = null;
  for (let i = 0; i < keys.length; i++) {
    try {
      return await searchTextOnce(keys[i], body);
    } catch (error) {
      lastError =
        error instanceof GooglePlacesError
          ? error
          : new GooglePlacesError(
              sanitizePlacesErrorForClient(
                error instanceof Error ? error.message : String(error),
              ),
            );
      const status = lastError.statusCode;
      if (!(status && PLACES_KEY_FAILURE_STATUSES.has(status))) {
        // Not a key problem — no point trying the next key.
        throw lastError;
      }
      logGooglePlacesError(
        "places-api",
        `primary key failed (${status}) — ${i + 1 < keys.length ? "trying backup" : "no backup"}`,
      );
    }
  }
  throw lastError ?? new GooglePlacesError(PUBLIC_PLACES_SEARCH_UNAVAILABLE);
}

async function searchOfficialQuery(opts: {
  query: string;
  regionCode?: string;
  maxPages: number;
  wanted: number;
}): Promise<PlaceResult[]> {
  const out: PlaceResult[] = [];
  let pageToken: string | undefined;
  for (let page = 0; page < opts.maxPages; page++) {
    const data = await placesTextSearch({
      query: opts.query,
      regionCode: opts.regionCode,
      pageToken,
    });
    for (const place of data.places ?? []) {
      if (out.length >= opts.wanted) break;
      const name = place.displayName?.text?.trim();
      if (!name) continue;
      if (place.businessStatus && place.businessStatus !== "OPERATIONAL") {
        continue;
      }
      const mapsUrl = place.googleMapsUri?.trim() || "";
      out.push({
        placeId:
          place.id?.trim() || `${name}-${place.formattedAddress || ""}`,
        name,
        address: place.formattedAddress?.trim() || "",
        phone: place.internationalPhoneNumber?.trim() || undefined,
        website: normalizeWebsiteUrl(place.websiteUri),
        rating: place.rating ?? undefined,
        reviewCount: place.userRatingCount ?? undefined,
        mapsUrl:
          mapsUrl ||
          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`,
        latitude: place.location?.latitude,
        longitude: place.location?.longitude,
        types: place.types,
        primaryType: place.primaryType,
      });
    }
    pageToken = data.nextPageToken;
    if (!pageToken || out.length >= opts.wanted) break;
  }
  return out;
}

async function searchOfficialPlaces(opts: {
  queries: string[];
  wanted: number;
  regionCode?: string;
}): Promise<PlaceResult[]> {
  const { queries, wanted, regionCode } = opts;
  const pagesPerQuery = wanted <= 20 ? 1 : wanted <= 60 ? 2 : wanted <= 200 ? 4 : 5;

  const failures: string[] = [];
  const officialConcurrency = wanted >= 500 ? 8 : wanted >= 200 ? 6 : 4;
  const batches = await mapPool(queries, officialConcurrency, async (q) =>
    searchOfficialQuery({
      query: q,
      regionCode,
      maxPages: pagesPerQuery,
      wanted,
    }).catch((err) => {
      const msg = err instanceof Error ? err.message : String(err);
      failures.push(`${q} → ${msg}`);
      logGooglePlacesError("places-api-query", `${q} → ${msg}`);
      return [] as PlaceResult[];
    }),
  );

  const deduped = new Map<string, PlaceResult>();
  for (const row of batches.flat()) {
    const key = row.placeId || row.name;
    if (deduped.has(key)) continue;
    deduped.set(key, row);
    if (deduped.size >= wanted) break;
  }

  if (!deduped.size) {
    if (failures.length === queries.length) {
      const detail = failures[0].split(" → ")[1] ?? "";
      logGooglePlacesError(
        "places-api",
        `All ${failures.length} queries failed: ${failures.join(" | ")}`,
      );
      throw new GooglePlacesError(
        sanitizePlacesErrorForClient(detail) || PUBLIC_PLACES_SEARCH_UNAVAILABLE,
      );
    }
    return [];
  }

  return Array.from(deduped.values()).slice(0, wanted);
}

export async function searchGooglePlaces(params: {
  industry: string;
  country: string;
  locationScope: "local" | "country";
  state?: string;
  city?: string;
  zip?: string;
  customLocation?: string;
  radius?: number;
  limit?: number;
  /** Progressive callback: fires immediately as batches of places are discovered */
  onPlacesBatch?: (places: PlaceResult[]) => Promise<void> | void;
  /** Optional cancellation signal from caller (e.g. when enough leads are already enriched) */
  shouldStop?: () => boolean;
  /**
   * Internal: call the Places API without a regionCode (used by the
   * "Any country" fan-out so generic queries aren't biased to one region).
   */
  omitRegionCode?: boolean;
}): Promise<PlaceResult[]> {
  // Allow up to 2500 places so high volume requests (e.g. 1000 leads) succeed
  const wanted = Math.max(1, Math.min(params.limit ?? 10, 2500));

  if (isAnyCountry(params.country)) {
    return searchAnyCountryPlaces({ ...params, wanted });
  }

  const resultCountry = getTierOneCountry(params.country).code;
  const workers = wanted >= 500 ? 8 : wanted >= 200 ? 6 : wanted >= 100 ? 5 : wanted >= 40 ? 3 : 2;

  const pool = buildPlacesQueries({ ...params, wanted });
  const isCountryWide = params.locationScope === "country";
  // The "Any country" fan-out passes a stopper but must keep the per-country
  // budget small, so it opts out of the aggressive volume path.
  const hasCustomStopper =
    typeof params.shouldStop === "function" && !params.omitRegionCode;

  const queryBudget = hasCustomStopper
    ? isCountryWide
      ? wanted >= 800 ? 120 : wanted >= 400 ? 80 : wanted >= 200 ? 50 : 25
      : wanted >= 800 ? 100 : wanted >= 400 ? 60 : wanted >= 200 ? 40 : 20
    : isCountryWide
      ? wanted <= 25
        ? 2
        : wanted <= 60
          ? 4
          : wanted <= 120
            ? 8
            : wanted <= 250
              ? 16
              : wanted <= 500
                ? 30
                : 60
      : wanted <= 25
        ? 2
        : wanted <= 60
          ? 4
          : wanted <= 120
            ? 6
            : wanted <= 250
              ? 12
              : wanted <= 500
                ? 25
                : 50;
  const selectedQueries = selectQueries(pool, queryBudget);
  if (!selectedQueries.length) {
    logGooglePlacesError("scraper", `No search queries built for "${params.industry}"`);
    throw new GooglePlacesError(PUBLIC_PLACES_SEARCH_UNAVAILABLE);
  }

  const deduped = new Map<string, PlaceResult>();

  // Primary path: official Places API. It can legitimately return fewer than
  // `wanted` (partial failure, few matches), so it must NOT short-circuit the
  // scraper — the shortfall below is topped up instead of returned short.
  const placesKeys = await getGooglePlacesKeys();
  if (placesKeys.primary.trim() || placesKeys.backup.trim()) {
    try {
      const apiPlaces = await searchOfficialPlaces({
        queries: selectedQueries,
        wanted,
        regionCode: params.omitRegionCode ? undefined : resultCountry,
      });
      const newBatch: PlaceResult[] = [];
      for (const p of apiPlaces) {
        if (!hasCustomStopper && deduped.size >= wanted) break;
        if (params.shouldStop?.()) break;
        const key = p.placeId || p.name;
        if (!deduped.has(key)) {
          const tagged: PlaceResult = { ...p, country: resultCountry };
          deduped.set(key, tagged);
          newBatch.push(tagged);
        }
      }
      if (newBatch.length > 0 && params.onPlacesBatch) {
        try {
          await params.onPlacesBatch(newBatch);
        } catch {
          /* ignore callback errors */
        }
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      logGooglePlacesError(
        "places-api",
        `search failed (${msg}) — filling from Maps scraper`,
      );
    }
  }

  // Fill whatever the Places API couldn't return with the Maps scraper.
  // Each query batch immediately streams places into the pipeline so leads appear live in seconds.
  const need = wanted - deduped.size;
  if ((need > 0 || hasCustomStopper) && !params.shouldStop?.()) {
    const perQueryLimit = Math.min(
      150,
      Math.max(50, Math.ceil(need / Math.max(1, Math.min(selectedQueries.length, 8))) + 25),
    );

    const failures: string[] = [];
    const maxHardPlacesLimit = 3500;

    // Run scraper queries concurrently to discover places fast,
    // and emit results incrementally as each query returns.
    await mapPool(selectedQueries, wanted >= 500 ? 6 : 4, async (q) => {
      if (params.shouldStop?.()) return;
      if (!hasCustomStopper && deduped.size >= wanted) return;
      if (deduped.size >= maxHardPlacesLimit) return;

      try {
        const rows = await runScraper({
          query: q,
          workers,
          limit: perQueryLimit,
        });

        const newBatch: PlaceResult[] = [];
        for (const row of rows) {
          if (params.shouldStop?.()) break;
          if (!hasCustomStopper && deduped.size >= wanted) break;
          if (deduped.size >= maxHardPlacesLimit) break;
          const name = row.name?.trim();
          if (!name) continue;
          const mapsUrl = row.google_maps_url?.trim() || "";
          const placeId =
            row.place_id?.trim() ||
            mapsUrl ||
            `${name}-${row.phone || row.address || ""}`;
          if (deduped.has(placeId)) continue;
          const fromUrl = coordsFromMapsUrl(mapsUrl);
          const item: PlaceResult = {
            placeId,
            name,
            address: row.address?.trim() || "",
            phone: row.phone?.trim() || undefined,
            website: normalizeWebsiteUrl(row.website || undefined),
            rating: row.rating ?? undefined,
            reviewCount: row.review_count ?? undefined,
            mapsUrl:
              mapsUrl ||
              `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`,
            latitude: row.latitude ?? fromUrl.lat,
            longitude: row.longitude ?? fromUrl.lng,
            country: resultCountry,
          };
          deduped.set(placeId, item);
          newBatch.push(item);
        }

        if (newBatch.length > 0 && params.onPlacesBatch) {
          try {
            await params.onPlacesBatch(newBatch);
          } catch {
            /* ignore callback errors */
          }
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        failures.push(`${q} → ${msg}`);
        logGooglePlacesError("scraper-query", `${q} → ${msg}`);
      }
    });

    if (!deduped.size && failures.length === selectedQueries.length) {
      logGooglePlacesError(
        "scraper",
        `All ${failures.length} queries failed: ${failures.join(" | ")}`,
      );
      const detail = failures[0].split(" → ")[1] ?? "";
      throw new GooglePlacesError(
        sanitizePlacesErrorForClient(detail) || PUBLIC_PLACES_SEARCH_UNAVAILABLE,
      );
    }
  }

  return Array.from(deduped.values()).slice(0, wanted);
}

/**
 * "Any country": fan the existing country-wide logic across every Tier 1
 * country. The `wanted` budget is shared (wanted / 5 each, min 10) so the
 * total query volume stays close to a single country-wide search. Places are
 * called without a regionCode, and each result keeps its real country
 * (parsed from the address when possible, else the per-query country).
 */
async function searchAnyCountryPlaces(params: {
  industry: string;
  wanted: number;
  onPlacesBatch?: (places: PlaceResult[]) => Promise<void> | void;
  shouldStop?: () => boolean;
}): Promise<PlaceResult[]> {
  const { wanted } = params;
  const perCountry = Math.max(
    10,
    Math.ceil(wanted / TIER_ONE_COUNTRIES.length),
  );
  const deduped = new Map<string, PlaceResult>();
  const failures: string[] = [];

  const absorb = async (incoming: PlaceResult[], fallbackCountry: string) => {
    const newBatch: PlaceResult[] = [];
    for (const p of incoming) {
      if (params.shouldStop?.()) break;
      if (deduped.size >= wanted) break;
      const key = p.placeId || p.name;
      if (deduped.has(key)) continue;
      const tagged: PlaceResult = {
        ...p,
        country: detectCountryFromAddress(p.address) ?? p.country ?? fallbackCountry,
      };
      deduped.set(key, tagged);
      newBatch.push(tagged);
    }
    if (newBatch.length > 0 && params.onPlacesBatch) {
      try {
        await params.onPlacesBatch(newBatch);
      } catch {
        /* ignore callback errors */
      }
    }
  };

  await mapPool([...TIER_ONE_COUNTRIES], 2, async (country) => {
    if (params.shouldStop?.() || deduped.size >= wanted) return;
    try {
      const rows = await searchGooglePlaces({
        industry: params.industry,
        country: country.code,
        locationScope: "country",
        limit: perCountry,
        omitRegionCode: true,
        onPlacesBatch: (batch) => absorb(batch, country.code),
        shouldStop: () => Boolean(params.shouldStop?.()) || deduped.size >= wanted,
      });
      // Rows already streamed via onPlacesBatch are deduped away here.
      await absorb(rows, country.code);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      failures.push(`${country.code} → ${msg}`);
      logGooglePlacesError("places-any-country", `${country.code} → ${msg}`);
    }
  });

  if (!deduped.size && failures.length === TIER_ONE_COUNTRIES.length) {
    const detail = failures[0].split(" → ")[1] ?? "";
    throw new GooglePlacesError(
      sanitizePlacesErrorForClient(detail) || PUBLIC_PLACES_SEARCH_UNAVAILABLE,
    );
  }

  return Array.from(deduped.values()).slice(0, wanted);
}

/**
 * Soft reachability check. Many real sites block HEAD or bot IPs —
 * never use a failed check to erase a Google Business Profile website.
 */
export async function verifyWebsite(url: string): Promise<boolean> {
  const normalized = normalizeWebsiteUrl(url);
  if (!normalized) return false;

  const candidates = [normalized];
  try {
    const u = new URL(normalized);
    if (u.hostname.startsWith("www.")) {
      candidates.push(normalized.replace("://www.", "://"));
    } else {
      candidates.push(normalized.replace("://", "://www."));
    }
  } catch {
    // ignore
  }

  for (const candidate of candidates) {
    // Try HEAD first
    try {
      const head = await fetch(candidate, {
        method: "HEAD",
        redirect: "follow",
        headers: { "User-Agent": BROWSER_UA, Accept: "*/*" },
        signal: AbortSignal.timeout(7000),
      });
      if (head.status >= 200 && head.status < 400) return true;
      // Many hosts reject HEAD with 405/403 but still serve GET
      if (head.status === 405 || head.status === 403 || head.status === 401) {
        const get = await fetch(candidate, {
          method: "GET",
          redirect: "follow",
          headers: {
            "User-Agent": BROWSER_UA,
            Accept: "text/html,application/xhtml+xml",
          },
          signal: AbortSignal.timeout(8000),
        });
        if (get.status >= 200 && get.status < 400) return true;
      }
    } catch {
      // try GET fallback
      try {
        const get = await fetch(candidate, {
          method: "GET",
          redirect: "follow",
          headers: {
            "User-Agent": BROWSER_UA,
            Accept: "text/html,application/xhtml+xml",
          },
          signal: AbortSignal.timeout(8000),
        });
        if (get.status >= 200 && get.status < 400) return true;
      } catch {
        // next candidate
      }
    }
  }

  return false;
}
