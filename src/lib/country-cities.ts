export type CountryCity = {
  country: "united-kingdom" | "australia" | "canada" | "new-zealand";
  slug: string;
  name: string;
  region: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  answer: string;
  market: string;
  areas: string[];
  localRules: string;
  bestTrades: Array<{ trade: string; why: string }>;
  faqs: Array<{ q: string; a: string }>;
};

export const COUNTRY_CITIES: CountryCity[] = [
  // ---------------------------------------------------------------- United Kingdom
  {
    country: "united-kingdom",
    slug: "london",
    name: "London",
    region: "England",
    titleTag: "Find Contractors in London: Tradespeople for Agencies",
    metaDescription:
      "Search London tradespeople by trade and borough. See who has no website, who owns the firm and which email is safe. First 10 leads free.",
    h1: "Find tradespeople and contractors in London, borough by borough",
    answer:
      "Agencies find London trade businesses by searching one trade in one borough at a time, such as roofers in Croydon or electricians in Hackney. Contractor Leads searches live Google data for that pairing and labels each business No website or Website found, with owner details where they can be matched, so you pitch firms with a visible gap.",
    market:
      "London's trade market is shaped by old housing packed tightly together. Victorian and Edwardian terraces, mansion blocks and converted flats keep builders, roofers, plumbers and electricians busy with loft conversions, rear extensions, rewires and damp repairs. Inner boroughs lean toward refurbishment of period homes and flats, often inside conservation areas, while outer boroughs have more interwar semis where driveways, extensions and new kitchens are common jobs. Commercial fit-out for shops, offices and restaurants adds steady work for electricians, decorators and flooring firms. Most firms are small: a sole trader or a limited company with a van or two, working a handful of neighboring postcodes. Many rely on word of mouth and directory profiles, which is why a borough search often turns up established businesses with thin or missing websites.",
    areas: [
      "Croydon",
      "Bromley",
      "Barnet",
      "Ealing",
      "Enfield",
      "Hackney",
      "Islington",
      "Lambeth",
      "Wandsworth",
      "Richmond upon Thames",
      "Kingston upon Thames",
      "Harrow",
      "Walthamstow",
      "Greenwich",
    ],
    localRules:
      "England has no single general contractor license, so a London builder can trade without one. Specific work is controlled. Gas work legally requires Gas Safe Register registration. Electricians commonly certify their work through competent person schemes such as NICEIC or NAPIT, and window installers often use FENSA. TrustMark is a government endorsed quality scheme that some firms join. For limited companies, director names are public on Companies House, which helps you confirm who runs a business before you write to them.",
    bestTrades: [
      {
        trade: "remodeling",
        why: "Loft conversions and rear extensions are the classic London project, because period terraces have little room to grow sideways. Builders who do them well often have no portfolio site.",
      },
      {
        trade: "roofing",
        why: "Slate and tile roofs on old terraces need regular repair, and flat roofs on extensions add more work. Many London roofers trade on a phone number and reviews alone.",
      },
      {
        trade: "plumbing",
        why: "Older pipework, combi boiler swaps and bathroom refits in flats keep plumbers and heating engineers busy across every borough, and plenty of them only have a Google listing.",
      },
      {
        trade: "electrical",
        why: "Rewiring period homes and fitting out shops and offices gives London electricians a mix of domestic and commercial work that a clear website could present far better.",
      },
    ],
    faqs: [
      {
        q: "Which London boroughs should an agency search first?",
        a: "Start with outer boroughs such as Croydon, Bromley, Barnet and Harrow. They have many owner-run trade firms serving family housing, and a borough is small enough to work through trade by trade. Then move inward to Wandsworth, Lambeth and Hackney, where refurbishment firms cluster. Searching London as one area hides most of these local businesses.",
      },
      {
        q: "What do Londoners call contractors?",
        a: "People say tradespeople, builders, roofers, plumbers and sparks or electricians. Heating work is done by heating engineers or gas engineers, not HVAC companies. Use those words in your emails and landing pages. A message offering help to a contractor reads as foreign, while one written to a builder or roofer in Ealing reads as local.",
      },
      {
        q: "Can I cold email trade businesses in London?",
        a: "UK email marketing falls under PECR and UK GDPR. In general terms, emails to limited companies are allowed if you identify yourself and include an opt-out. Sole traders and some partnerships are treated like individuals and need consent. Check which type each business is, for example on Companies House, and take your own advice before sending.",
      },
      {
        q: "When is the best time to contact London tradespeople?",
        a: "London runs on UK time, GMT in winter and British Summer Time in summer. Tradespeople are usually on site during the day, so early morning before the first job and early evening tend to suit calls. Email can go at any hour, but a short message that arrives before the working day starts is more likely to be read.",
      },
    ],
  },
  {
    country: "united-kingdom",
    slug: "manchester",
    name: "Manchester",
    region: "England",
    titleTag: "Find Contractors in Manchester: Trade Business Leads",
    metaDescription:
      "Find Manchester tradespeople by trade and town, from Salford to Stockport. Spot firms with no website and see owner details. First 10 leads free.",
    h1: "Find tradespeople and contractors across Manchester",
    answer:
      "To find trade businesses in Manchester, an agency searches a single trade in a single town or district, such as plumbers in Stockport or builders in Chorlton. Contractor Leads runs that search on live Google data, shows each firm's rating and review count, and labels it No website or Website found so you know who to pitch first.",
    market:
      "Manchester mixes dense red-brick terraces with a city center full of converted mills, warehouses and newer apartment blocks. The terraces in places like Chorlton, Levenshulme and Salford bring steady work in damp proofing, roof repairs, rewiring and kitchen and bathroom refits. Suburbs to the south such as Didsbury, Sale and Altrincham have larger family homes where extensions, driveways and garden projects are common. The surrounding towns, including Bolton, Bury, Oldham and Rochdale, each have their own set of local firms that rarely travel far. A wet climate keeps roofers, guttering firms and damp specialists in demand through most of the year. Apartment conversions and commercial refurbishment in the center support electricians, decorators and flooring contractors who work for landlords and letting agents as much as for homeowners.",
    areas: [
      "Salford",
      "Stockport",
      "Trafford",
      "Altrincham",
      "Sale",
      "Bury",
      "Bolton",
      "Oldham",
      "Rochdale",
      "Wigan",
      "Didsbury",
      "Chorlton",
      "Stretford",
      "Ashton-under-Lyne",
    ],
    localRules:
      "Manchester follows the rules for England, where builders do not need one general license to trade. What is regulated is the type of work. Anyone working on gas must be on the Gas Safe Register by law. Electricians usually self-certify through a competent person scheme, commonly NICEIC or NAPIT. Replacement window firms often register with FENSA. TrustMark, a government endorsed quality scheme, is optional. If a firm is a limited company, its directors are listed publicly on Companies House.",
    bestTrades: [
      {
        trade: "roofing",
        why: "Frequent rain and aging slate roofs on terraced streets mean roofers and guttering firms get called all year. Many Greater Manchester roofers have reviews but no site of their own.",
      },
      {
        trade: "home-improvement",
        why: "Terraced homes in Chorlton, Levenshulme and Salford are refitted room by room. Small firms doing kitchens, bathrooms and damp repairs often depend entirely on referrals and directory listings.",
      },
      {
        trade: "hvac",
        why: "Heating engineers are in steady demand in a cool, damp city where older boilers get replaced and landlords need regular gas safety checks on rented terraces and flats.",
      },
      {
        trade: "painting",
        why: "Apartment conversions and rental turnover around the city center give painters and decorators repeat work from landlords and agents, yet few of them show that work online.",
      },
    ],
    faqs: [
      {
        q: "Should I search Manchester or the towns around it?",
        a: "Do both, separately. The city of Manchester is only one part of Greater Manchester. Stockport, Bolton, Bury, Oldham, Rochdale and Wigan each have their own local tradespeople who seldom show up in a Manchester search. Run each town as its own search, one trade at a time, and you will build a much fuller list.",
      },
      {
        q: "How should I word outreach to Manchester trade firms?",
        a: "Write the way local customers talk. Say builders, roofers, joiners, plasterers and heating engineers, and name the town you found them in, such as Sale or Bury. Avoid American terms like HVAC or general contractor in the message itself. Keep it short and plain, and refer to something specific you noticed about their online presence.",
      },
      {
        q: "What are the email rules for contacting firms in Manchester?",
        a: "The same UK rules apply as elsewhere in England: PECR and UK GDPR. Broadly, you may email a limited company if you say who you are and offer an opt-out. Sole traders and some partnerships need consent first. Many small trade firms are sole traders, so check the business type before you send anything.",
      },
      {
        q: "Which Manchester leads are worth contacting first?",
        a: "Look for firms labeled No website that already have a solid Google rating and a healthy number of reviews. That combination suggests an established business that wins work by reputation and has not yet invested online. Where an owner name and a safe email are shown, you can write to the decision-maker directly.",
      },
    ],
  },
  {
    country: "united-kingdom",
    slug: "birmingham",
    name: "Birmingham",
    region: "England",
    titleTag: "Find Contractors in Birmingham: Tradespeople for Agencies",
    metaDescription:
      "Search Birmingham and Black Country tradespeople by trade and area. See website status, owner names and email quality. First 10 leads free.",
    h1: "Find tradespeople and contractors in Birmingham and the Black Country",
    answer:
      "Agencies find Birmingham trade businesses by picking one trade and one area, for example electricians in Erdington or builders in Solihull. Contractor Leads searches live Google data for that combination and returns each business with its website status, Google rating, review count and, where it can be matched, the owner's name and a checked email address.",
    market:
      "Birmingham has broad belts of interwar semi-detached houses, Victorian terraces closer to the center and leafier suburbs such as Edgbaston, Harborne and Sutton Coldfield with larger detached homes. The semis generate a steady flow of extensions, driveways, replacement windows and new heating systems. Terraced streets in Selly Oak and Kings Heath, many let to tenants and students, need regular repairs and safety checks. Former industrial buildings and canalside sites have been converted to apartments and offices, which supports commercial electricians, flooring firms and decorators. The neighboring Black Country towns, including Wolverhampton, Walsall, Dudley and West Bromwich, have a long tradition of small trade and fabrication firms that serve their own town first. Family-run businesses are common, and many have traded for years on a van, a phone number and local reputation.",
    areas: [
      "Solihull",
      "Sutton Coldfield",
      "Edgbaston",
      "Harborne",
      "Moseley",
      "Erdington",
      "Selly Oak",
      "Kings Heath",
      "Wolverhampton",
      "Walsall",
      "Dudley",
      "West Bromwich",
      "Halesowen",
    ],
    localRules:
      "As in the rest of England, there is no single license that every Birmingham builder must hold. Regulation attaches to particular jobs. Gas work can only legally be done by someone on the Gas Safe Register. Electrical work is commonly certified through competent person schemes, with NICEIC and NAPIT the names you will see most. Window and door installers often belong to FENSA. Some firms also carry TrustMark, a government endorsed quality scheme. Companies House shows the directors of any limited company for free.",
    bestTrades: [
      {
        trade: "windows-and-doors",
        why: "Streets of interwar semis in Erdington, Hall Green and Solihull are steadily swapping old frames and doors. Local installers compete hard, and many have weak or outdated websites.",
      },
      {
        trade: "general-contractors",
        why: "Side and rear extensions on semi-detached homes are a staple job for Birmingham builders, who often win work by recommendation and have little online proof of past projects.",
      },
      {
        trade: "electrical",
        why: "Rented terraces near the universities need periodic electrical checks, and converted industrial buildings need commercial installs, giving local electricians two markets to advertise to.",
      },
      {
        trade: "concrete",
        why: "Driveway and patio work is popular across the suburbs and the Black Country, where paving and groundwork firms are numerous and frequently listed on Google with no website.",
      },
    ],
    faqs: [
      {
        q: "Which parts of Birmingham should I search first?",
        a: "Begin with Solihull, Sutton Coldfield and Harborne, where homeowners spend on extensions and refits and trade firms are plentiful. Then cover Erdington, Kings Heath and Selly Oak. Treat the Black Country towns of Wolverhampton, Walsall and Dudley as separate searches, because their tradespeople mostly serve their own town and rarely appear under Birmingham.",
      },
      {
        q: "What terms do Birmingham trade businesses use for themselves?",
        a: "Expect builders, roofers, plasterers, plumbers, heating engineers and electricians. Paving and driveway firms often describe themselves as groundworks or landscaping contractors. Use the same terms in your pitch. An email that mentions a firm's trade and its area, such as a roofer in Moseley, shows you looked at the business and did not send a bulk message.",
      },
      {
        q: "Is it legal to email Birmingham tradespeople without consent?",
        a: "It depends on the type of business. Under PECR and UK GDPR, emails to limited companies are generally allowed when you identify yourself and give an opt-out. Sole traders and some partnerships need consent. Companies House will tell you whether a firm is a registered company. This is general information, so confirm your own position before sending.",
      },
      {
        q: "How do I tell a good email address from a risky one?",
        a: "Each email in Contractor Leads carries a label: safe, catch-all, role-based or invalid. Send to safe addresses first. Role-based addresses such as an info inbox may reach an office instead of the owner, and catch-all results cannot be fully confirmed. Skip invalid addresses entirely so you protect your sending reputation.",
      },
    ],
  },
  {
    country: "united-kingdom",
    slug: "glasgow",
    name: "Glasgow",
    region: "Scotland",
    titleTag: "Find Contractors in Glasgow: Trade Business Leads",
    metaDescription:
      "Find Glasgow tradespeople by trade and area, from the West End to Paisley. See who lacks a website and who the owner is. First 10 leads free.",
    h1: "Find tradespeople and contractors in Glasgow",
    answer:
      "An agency finds Glasgow trade businesses by searching one trade in one neighborhood or nearby town, such as roofers in Shawlands or joiners in Paisley. Contractor Leads pulls the results from live Google data and marks each one No website or Website found, along with rating, review count and AI scores for website, SEO, ads and marketing.",
    market:
      "Glasgow's housing is dominated by sandstone tenements, with shared closes, shared roofs and tall rooms that need specialist care. Stonework repair, roofing, sash window refurbishment and communal repairs organized between several owners are everyday work in the West End, Southside and Dennistoun. Further out, areas like Bearsden, Milngavie and Newton Mearns have villas and bungalows where extensions, kitchens and driveways drive demand. Towns around the city, such as Paisley, East Kilbride, Hamilton and Cumbernauld, have a different mix of postwar and newer housing and their own local firms. A wet and windy climate is hard on roofs, gutters and external stone, so repair work rarely slows. Many Glasgow tradespeople are joiners, roofers or plumbers running small firms that depend on reputation within a few neighborhoods.",
    areas: [
      "West End",
      "Southside",
      "Dennistoun",
      "Partick",
      "Shawlands",
      "Govan",
      "Paisley",
      "East Kilbride",
      "Clydebank",
      "Bearsden",
      "Milngavie",
      "Rutherglen",
      "Cumbernauld",
      "Hamilton",
    ],
    localRules:
      "Scotland has its own building standards system, separate from the one used in England and Wales, so do not assume English terms and processes carry over. There is still no single general license for builders. Gas work legally requires Gas Safe Register registration, as it does across the UK. Electricians may hold certification through bodies such as NICEIC or NAPIT, and some firms carry TrustMark, a government endorsed quality scheme. Directors of limited companies registered in Scotland appear on Companies House like any other UK company.",
    bestTrades: [
      {
        trade: "roofing",
        why: "Shared tenement roofs, chimneys and gutters take a beating from Glasgow's rain and wind. Roofers here are busy and plentiful, and many rely on word of mouth between neighbors.",
      },
      {
        trade: "windows-and-doors",
        why: "Sash and case windows in sandstone flats need repair, draft proofing or replacement. It is specialist work with good margins, and few local firms explain it well online.",
      },
      {
        trade: "plumbing",
        why: "Old tenement pipework, shared drains and boiler replacements keep plumbers and heating engineers in demand across the West End and Southside, often for landlords with several flats.",
      },
      {
        trade: "remodeling",
        why: "Joiners and builders refit tenement kitchens and bathrooms and extend bungalows in suburbs like Bearsden. Their finished work is highly visual but rarely shown on a website.",
      },
    ],
    faqs: [
      {
        q: "Which Glasgow areas give the best starting list?",
        a: "Start with the West End, Southside and Shawlands, where tenement repair and refit firms are concentrated. Add Bearsden and Milngavie for firms serving larger homes. After that, search Paisley, East Kilbride and Hamilton on their own. These towns sit outside the city and have separate sets of tradespeople that a Glasgow search alone will miss.",
      },
      {
        q: "What local wording should I use for Glasgow trades?",
        a: "Joiner is used far more than carpenter, and people talk about roofers, plumbers, sparks and heating engineers. A stair or entrance shared by a tenement is a close, and shared repairs often go through a property factor. Using these terms correctly in a pitch tells a Glasgow business owner you understand the work they do.",
      },
      {
        q: "Do Scottish firms follow different email rules?",
        a: "No, the UK-wide rules apply: PECR and UK GDPR. In general, you can email a limited company if you identify yourself and include an opt-out, while sole traders and some partnerships need consent. Many joiners and roofers are sole traders, so check before sending. Treat this as general guidance, not legal advice for your campaign.",
      },
      {
        q: "Is Glasgow in the same time zone as London?",
        a: "Yes. Glasgow uses UK time, GMT in winter and British Summer Time in summer. Winter days are short this far north, so outdoor trades often start early and finish in the afternoon. That can make late afternoon a reasonable window for calls in winter, while email sent early in the morning suits any season.",
      },
    ],
  },
  {
    country: "united-kingdom",
    slug: "leeds",
    name: "Leeds",
    region: "England",
    titleTag: "Find Contractors in Leeds: Tradespeople for Agencies",
    metaDescription:
      "Search Leeds and West Yorkshire tradespeople by trade and area. Find firms with no website, see owners and email status. First 10 leads free.",
    h1: "Find tradespeople and contractors in Leeds and West Yorkshire",
    answer:
      "Agencies find Leeds trade businesses by searching one trade per area, like builders in Horsforth or plumbers in Morley. Contractor Leads uses live Google data to list the firms in that area, labels each as No website or Website found, and adds the owner or decision-maker where a match exists, so your first message can go to the right person.",
    market:
      "Leeds has a housing mix that runs from stone and brick terraces, including the back-to-back houses the city is known for, to large Victorian villas in Headingley and Roundhay and newer estates on the edges. Student lets around Headingley and Hyde Park create constant maintenance work for landlords. Family suburbs such as Horsforth, Chapel Allerton and Garforth see extensions, loft conversions and kitchen refits. Outlying market towns like Wetherby and Otley have stone cottages and higher-value homes that attract specialist builders and stonemasons. Mills and warehouses near the center have been turned into flats and offices, which brings commercial fit-out work. Nearby Bradford, Wakefield, Huddersfield and Harrogate each have their own trade communities, so a West Yorkshire campaign is really several local markets side by side.",
    areas: [
      "Headingley",
      "Roundhay",
      "Horsforth",
      "Chapel Allerton",
      "Morley",
      "Pudsey",
      "Garforth",
      "Wetherby",
      "Otley",
      "Bradford",
      "Wakefield",
      "Harrogate",
      "Huddersfield",
    ],
    localRules:
      "Leeds trades work under the English system: no general builder's license, but controls on certain work. Gas engineers must be registered with the Gas Safe Register by law. Most electricians sign off their work through a competent person scheme such as NICEIC or NAPIT. FENSA covers many replacement window installers. TrustMark is a government endorsed quality scheme that firms can choose to join. To see who is behind a limited company in Leeds, look up its directors on Companies House.",
    bestTrades: [
      {
        trade: "remodeling",
        why: "Loft conversions and kitchen extensions are popular in Horsforth, Chapel Allerton and Roundhay. Leeds builders doing this work often have strong reviews and almost no web presence.",
      },
      {
        trade: "roofing",
        why: "Stone slate and Welsh slate roofs on terraces and villas need skilled repair, and exposed Pennine weather keeps roofers booked. Many advertise only through a Google listing.",
      },
      {
        trade: "hvac",
        why: "Landlords with student houses in Headingley need boilers serviced and replaced on a schedule, which gives local heating engineers steady work worth promoting to more landlords.",
      },
      {
        trade: "landscaping",
        why: "Suburbs and market towns like Wetherby and Otley have larger gardens, so landscapers and paving firms do well there, and photo-led marketing suits their work.",
      },
    ],
    faqs: [
      {
        q: "Where in Leeds should I begin searching?",
        a: "Begin with Horsforth, Roundhay and Chapel Allerton for firms serving homeowners, then Headingley for trades that work with landlords. Morley, Pudsey and Garforth each have local firms of their own. Search Bradford, Wakefield, Huddersfield and Harrogate separately, since tradespeople there serve those towns and seldom list Leeds as their base.",
      },
      {
        q: "How do Leeds tradespeople describe their work?",
        a: "You will see builders, joiners, roofers, plasterers, plumbers and heating engineers. Stone-built areas also have stonemasons and pointing specialists. Match that language in your outreach and name the area, for example a joiner in Otley. Avoid terms like HVAC contractor, which are not used locally and make a message look like it was written for another country.",
      },
      {
        q: "What should I know about emailing Leeds trade firms?",
        a: "UK rules under PECR and UK GDPR apply. Speaking generally, limited companies can be emailed if you identify yourself clearly and include a way to opt out. Sole traders and some partnerships require consent. Because many small Leeds firms are sole traders, check the business type first, and keep records of how you sourced each contact.",
      },
      {
        q: "How many leads do I need to test Leeds as a market?",
        a: "You can start small. The first 10 leads are free, and each lead after that costs one credit, with plans from $19.99 a month. Run one trade in one area, such as roofers in Pudsey, review the website labels and AI scores, and write to the few businesses with the clearest gap before widening the search.",
      },
    ],
  },

  // ---------------------------------------------------------------- Australia
  {
    country: "australia",
    slug: "sydney",
    name: "Sydney",
    region: "New South Wales",
    titleTag: "Find Contractors in Sydney: Tradie Leads for Agencies",
    metaDescription:
      "Search Sydney tradies by trade and suburb, from Parramatta to Manly. See website status, owner names and email quality. First 10 leads free.",
    h1: "Find tradies and contractors in Sydney, suburb by suburb",
    answer:
      "Agencies find Sydney trade businesses by searching a single trade in a single suburb or council area, such as electricians in Parramatta or landscapers in Hornsby. Contractor Leads runs the search on live Google data and labels every business No website or Website found, with Google rating, review count and AI scores, so the weakest online presences stand out.",
    market:
      "Sydney spreads from harbor and beach suburbs to a wide belt of western and south-western growth areas, and the trade work changes along the way. Inner suburbs have terraces and older apartment blocks, where renovations are tight, access is hard and strata buildings need ongoing maintenance. The North Shore and Northern Beaches have larger homes with pools, decks and gardens. Out west, around Penrith, Blacktown, Liverpool and Campbelltown, new estates bring demand for landscaping, fencing, concreting and air conditioning. Warm, humid summers and salt air near the coast are tough on paint, roofs and metalwork. Most businesses are small operators: a licensed tradie with an apprentice or a family company working a cluster of suburbs. Many of them pick up work through referrals and social media and never get around to a proper website.",
    areas: [
      "Parramatta",
      "Blacktown",
      "Penrith",
      "Liverpool",
      "Campbelltown",
      "Bankstown",
      "Hornsby",
      "Chatswood",
      "Manly",
      "Bondi",
      "Sutherland",
      "Castle Hill",
      "Ryde",
      "Cronulla",
    ],
    localRules:
      "Trade licensing in Australia is handled state by state, and Sydney falls under New South Wales. NSW Fair Trading is the body responsible for licensing builders and tradespeople in the state, and many tradies display a license number on their vans and quotes. Requirements vary by trade and by the kind of work, so describe them in general terms in your outreach. ABN Lookup is a free public register where you can confirm that a business name matches a registered Australian Business Number before you contact it.",
    bestTrades: [
      {
        trade: "pool-services",
        why: "Backyard pools are common on the North Shore, Northern Beaches and Sutherland Shire, and a long swimming season keeps pool cleaners and repairers busy without much marketing.",
      },
      {
        trade: "hvac",
        why: "Humid summers make air conditioning a standard install in western Sydney homes, where it gets hotter than on the coast. Many installers there have only a Google profile.",
      },
      {
        trade: "landscaping",
        why: "New estates around Penrith, Blacktown and Campbelltown need turf, paving and retaining walls from scratch, and landscapers in these growth areas are often too busy to build a website.",
      },
      {
        trade: "painting",
        why: "Salt air and strong sun wear exteriors quickly in coastal suburbs, and strata buildings repaint on a cycle, giving painters both residential and body corporate work to promote.",
      },
    ],
    faqs: [
      {
        q: "Which Sydney suburbs should an agency search first?",
        a: "Start in the west and south-west: Parramatta, Blacktown, Penrith, Liverpool and Campbelltown. These areas have many owner-run trade businesses serving new and established housing. Then try Hornsby, Castle Hill and the Sutherland Shire. Search by suburb or council area, because a single search for Sydney covers too much ground and surfaces only a fraction of the local operators.",
      },
      {
        q: "What do Sydney trade businesses call themselves?",
        a: "Tradie is the everyday word. Electricians are sparkies, carpenters are chippies, and cooling work is air conditioning, not HVAC. A general contractor is usually just a builder. Write your emails with those terms and mention the suburb. Plain, friendly wording works better than formal sales language with most Australian small business owners.",
      },
      {
        q: "What are the rules for emailing Sydney businesses?",
        a: "Commercial email in Australia is covered by the Spam Act 2003. In general terms it requires consent, which can be express or inferred, clear identification of the sender, and a working unsubscribe in every message. Whether inferred consent applies depends on the circumstances, so get advice for your own campaign before you send at volume.",
      },
      {
        q: "What time zone should I plan Sydney outreach around?",
        a: "Sydney uses Australian Eastern time and moves to daylight saving time over the summer months. Tradies generally start early, often around sunrise, and finish mid-afternoon. If you are writing from North America or Europe, schedule emails to land early in the Sydney morning, and save phone calls for the mid to late afternoon there.",
      },
    ],
  },
  {
    country: "australia",
    slug: "melbourne",
    name: "Melbourne",
    region: "Victoria",
    titleTag: "Find Contractors in Melbourne: Tradie Leads",
    metaDescription:
      "Find Melbourne tradies by trade and suburb. See which businesses have no website, who owns them and whether the email is safe. First 10 leads free.",
    h1: "Find tradies and contractors across Melbourne",
    answer:
      "To find trade businesses in Melbourne, an agency searches one trade in one suburb at a time, such as plumbers in Footscray or builders in Glen Waverley. Contractor Leads returns the businesses from live Google data, each labeled No website or Website found, with owner details where they can be matched and an email marked safe, catch-all, role-based or invalid.",
    market:
      "Melbourne's inner suburbs are full of Victorian and Edwardian terraces and weatherboard cottages, many under heritage controls, where restoration, restumping, rear extensions and period-style painting are common jobs. The middle ring, in places like Box Hill, Glen Waverley and Essendon, has brick homes on larger blocks that are often knocked down and rebuilt or split into townhouses. The outer growth corridors around Werribee, Craigieburn and the south-east fill with new estates that need fencing, landscaping, concreting and heating and cooling. The weather is famously changeable, with cold snaps and hot spells in the same week, so both heating and cooling matter. Trade businesses range from one-person operators to mid-sized building firms, and many serve only one side of the city because cross-town travel eats into the day.",
    areas: [
      "Richmond",
      "St Kilda",
      "Footscray",
      "Brunswick",
      "Box Hill",
      "Dandenong",
      "Frankston",
      "Werribee",
      "Craigieburn",
      "Ringwood",
      "Glen Waverley",
      "Sunshine",
      "Essendon",
      "Geelong",
    ],
    localRules:
      "Australia licenses trades at state level, so Melbourne businesses work under Victorian rules. Victoria's building regulator oversees registration for builders and related practitioners, and plumbing and electrical work have their own state licensing arrangements. The details depend on the trade and the size of the job, so keep any reference to them general. Before you reach out, you can check a business on ABN Lookup, the free public register of Australian Business Numbers, to confirm the trading name and that the registration is active.",
    bestTrades: [
      {
        trade: "hvac",
        why: "Melbourne needs heating in winter and cooling in summer, so ducted heating, split systems and servicing keep installers busy in every season, especially in the growth corridors.",
      },
      {
        trade: "remodeling",
        why: "Rear extensions on terraces and weatherboard cottages in Brunswick, Richmond and Footscray are a Melbourne staple, and small renovation builders seldom publish their finished projects.",
      },
      {
        trade: "fencing",
        why: "New estates around Werribee and Craigieburn need boundary fences on every lot, and townhouse subdivisions in the middle suburbs add more. Fencing contractors rarely market beyond referrals.",
      },
      {
        trade: "painting",
        why: "Weatherboard homes need repainting more often than brick, and heritage streets expect careful period work. Skilled local painters often lack a gallery of their jobs online.",
      },
    ],
    faqs: [
      {
        q: "Which Melbourne suburbs are best to search first?",
        a: "Pick one side of the city and work through it. In the west, try Footscray, Sunshine and Werribee. In the east, Box Hill, Ringwood and Glen Waverley. In the south-east, Dandenong and Frankston. Tradies tend to stay on their side of town, so suburb searches give cleaner lists than one search across the whole metro area.",
      },
      {
        q: "What wording works with Melbourne tradies?",
        a: "Use tradie, sparky, chippy, plumber and builder, and say heating and cooling or air conditioning instead of HVAC. Mention the suburb and something real about the business, like its reviews. Keep the tone relaxed and direct. Owners here tend to respond to a short, specific note far better than to a polished corporate pitch.",
      },
      {
        q: "Is cold email allowed for Melbourne businesses?",
        a: "The Spam Act 2003 applies across Australia, including Victoria. Broadly, a commercial email needs consent, either express or inferred, must identify who sent it, and must contain an unsubscribe that works. How inferred consent applies to a published business address depends on the context. Treat this as general information and confirm your approach first.",
      },
      {
        q: "When should I contact Melbourne trade businesses?",
        a: "Melbourne is on Australian Eastern time and observes daylight saving in summer, matching Sydney. Most tradies are on the tools from early morning, so phone calls land best in the mid-afternoon or early evening. Emails sent to arrive before the workday starts are more likely to be seen while the owner checks their phone over coffee.",
      },
    ],
  },
  {
    country: "australia",
    slug: "brisbane",
    name: "Brisbane",
    region: "Queensland",
    titleTag: "Find Contractors in Brisbane: Tradie Leads for Agencies",
    metaDescription:
      "Search Brisbane tradies by trade and suburb, from Chermside to Ipswich. Spot businesses with no website and see owner details. First 10 leads free.",
    h1: "Find tradies and contractors in Brisbane and South East Queensland",
    answer:
      "Agencies find Brisbane trade businesses by searching one trade in one suburb or neighboring city, for example roofers in Chermside or pest controllers in Ipswich. Contractor Leads searches live Google data for that pairing, labels each result No website or Website found, and shows rating, review count and AI scores so you can rank who to approach.",
    market:
      "Brisbane's subtropical climate drives much of its trade work. The classic Queenslander, a timber house raised on stumps with wide verandas, needs regular painting, restumping and timber repair, and many are lifted and built in underneath. Heat, humidity and summer storms create demand for air conditioning, roofing, guttering and storm repairs. Termites are a known risk for timber homes, so pest inspections and treatments are routine. Pools, decks and outdoor living areas are common across the suburbs. Growth areas such as North Lakes, Springfield and the Logan and Ipswich corridors add new housing that needs landscaping, fencing and solar. The trade community is made up largely of licensed small operators who cover a patch of suburbs and often market themselves through local Facebook groups and referrals.",
    areas: [
      "Fortitude Valley",
      "Chermside",
      "Indooroopilly",
      "Carindale",
      "Sunnybank",
      "Ipswich",
      "Logan",
      "Redcliffe",
      "North Lakes",
      "Springfield",
      "Cleveland",
      "Caboolture",
      "Wynnum",
      "Toowong",
    ],
    localRules:
      "Trade licensing is a state matter in Australia, and Brisbane comes under Queensland. The Queensland Building and Construction Commission, usually shortened to QBCC, is the state body that licenses building contractors and many trades. Businesses often quote their QBCC license number in ads and on vehicles. Exact requirements differ by trade and job, so refer to them only in general terms. ABN Lookup, the free public register, lets you check that a business name and Australian Business Number match before you get in touch.",
    bestTrades: [
      {
        trade: "pest-control",
        why: "Termites and a humid climate make pest inspections and treatments a routine cost for Brisbane homeowners, especially in timber Queenslanders, so pest controllers have steady local demand.",
      },
      {
        trade: "hvac",
        why: "Long, sticky summers make air conditioning close to essential in Brisbane homes. Installers and service technicians are numerous, and many compete on a Google listing alone.",
      },
      {
        trade: "roofing",
        why: "Summer storms and hail damage metal and tile roofs, and older Queenslanders need roof restorations. Roofers get bursts of urgent enquiries they could capture better with a clear site.",
      },
      {
        trade: "solar",
        why: "Strong sunshine through most of the year makes rooftop solar popular across Brisbane's suburbs and growth corridors, and local installers need help standing apart from national sellers.",
      },
    ],
    faqs: [
      {
        q: "Which Brisbane areas should I search first?",
        a: "Start with established northside and southside hubs such as Chermside, Carindale and Sunnybank, then growth areas like North Lakes and Springfield. Treat Ipswich, Logan, Redcliffe and Caboolture as separate searches. Each has its own trade businesses that serve their local area and may never describe themselves as Brisbane based.",
      },
      {
        q: "How do Brisbane tradies talk about their services?",
        a: "The usual Australian terms apply: tradies, sparkies, chippies, and air conditioning or just aircon, not HVAC. You will also see Brisbane-specific services such as restumping, house raising and Queenslander renovations. Mentioning the right local service in your pitch shows you understand the kind of work the business actually does.",
      },
      {
        q: "What email law applies to Brisbane outreach?",
        a: "The Spam Act 2003 applies in Queensland as it does nationally. In general, you need consent, which may be express or inferred, you must identify yourself as the sender, and every message needs a working unsubscribe. Whether you can rely on inferred consent depends on the situation, so check your own position before a larger send.",
      },
      {
        q: "Does Brisbane share a time zone with Sydney?",
        a: "Only for part of the year. Brisbane is on Australian Eastern Standard Time all year and does not observe daylight saving, so in summer it sits behind Sydney and Melbourne. Tradies start very early to beat the heat. Aim for emails to arrive at dawn local time and make calls in the afternoon.",
      },
    ],
  },
  {
    country: "australia",
    slug: "perth",
    name: "Perth",
    region: "Western Australia",
    titleTag: "Find Contractors in Perth: Tradie Leads for Agencies",
    metaDescription:
      "Find Perth tradies by trade and suburb, from Joondalup to Mandurah. See website status, owner names and email quality. First 10 leads free.",
    h1: "Find tradies and contractors in Perth",
    answer:
      "An agency finds Perth trade businesses by searching a trade and a suburb together, such as pool services in Joondalup or electricians in Rockingham. Contractor Leads pulls matching businesses from live Google data, marks each one No website or Website found, and adds the owner or decision-maker where it can be matched, plus a labeled email address.",
    market:
      "Perth stretches a long way north and south along the coast, with low-density suburbs of single-story brick homes on sandy soil. Hot, dry summers and mild winters shape demand: air conditioning, rooftop solar, pools, patios and shade structures are everyday work. Gardens need irrigation, known locally as reticulation, and bore systems are common. Coastal suburbs deal with salt and wind, which wear down fences, roofs and paint. New estates continue to open in corridors toward Ellenbrook, Baldivis, Wanneroo and Mandurah, bringing landscaping, fencing and concreting jobs. Older areas such as Subiaco and Fremantle have character homes and limestone buildings that call for more careful renovation. The city's distance from the rest of the country means its trade businesses are overwhelmingly local operators serving their own corridor.",
    areas: [
      "Fremantle",
      "Joondalup",
      "Rockingham",
      "Mandurah",
      "Midland",
      "Armadale",
      "Subiaco",
      "Scarborough",
      "Cannington",
      "Morley",
      "Wanneroo",
      "Ellenbrook",
      "Baldivis",
    ],
    localRules:
      "Western Australia sets its own trade licensing rules, as each Australian state does. Building work in Perth is overseen by the WA building regulator, which handles registration for builders and several related trades, and electrical and plumbing work carry their own state licensing requirements. Rules vary with the trade and the value of the job, so keep references general in your outreach. You can confirm a business's registered name and status on ABN Lookup, the free public register, before making contact.",
    bestTrades: [
      {
        trade: "solar",
        why: "Perth's long run of clear, sunny days makes rooftop solar and batteries an easy sell to homeowners, and smaller local installers need marketing to compete with bigger brands.",
      },
      {
        trade: "pool-services",
        why: "Backyard pools are a fixture of Perth suburbs, and hot summers mean regular cleaning, equipment repairs and resurfacing. Many pool technicians run a van and a phone, nothing more.",
      },
      {
        trade: "landscaping",
        why: "Sandy soil and dry summers make reticulation, artificial turf and paving common jobs, particularly in new estates around Ellenbrook and Baldivis where every yard starts bare.",
      },
      {
        trade: "fencing",
        why: "New subdivisions need boundary fencing, and coastal wind and salt shorten the life of older fences in suburbs like Scarborough and Rockingham, so replacement work is constant.",
      },
    ],
    faqs: [
      {
        q: "How should I split Perth into search areas?",
        a: "Think in corridors. Search the north through Joondalup, Wanneroo and Scarborough, the east through Midland, Morley and Ellenbrook, and the south through Cannington, Armadale, Rockingham and Baldivis. Run Fremantle and Mandurah on their own. Perth is long and narrow, and most tradies stick to one corridor, so suburb searches match how they really work.",
      },
      {
        q: "Are there Perth-specific trade terms I should know?",
        a: "Yes. Garden irrigation is called reticulation, or retic, and bore installers are a trade of their own. Outdoor roofed areas are patios, and limestone walls are a regular landscaping job. Otherwise use the usual tradie, sparky and air conditioning wording. Getting these terms right helps your message sound like it came from someone who knows Perth.",
      },
      {
        q: "Can I email Perth trade businesses I have not dealt with?",
        a: "Commercial email in Western Australia is governed by the national Spam Act 2003. Broadly it requires consent, express or inferred, accurate sender identification and a functioning unsubscribe. Whether a conspicuously published business email supports inferred consent depends on the details and relevance of your message. Use this as a starting point and seek advice for your campaign.",
      },
      {
        q: "What time zone is Perth in for outreach planning?",
        a: "Perth runs on Australian Western Standard Time and does not use daylight saving. It is behind Sydney and Melbourne, and the gap widens in summer when the eastern states move their clocks. If you already schedule outreach for the east coast, build a separate Perth schedule so messages do not arrive in the middle of the night.",
      },
    ],
  },
  {
    country: "australia",
    slug: "adelaide",
    name: "Adelaide",
    region: "South Australia",
    titleTag: "Find Contractors in Adelaide: Tradie Leads for Agencies",
    metaDescription:
      "Search Adelaide tradies by trade and suburb, from Glenelg to Gawler. Find businesses with no website and see who owns them. First 10 leads free.",
    h1: "Find tradies and contractors in Adelaide",
    answer:
      "Agencies find Adelaide trade businesses by searching one trade in one suburb, such as painters in Unley or solar installers in Salisbury. Contractor Leads uses live Google data to return those businesses, each labeled No website or Website found, with Google rating and review count, and AI scores for website, SEO, ads and marketing to guide your pitch.",
    market:
      "Adelaide is a compact, planned city with a strong stock of character homes. Bluestone and sandstone villas, cottages and bungalows in suburbs like Norwood, Unley and Prospect need stonework repair, salt damp treatment, re-roofing and sympathetic extensions. Summers are hot and dry, which supports air conditioning, solar and shade work, and reactive clay soils in parts of the city lead to cracking, underpinning and paving repairs. The northern and southern suburbs, around Salisbury, Elizabeth and Morphett Vale, have more modest postwar and newer housing with steady demand for maintenance trades. The Adelaide Hills and Mount Barker bring cooler weather, larger blocks and bushfire-conscious building. Trade businesses here are typically long-standing family operations with loyal local customers, and a good share have never needed much of an online presence.",
    areas: [
      "Glenelg",
      "Norwood",
      "Unley",
      "Prospect",
      "Port Adelaide",
      "Salisbury",
      "Elizabeth",
      "Modbury",
      "Marion",
      "Morphett Vale",
      "Mount Barker",
      "Gawler",
      "Semaphore",
    ],
    localRules:
      "In Australia each state licenses its own trades, and Adelaide is covered by South Australia. Consumer and Business Services, known as CBS, is the state agency responsible for licensing builders and trades such as plumbing and electrical work there. Tradies commonly show a license number on quotes and advertising. Because conditions vary by trade and type of work, mention licensing only in general terms. ABN Lookup is a free public register you can use to confirm a business name and Australian Business Number before you write.",
    bestTrades: [
      {
        trade: "solar",
        why: "Hot, dry and sunny conditions make rooftop solar common across Adelaide, from Salisbury to Marion. Local installers benefit from marketing that separates them from interstate sales outfits.",
      },
      {
        trade: "remodeling",
        why: "Stone villas and bungalows in Norwood, Unley and Prospect are extended and restored with care. Builders who specialize in character homes have striking work that few show online.",
      },
      {
        trade: "hvac",
        why: "Summer heatwaves make air conditioning a priority, and evaporative and reverse cycle systems both need servicing. Many Adelaide installers are small firms with only a basic listing.",
      },
      {
        trade: "concrete",
        why: "Reactive clay soils crack paths, driveways and slabs in parts of Adelaide, so concreting and paving repair is regular work for small contractors who rarely advertise.",
      },
    ],
    faqs: [
      {
        q: "Which Adelaide suburbs should I search first?",
        a: "Start with the inner east and south, such as Norwood, Unley and Marion, where renovation trades are concentrated. Then search Salisbury, Elizabeth and Modbury in the north and Morphett Vale in the south. Run Mount Barker and Gawler separately, as they act like towns of their own with tradespeople who mostly stay local.",
      },
      {
        q: "What is distinctive about pitching Adelaide tradies?",
        a: "Adelaide is a relationship market, and many businesses are family run and well known in their area. Use everyday terms like tradie, sparky and air conditioning. Mention local specialties such as salt damp repair or stone restoration where relevant. A modest, specific message tends to land better here than a hard sell.",
      },
      {
        q: "What must a marketing email to an Adelaide business include?",
        a: "Under the Spam Act 2003, which applies nationally, commercial emails generally need consent, either express or inferred, clear information about who the sender is, and a working unsubscribe. Whether your message meets the consent requirement depends on the circumstances. This is a general summary, so confirm the details for your own outreach before you begin.",
      },
      {
        q: "Is Adelaide's time zone different from the east coast?",
        a: "Yes. Adelaide uses Australian Central time, which is half an hour behind Sydney and Melbourne, and it observes daylight saving in summer. The half-hour offset is easy to miss when scheduling. Set Adelaide as its own time zone in your sending tool so emails arrive early in the local morning.",
      },
    ],
  },

  // ---------------------------------------------------------------- Canada
  {
    country: "canada",
    slug: "toronto",
    name: "Toronto",
    region: "Ontario",
    titleTag: "Find Contractors in Toronto: Leads for Agencies",
    metaDescription:
      "Search Toronto and GTA contractors by trade and area. See who has no website, who owns the company and which emails are safe. First 10 leads free.",
    h1: "Find contractors in Toronto and the GTA",
    answer:
      "Agencies find Toronto contractors by searching one trade in one district or GTA city, such as roofers in Scarborough or HVAC companies in Mississauga. Contractor Leads searches live Google data for that area and labels each business No website or Website found, with owner details where they can be matched, so you can start with the clearest opportunities.",
    market:
      "Toronto's older neighborhoods are lined with brick semi-detached and detached houses, many a century old, alongside a dense core of condo towers. The houses produce constant renovation work: basement waterproofing and finishing, knob-and-tube rewiring, new furnaces, roof replacements and rear additions. Condos support a separate group of contractors focused on unit renovations, flooring and painting within building rules. Cold winters, humid summers and freeze-thaw cycles are hard on roofs, masonry, driveways and foundations. Around the city, Mississauga, Brampton, Vaughan and Markham have large areas of newer suburban homes where landscaping, decks, windows and HVAC replacement are the main jobs. The contractor base is very diverse, with many family firms and owner-operators, and a good number run their business almost entirely on referrals within their community.",
    areas: [
      "Scarborough",
      "North York",
      "Etobicoke",
      "East York",
      "Mississauga",
      "Brampton",
      "Vaughan",
      "Markham",
      "Richmond Hill",
      "Oakville",
      "Pickering",
      "Ajax",
      "Oshawa",
      "Burlington",
    ],
    localRules:
      "Trades in Canada are regulated by province, and Toronto falls under Ontario. Skilled Trades Ontario is the provincial body for trade certification. The Electrical Safety Authority licenses electrical contractors, and the Technical Standards and Safety Authority, or TSSA, oversees fuels such as natural gas, which matters for furnace and gas appliance work. Requirements differ by trade, so speak about them generally in your outreach. Municipal rules can also apply to some contractors, so avoid stating specifics you have not confirmed.",
    bestTrades: [
      {
        trade: "hvac",
        why: "Cold winters and humid summers mean every Toronto home needs both a furnace and air conditioning. Replacement and servicing work is steady, and competition for it is fierce online.",
      },
      {
        trade: "roofing",
        why: "Snow, ice and freeze-thaw cycles shorten the life of asphalt shingles and flat roofs on older Toronto houses, so roofers are busy and many still rely on lawn signs.",
      },
      {
        trade: "remodeling",
        why: "Basement finishing and additions are popular ways to gain space in older brick homes. Renovation contractors here often have full schedules and thin, outdated or missing websites.",
      },
      {
        trade: "landscaping",
        why: "Suburban lots in Mississauga, Vaughan and Markham support landscaping and interlock paving in the warm months, and many of the same firms switch to snow removal in winter.",
      },
    ],
    faqs: [
      {
        q: "Which Toronto areas should an agency search first?",
        a: "Start with Scarborough, North York and Etobicoke, which have large numbers of owner-run contractors. Then search the surrounding GTA cities one at a time: Mississauga, Brampton, Vaughan and Markham. Each of these has its own contractor base. Searching by district or city, one trade at a time, produces far more businesses than a single Toronto search.",
      },
      {
        q: "Can I send cold emails to Toronto contractors?",
        a: "Canada's anti-spam law, CASL, applies. In general terms it requires express or implied consent, clear identification of the sender and an unsubscribe mechanism in each message. Whether implied consent exists depends on the facts, such as how the address was published and how relevant your message is. Review the rules for your own case before sending.",
      },
      {
        q: "When is the best time of year to pitch Toronto contractors?",
        a: "Work is seasonal. Roofers, landscapers and exterior trades are busiest from spring to fall and plan their marketing in late winter. HVAC firms see rushes at the start of the heating and cooling seasons. Reaching out shortly before a trade's busy period, while the owner still has time to talk, usually works well.",
      },
      {
        q: "What time zone are Toronto contractors in?",
        a: "Toronto is on Eastern time and observes daylight saving. Contractors are often on job sites from early morning, so calls tend to connect best late in the afternoon. Email sent to arrive first thing in the morning Eastern time gives the owner a chance to read it before the crew heads out.",
      },
    ],
  },
  {
    country: "canada",
    slug: "vancouver",
    name: "Vancouver",
    region: "British Columbia",
    titleTag: "Find Contractors in Vancouver: Leads for Agencies",
    metaDescription:
      "Find Vancouver and Lower Mainland contractors by trade and city. See website status, owner names and email quality. First 10 leads free.",
    h1: "Find contractors in Vancouver and the Lower Mainland",
    answer:
      "To find contractors in Vancouver, an agency searches one trade in one neighborhood or nearby city, such as plumbers in Burnaby or painters in North Vancouver. Contractor Leads runs that search against live Google data and returns each business with a No website or Website found label, Google rating, review count and AI scores for website, SEO, ads and marketing.",
    market:
      "Vancouver's mild, rainy climate defines its trade work. Moisture management is a constant concern, so roofing, gutters, exterior painting, siding and drainage keep contractors busy through the wet months. The city has many older wood-frame houses being renovated, replaced or added to with laneway homes and basement suites, along with a large stock of condos and townhouses run by strata corporations that hire trades for building-wide repairs. The North Shore's steep, forested lots bring drainage, retaining wall and tree-related work. Suburban cities such as Surrey, Langley and Coquitlam continue to add new housing, which supports framing, finishing, landscaping and fencing. Heat pumps have become a common upgrade as homeowners add cooling. Many contractors are small crews who work in a few neighboring municipalities and get most of their jobs through referrals.",
    areas: [
      "Burnaby",
      "Surrey",
      "Richmond",
      "North Vancouver",
      "West Vancouver",
      "Coquitlam",
      "New Westminster",
      "Langley",
      "Delta",
      "Port Moody",
      "Maple Ridge",
      "Kitsilano",
      "White Rock",
    ],
    localRules:
      "Canada regulates trades at the provincial level, so Vancouver contractors follow British Columbia rules. Technical Safety BC oversees safety for regulated work such as electrical and gas systems. Residential builders in the province are licensed through BC Housing. Many contractors also deal with strata corporations, which set their own requirements for work inside condo and townhouse buildings. Because obligations vary by trade and project, describe them in general terms and avoid quoting specific requirements you have not verified yourself.",
    bestTrades: [
      {
        trade: "roofing",
        why: "Months of steady rain, moss growth and overhanging trees wear down Vancouver roofs and gutters. Roofers and gutter cleaners are in constant demand and often under-marketed.",
      },
      {
        trade: "painting",
        why: "Wet winters are hard on exterior paint and wood siding, and strata buildings repaint on a schedule. Painters have a short dry season to fill and benefit from early bookings.",
      },
      {
        trade: "hvac",
        why: "Heat pump installs have grown as Vancouver homeowners add cooling for warmer summers. HVAC contractors who explain the option clearly online can win this work.",
      },
      {
        trade: "remodeling",
        why: "Basement suites, laneway homes and full renovations of older wood-frame houses are common across the city, and small renovation firms seldom document their projects on a website.",
      },
    ],
    faqs: [
      {
        q: "How should I break up Vancouver for searching?",
        a: "Search by municipality. Start with Burnaby, Surrey and Richmond, which have many contractors, then North Vancouver and West Vancouver for firms serving the North Shore. Add Coquitlam, Langley and Maple Ridge after that. The City of Vancouver is only one part of the Lower Mainland, and most contractors identify with their own city.",
      },
      {
        q: "What makes Vancouver contractors different to pitch?",
        a: "Many work for strata corporations and property managers as well as homeowners, so their marketing needs to speak to both. Rain-related services such as gutters, drainage and envelope repair are local specialties. Mention the municipality and the type of client the business seems to serve, and your message will feel more relevant.",
      },
      {
        q: "What does CASL mean for emailing Vancouver businesses?",
        a: "CASL, Canada's anti-spam legislation, covers commercial emails sent to recipients in British Columbia. Broadly it calls for express or implied consent, identification of who is sending the message and an unsubscribe option. Implied consent depends on specific conditions, so do not assume it applies to every published address. Confirm your approach before a campaign.",
      },
      {
        q: "What time zone should Vancouver outreach follow?",
        a: "Vancouver is on Pacific time, three hours behind Toronto. If your agency is based in the east, morning sends will arrive too early on the coast unless you schedule them by recipient time zone. Contractors are typically on site early, so late afternoon Pacific time is a reasonable window for phone calls.",
      },
    ],
  },
  {
    country: "canada",
    slug: "calgary",
    name: "Calgary",
    region: "Alberta",
    titleTag: "Find Contractors in Calgary: Leads for Agencies",
    metaDescription:
      "Search Calgary contractors by trade and community, from Bowness to Airdrie. See who has no website and who owns the firm. First 10 leads free.",
    h1: "Find contractors in Calgary and nearby communities",
    answer:
      "Agencies find Calgary contractors by searching one trade in one community or neighboring town, such as roofers in Tuscany or fencing companies in Airdrie. Contractor Leads searches live Google data for that pairing and labels each business No website or Website found, with the owner where they can be matched and an email marked safe, catch-all, role-based or invalid.",
    market:
      "Calgary is a spread-out prairie city where most housing is detached homes in planned suburban communities, with new ones still being built on the edges in areas like Mahogany, Seton and Evanston. The weather is the main driver of trade demand. Summer hailstorms damage roofs, siding and windows, creating waves of repair work. Winters are long and cold, with sudden warm chinook winds that cause rapid freeze-thaw swings, so furnaces, insulation, concrete and exterior finishes all take a beating. Dry air and clay soils affect foundations and driveways. Inner-city areas such as the Beltline, Bridgeland and Kensington see infill houses and condo renovations. Nearby Airdrie, Cochrane, Okotoks and Chestermere have grown quickly and have their own contractors. Many firms are owner-operated and tied to the rhythm of the seasons.",
    areas: [
      "Beltline",
      "Bridgeland",
      "Kensington",
      "Bowness",
      "Mahogany",
      "Seton",
      "Tuscany",
      "Evanston",
      "Airdrie",
      "Cochrane",
      "Okotoks",
      "Chestermere",
      "Signal Hill",
    ],
    localRules:
      "Trades in Canada are a provincial responsibility, and Calgary is in Alberta. The province runs its own trade certification system for skilled trades, and contractors typically also need a municipal business license from the city or town where they operate. Requirements depend on the trade and the kind of work, so it is safest to refer to certification and licensing in general terms. If a detail matters to your pitch, ask the contractor about it instead of assuming.",
    bestTrades: [
      {
        trade: "roofing",
        why: "Hailstorms regularly damage shingles across Calgary communities, producing surges of insurance-driven roof replacements. Established local roofers need to stand out from crews that arrive after a storm.",
      },
      {
        trade: "hvac",
        why: "Long, cold winters make furnace reliability critical, and more homeowners are adding air conditioning for hot summer spells. Service and replacement work is steady for local firms.",
      },
      {
        trade: "fencing",
        why: "New communities such as Mahogany, Seton and Evanston need fences and decks on every lot, and strong winds damage older ones, keeping fencing contractors busy each summer.",
      },
      {
        trade: "windows-and-doors",
        why: "Hail, cold and big temperature swings push Calgary homeowners to upgrade windows and doors for comfort and durability, and installers compete heavily for those local searches.",
      },
    ],
    faqs: [
      {
        q: "Which Calgary communities should I search first?",
        a: "Start with established suburban communities like Tuscany, Signal Hill and Bowness, then newer ones such as Mahogany, Seton and Evanston where exterior trades are busy. Search Airdrie, Cochrane, Okotoks and Chestermere as separate towns. Calgary is organized by named communities, so searching them individually surfaces contractors that a citywide search buries.",
      },
      {
        q: "How does the weather affect when to pitch Calgary contractors?",
        a: "Exterior trades have a short building season, so owners plan marketing in late winter and are stretched thin in summer, especially after hail. Furnace companies are busiest when the cold arrives. Reaching out just ahead of a trade's peak, with an offer tied to that season, tends to get a better hearing.",
      },
      {
        q: "Does CASL apply to emails sent to Calgary businesses?",
        a: "Yes. CASL applies across Canada, including Alberta. In general terms, a commercial email needs express or implied consent, must identify the sender and must include an unsubscribe. Whether implied consent covers a particular contractor depends on the circumstances. Treat this as background, and make sure your own outreach process meets the requirements.",
      },
      {
        q: "What time zone is Calgary in?",
        a: "Calgary is on Mountain time, two hours behind Toronto and one hour ahead of Vancouver. Schedule emails by the recipient's time zone so they arrive early in the Calgary morning. Contractors are usually reachable by phone later in the afternoon, once crews are wrapping up, or on days when the weather stops outdoor work.",
      },
    ],
  },
  {
    country: "canada",
    slug: "montreal",
    name: "Montreal",
    region: "Quebec",
    titleTag: "Find Contractors in Montreal: Leads for Agencies",
    metaDescription:
      "Find Montreal contractors by trade and borough, from Verdun to Laval. See website status, owner names and email quality. First 10 leads free.",
    h1: "Find contractors in Montreal, borough by borough",
    answer:
      "An agency finds Montreal contractors by searching one trade in one borough or suburb, such as roofers in Rosemont or plumbers in Laval. Contractor Leads pulls the businesses from live Google data, labels each No website or Website found, and shows rating and review count. Plan to write your outreach in French, the main business language here.",
    market:
      "Montreal's signature housing is the plex: duplexes and triplexes with flat roofs, brick fronts, balconies and exterior staircases, found throughout the Plateau, Rosemont, Verdun and Villeray. These buildings create ongoing work in flat roof membranes, masonry repointing, balcony and staircase repair and apartment renovations for owner-occupants and landlords. Winters are long and snowy, and freeze-thaw cycles damage brick, foundations and pavement, while heating systems work hard for months. Older buildings bring plumbing and electrical upgrades. On the West Island and in Laval, Longueuil and Brossard, the housing shifts to detached bungalows and newer suburban homes, with more demand for windows, landscaping, paving and pools. Many contracting businesses are small, French-speaking and family run, serving a few boroughs and relying on reputation among neighbors and building owners.",
    areas: [
      "Plateau-Mont-Royal",
      "Rosemont",
      "Verdun",
      "Lachine",
      "LaSalle",
      "Saint-Laurent",
      "Westmount",
      "Outremont",
      "Laval",
      "Longueuil",
      "Brossard",
      "Pointe-Claire",
      "Dollard-des-Ormeaux",
      "Terrebonne",
    ],
    localRules:
      "Quebec regulates construction trades through its own provincial system. The Régie du bâtiment du Québec, known as the RBQ, is the body that licenses building contractors in the province, and contractors often display an RBQ license number in their advertising. French is the main business language in Montreal, so expect business names, listings and websites to be in French. Since requirements vary by trade and type of project, keep any reference to licensing general and avoid stating specifics you have not checked.",
    bestTrades: [
      {
        trade: "roofing",
        why: "Flat roofs on Montreal duplexes and triplexes need membrane replacement and regular upkeep after heavy snow and ice. Roofers who specialize in them are busy and often hard to find online.",
      },
      {
        trade: "concrete",
        why: "Freeze-thaw cycles crack foundations, balconies and exterior stairs, so concrete and masonry repair is routine on older plexes. Specialist crews rarely have more than a basic listing.",
      },
      {
        trade: "plumbing",
        why: "Aging pipes and drains in older apartment buildings, plus frozen pipe calls in deep winter, give Montreal plumbers constant work from landlords and owner-occupants alike.",
      },
      {
        trade: "windows-and-doors",
        why: "Harsh winters make efficient windows and doors a priority in drafty older buildings and suburban bungalows, and installers compete for searches in both French and English.",
      },
    ],
    faqs: [
      {
        q: "Should I write to Montreal contractors in French or English?",
        a: "Lead with French. It is the main business language in Montreal, and most contractors operate in it day to day. On the West Island and in areas like Westmount, many owners are comfortable in English too, but a French message, or a bilingual one with French first, shows respect and is more likely to be read.",
      },
      {
        q: "Which Montreal boroughs and suburbs should I search first?",
        a: "Begin with Rosemont, Verdun and Plateau-Mont-Royal, where plex repair and renovation trades are concentrated. Then search Laval and Longueuil, which are separate cities with large contractor bases, followed by West Island towns such as Pointe-Claire and Dollard-des-Ormeaux. Searching each one separately gives you fuller coverage than searching Montreal as a whole.",
      },
      {
        q: "What email rules apply to contacting Montreal businesses?",
        a: "CASL, the federal anti-spam law, applies to commercial email in Quebec. In general it requires express or implied consent, sender identification and an unsubscribe mechanism. Implied consent depends on the circumstances, so do not assume it covers every published address. This is general information only, and you should confirm the requirements for your own campaign.",
      },
      {
        q: "What time zone and season should I plan around?",
        a: "Montreal is on Eastern time, the same as Toronto. Exterior trades work intensely from spring through fall, and many building owners schedule moves and repairs around early summer. Contact roofers and masons in late winter while they are planning the season, and reach plumbers and heating firms outside the coldest weeks.",
      },
    ],
  },
  {
    country: "canada",
    slug: "ottawa",
    name: "Ottawa",
    region: "Ontario",
    titleTag: "Find Contractors in Ottawa: Leads for Agencies",
    metaDescription:
      "Search Ottawa contractors by trade and area, from Kanata to Orleans. Spot firms with no website and see owner details. First 10 leads free.",
    h1: "Find contractors in Ottawa and the National Capital Region",
    answer:
      "Agencies find Ottawa contractors by searching one trade in one area, such as HVAC companies in Kanata or landscapers in Barrhaven. Contractor Leads uses live Google data to list the businesses there and labels each No website or Website found, with owner details where they can be matched. Search Gatineau separately, since it is across the river in Quebec.",
    market:
      "Ottawa combines older central neighborhoods such as the Glebe and Westboro, with brick homes and mature trees, and large suburban areas in Kanata, Barrhaven, Orleans and Stittsville made up of newer detached houses and townhomes. Central homes generate renovation, masonry, rewiring and window replacement work. The suburbs need decks, fences, landscaping, finished basements and furnace and air conditioner replacement as houses age. Winters are demanding: deep cold, heavy snow and ice dams wear on roofs, eavestroughs and foundations, and many contractors run snow clearing alongside their main trade. A stable base of government and technology employment gives homeowners steady budgets for upkeep. Rural villages on the edges, like Manotick, add wells, septic systems and larger properties to the mix of work.",
    areas: [
      "Kanata",
      "Nepean",
      "Orleans",
      "Barrhaven",
      "Stittsville",
      "Gloucester",
      "Westboro",
      "The Glebe",
      "Manotick",
      "Gatineau",
      "Rockland",
      "Kemptville",
    ],
    localRules:
      "Ottawa contractors work under Ontario's system. Skilled Trades Ontario handles trade certification in the province, the Electrical Safety Authority licenses electrical contractors, and TSSA oversees fuels, which covers gas furnace and appliance work. The region also spans a provincial border. Gatineau and other communities on the north side of the Ottawa River are in Quebec, where building contractors are licensed by the Régie du bâtiment du Québec. Keep references to any of these general, as requirements vary by trade.",
    bestTrades: [
      {
        trade: "hvac",
        why: "Ottawa winters are severe, so furnace failures are urgent and replacements are planned carefully. HVAC firms in Kanata, Nepean and Orleans compete for homeowners who research online first.",
      },
      {
        trade: "roofing",
        why: "Heavy snow loads and ice dams shorten roof life and damage eavestroughs across Ottawa. Roofers face a compressed working season and value leads booked before spring.",
      },
      {
        trade: "home-improvement",
        why: "Suburban homes in Barrhaven, Orleans and Stittsville are reaching the age for finished basements, new kitchens and updated bathrooms, and small renovation firms there often lack websites.",
      },
      {
        trade: "landscaping",
        why: "Family homes on suburban lots want decks, patios and gardens for a short summer, and most Ottawa landscapers add snow clearing contracts, giving them two services to market.",
      },
    ],
    faqs: [
      {
        q: "Which Ottawa areas should an agency search first?",
        a: "Start with the big suburban areas: Kanata, Barrhaven, Orleans and Nepean. They have many owner-run contractors serving family homes. Then search Westboro and the Glebe for renovation specialists, and Stittsville and Manotick on the edges. Treat each as its own search and work through one trade at a time for a complete list.",
      },
      {
        q: "Should I include Gatineau in an Ottawa campaign?",
        a: "You can, but handle it separately. Gatineau is in Quebec, where French is the main business language and contractor licensing runs through the RBQ instead of Ontario bodies. Write to Gatineau businesses in French, and do not assume that a contractor based on one side of the river works on the other.",
      },
      {
        q: "Do I need consent to email Ottawa contractors?",
        a: "CASL governs commercial email in Canada. Speaking generally, you need express or implied consent, you must identify yourself as the sender and you must provide an unsubscribe. Implied consent has conditions attached and does not automatically cover every business email address you find. Check how the rules apply to your outreach before you send.",
      },
      {
        q: "Is bilingual outreach worth it in Ottawa?",
        a: "Often, yes. Ottawa has a large French-speaking population, particularly in the east end around Orleans, and many contractors serve customers in both languages. English works for most Ottawa businesses, but adding a short French version is a simple courtesy that can set your message apart, and it is expected for firms in Gatineau.",
      },
    ],
  },

  // ---------------------------------------------------------------- New Zealand
  {
    country: "new-zealand",
    slug: "auckland",
    name: "Auckland",
    region: "Auckland Region",
    titleTag: "Find Contractors in Auckland: Tradie Leads for Agencies",
    metaDescription:
      "Search Auckland tradies by trade and suburb, from Takapuna to Manukau. See website status, owner names and email quality. First 10 leads free.",
    h1: "Find tradies and contractors in Auckland",
    answer:
      "Agencies find Auckland trade businesses by searching one trade in one suburb or district, such as builders in Henderson or electricians in Albany. Contractor Leads searches live Google data for that area and labels each business No website or Website found, with Google rating, review count and AI scores, so you can see which tradies have the weakest online presence.",
    market:
      "Auckland sits across a narrow isthmus between two harbors, with housing that ranges from timber villas and bungalows in suburbs like Mount Eden and Remuera to newer townhouses and subdivisions in the north, west and south. The older timber homes need painting, re-piling, re-roofing and insulation upgrades. A warm, wet, humid climate makes weathertightness a serious issue, and recladding and leak repair on some more modern homes is a specialist field. Intensification is replacing single houses with townhouses in many suburbs, which keeps builders, drainlayers and landscapers busy. Growth areas such as Albany, Papakura and Pukekohe add new builds. Decks, fences and outdoor living are popular everywhere. Traffic and geography mean most tradies stick to one part of the city, such as the North Shore or South Auckland, and build their name there.",
    areas: [
      "North Shore",
      "Takapuna",
      "Albany",
      "Henderson",
      "New Lynn",
      "Manukau",
      "Papakura",
      "Howick",
      "Botany",
      "Pukekohe",
      "Remuera",
      "Mount Eden",
      "Onehunga",
      "Orewa",
    ],
    localRules:
      "New Zealand regulates trades nationally. The Licensed Building Practitioners scheme, or LBP, covers people who carry out or supervise restricted building work on homes. Plumbers, gasfitters and drainlayers are registered through the Plumbers, Gasfitters and Drainlayers Board, and electricians through the Electrical Workers Registration Board. These schemes apply in Auckland as they do across the country. The Companies Office register is public, so you can look up a company and its directors before you make contact. Keep licensing references general.",
    bestTrades: [
      {
        trade: "painting",
        why: "Timber villas and bungalows need frequent repainting in Auckland's humid, rainy climate, and painters who specialize in older weatherboard homes often rely purely on word of mouth.",
      },
      {
        trade: "roofing",
        why: "Heavy rain exposes aging iron and tile roofs across the isthmus, and re-roofing is common on older homes. Many Auckland roofers have a listing and reviews but no website.",
      },
      {
        trade: "remodeling",
        why: "Villa renovations, recladding projects and townhouse developments keep Auckland builders booked. Those with strong finished work could win better projects by showing it properly online.",
      },
      {
        trade: "fencing",
        why: "Subdivision and townhouse infill create new boundaries that need fencing, decks and retaining walls, especially in fast-changing suburbs in West and South Auckland.",
      },
    ],
    faqs: [
      {
        q: "Which parts of Auckland should I search first?",
        a: "Pick a side of the city. On the North Shore, try Takapuna, Albany and Orewa. In the west, Henderson and New Lynn. In the south and east, Manukau, Papakura, Howick and Botany. Tradies usually stay within their own area because of harbor crossings and traffic, so suburb searches reflect who actually works where.",
      },
      {
        q: "What do New Zealanders call trade businesses?",
        a: "Tradie is the common word, as in Australia. Electricians are sparkies, carpenters and builders are often chippies, and drainlayer is a recognized trade of its own. Air conditioning is usually described as heat pumps. Use these terms in your outreach and keep the tone informal. New Zealand business owners generally prefer a straightforward, low-key message.",
      },
      {
        q: "What law covers marketing emails to Auckland businesses?",
        a: "The Unsolicited Electronic Messages Act 2007. In general terms, commercial emails need consent, which can be express, inferred or deemed, must include accurate sender information and must have a working unsubscribe. Whether deemed or inferred consent applies depends on the circumstances, so check the conditions against your own campaign before you start sending.",
      },
      {
        q: "What time zone is Auckland in for outreach?",
        a: "Auckland uses New Zealand time, which is ahead of eastern Australia, and observes daylight saving over summer. Much of the building industry also shuts down for a few weeks around Christmas and New Year. Avoid pitching during that break, and time emails to arrive early on a weekday morning local time.",
      },
    ],
  },
  {
    country: "new-zealand",
    slug: "wellington",
    name: "Wellington",
    region: "Wellington Region",
    titleTag: "Find Contractors in Wellington NZ: Tradie Leads",
    metaDescription:
      "Find Wellington tradies by trade and suburb, from Karori to Lower Hutt. Spot businesses with no website and see owner details. First 10 leads free.",
    h1: "Find tradies and contractors in Wellington",
    answer:
      "To find trade businesses in Wellington, an agency searches one trade in one suburb or neighboring city, such as roofers in Karori or plumbers in Lower Hutt. Contractor Leads returns the matching businesses from live Google data, each labeled No website or Website found, with the owner or decision-maker where they can be matched and a labeled email.",
    market:
      "Wellington is a compact, hilly harbor city where many homes are older timber houses perched on steep sections. Access is difficult, so jobs often involve scaffolding, retaining walls, long sets of steps and careful planning. Strong wind and driving rain are part of daily life, which puts roofs, cladding, windows and paint under constant stress. The region is seismically active, so earthquake strengthening, foundation work and chimney removal are familiar projects for local builders. Many houses are cold and damp by modern standards, which supports insulation, heat pump and double glazing work. The Hutt Valley, Porirua and the Kapiti Coast have flatter land and more postwar and newer housing with their own tradies. A large public sector workforce gives the city a steady base of homeowners who invest in upgrading older properties.",
    areas: [
      "Lower Hutt",
      "Upper Hutt",
      "Porirua",
      "Johnsonville",
      "Karori",
      "Miramar",
      "Kilbirnie",
      "Newtown",
      "Island Bay",
      "Petone",
      "Tawa",
      "Paraparaumu",
      "Wainuiomata",
    ],
    localRules:
      "Trade regulation in New Zealand is national, so Wellington follows the same schemes as the rest of the country. Restricted building work on homes must be carried out or supervised by a Licensed Building Practitioner. The Plumbers, Gasfitters and Drainlayers Board registers those trades, and the Electrical Workers Registration Board does the same for electricians. You can search the public Companies Office register to see who directs a company. Describe these schemes generally in outreach, since the detail depends on the work.",
    bestTrades: [
      {
        trade: "roofing",
        why: "Wellington's wind and horizontal rain test every roof, and older iron roofs on hillside homes need frequent repair. Roofers used to steep, exposed sites are always in demand.",
      },
      {
        trade: "windows-and-doors",
        why: "Cold, drafty timber houses make double glazing and retrofit windows a popular upgrade, and installers who explain the comfort benefits clearly can win careful, research-driven buyers.",
      },
      {
        trade: "hvac",
        why: "Heat pumps are the standard fix for chilly, damp Wellington homes, so installers and servicing firms have steady work and compete mainly through local search and reviews.",
      },
      {
        trade: "general-contractors",
        why: "Earthquake strengthening, re-piling and renovations on steep sections call for experienced local builders, many of whom are well regarded but have no website showing their projects.",
      },
    ],
    faqs: [
      {
        q: "Which Wellington areas should I search first?",
        a: "Start with Lower Hutt, Upper Hutt and Porirua, which are separate cities with many trade businesses. Then search city suburbs such as Karori, Johnsonville, Miramar and Newtown. Add Paraparaumu for the Kapiti Coast. The central city itself is small, so most of the tradies you want are based in these surrounding suburbs and cities.",
      },
      {
        q: "What should I mention when pitching Wellington tradies?",
        a: "Refer to the work that is specific to the city: hillside access, wind and weather damage, earthquake strengthening, insulation and heat pumps. A tradie who handles difficult sites has a real selling point that a website could show. Use local wording such as tradie, sparky and builder, and keep your message brief and unpretentious.",
      },
      {
        q: "Can I email Wellington businesses without prior contact?",
        a: "Commercial email in New Zealand is governed by the Unsolicited Electronic Messages Act 2007. Broadly, you need consent, which may be express, inferred or deemed, along with clear sender information and a functioning unsubscribe. Deemed consent comes with conditions, so read them carefully. This is a general outline, not advice on your specific outreach.",
      },
      {
        q: "When is a good time to reach Wellington tradies?",
        a: "Wellington is on New Zealand time with daylight saving in summer. Bad weather days can be useful for outreach, because outdoor work stops and owners catch up on admin. Avoid the Christmas and New Year shutdown, when many trade businesses close for a few weeks, and schedule emails for early weekday mornings.",
      },
    ],
  },
  {
    country: "new-zealand",
    slug: "christchurch",
    name: "Christchurch",
    region: "Canterbury",
    titleTag: "Find Contractors in Christchurch NZ: Tradie Leads",
    metaDescription:
      "Search Christchurch tradies by trade and suburb, from Riccarton to Rolleston. See website status, owner names and email quality. First 10 leads free.",
    h1: "Find tradies and contractors in Christchurch",
    answer:
      "Agencies find Christchurch trade businesses by searching one trade in one suburb or nearby town, such as builders in Halswell or landscapers in Rolleston. Contractor Leads runs the search on live Google data, labels each business No website or Website found, and adds Google rating, review count and AI scores for website, SEO, ads and marketing.",
    market:
      "Christchurch is a flat, spread-out city on the Canterbury Plains, and much of its building stock has been repaired or rebuilt since the earthquakes of the early 2010s. That rebuild grew a large, experienced trade workforce and left the city with a mix of newer homes, repaired older houses and a modern central city. New subdivisions continue in Halswell and in the satellite towns of Rolleston, Lincoln, Rangiora and Kaiapoi, bringing demand for landscaping, fencing, concrete and finishing trades. Winters are cold and frosty, so heating, insulation and double glazing are priorities, while dry summers with warm northwest winds suit outdoor projects. Older character suburbs like Fendalton and the hillside homes around Sumner add renovation and foundation work. Many trade firms that formed during the rebuild now compete for ordinary residential jobs.",
    areas: [
      "Riccarton",
      "Papanui",
      "Hornby",
      "Sumner",
      "Addington",
      "Halswell",
      "Burnside",
      "Fendalton",
      "New Brighton",
      "Rolleston",
      "Rangiora",
      "Kaiapoi",
      "Lincoln",
    ],
    localRules:
      "Christchurch follows New Zealand's national rules for trades. Under the Licensed Building Practitioners scheme, restricted building work on houses has to be done or supervised by a licensed practitioner. Plumbing, gasfitting and drainlaying fall under the Plumbers, Gasfitters and Drainlayers Board, and electrical workers are registered with the Electrical Workers Registration Board. Company details, including directors, can be checked on the public Companies Office register. As the specifics depend on the job, refer to these schemes in general terms only.",
    bestTrades: [
      {
        trade: "landscaping",
        why: "New sections in Rolleston, Lincoln and Halswell start as bare ground, so landscapers have a stream of lawns, planting and paving to install, usually sold through referrals.",
      },
      {
        trade: "hvac",
        why: "Frosty Canterbury winters make heat pumps and efficient heating a must in Christchurch homes, and installers compete for homeowners who compare options online before calling.",
      },
      {
        trade: "concrete",
        why: "Flat sections and ongoing subdivision mean steady driveway, patio and foundation work. Concrete contractors who grew during the rebuild now need residential leads of their own.",
      },
      {
        trade: "general-contractors",
        why: "Builders who gained experience during the rebuild now compete for renovations and new homes. Many are skilled and well reviewed but have never had to market themselves.",
      },
    ],
    faqs: [
      {
        q: "Which Christchurch areas should an agency search first?",
        a: "Start with Riccarton, Papanui and Hornby, which are busy commercial hubs where many trade businesses are based. Then search Halswell and the satellite towns of Rolleston, Rangiora, Kaiapoi and Lincoln, where new housing is concentrated. Because these towns sit outside the city, run each one as a separate search to pick up their local tradies.",
      },
      {
        q: "Why are Christchurch tradies a good fit for agency services?",
        a: "During the rebuild, many firms had more work than they could handle and did not need marketing. With that work largely complete, they compete for everyday residential jobs. A capable business with good reviews and a No website label is a natural conversation for an agency that builds sites or runs local search campaigns.",
      },
      {
        q: "What are the email rules for Christchurch outreach?",
        a: "New Zealand's Unsolicited Electronic Messages Act 2007 applies. In general, a commercial email requires consent, whether express, inferred or deemed, accurate information about the sender and a working unsubscribe facility. The conditions for inferred and deemed consent are specific, so review them before relying on either. Treat this summary as general information only.",
      },
      {
        q: "What time zone and timing suit Christchurch outreach?",
        a: "Christchurch shares New Zealand time with Auckland and Wellington and observes daylight saving in summer. Tradies start early, so emails that arrive at the start of the day are seen first. Late afternoon suits calls. Like the rest of the country, many firms close over Christmas and into January, so plan campaigns around that break.",
      },
    ],
  },
];
