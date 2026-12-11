import type { BlogPost } from "@/lib/blog-content";

const AUTHOR = {
  name: "Vaishali Kapoor",
  role: "Founder, Contractor Leads",
  bio: "Vaishali leads product and growth at Contractor Leads, helping marketing agencies prospect, score, and close high-ticket home-service contractors.",
  image: "/marketing/founder-portrait.jpg",
};

const PUBLISHED = "2026-11-29";

/** Search Console shows impressions for these queries, but we have no measured volume or trend. */
const NOT_MEASURED = "not measured (Search Console impressions only, no volume data)";

const CAN_SPAM_GUIDE = {
  label: "FTC: CAN-SPAM Act, a compliance guide for business",
  url: "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business",
};

/**
 * Daily wave: contractor lead generation services compared, finding web design clients,
 * and cold email templates for businesses without a website.
 * Body text may use [label](/path) for inline links; first mentions of key topics
 * are also auto-linked by LinkedText.
 */
export const DAILY_POSTS: BlogPost[] = [
  // 1. Contractor lead generation services
  {
    slug: "contractor-lead-generation-services",
    type: "cluster",
    title: "Contractor Lead Generation Services: 6 Types Compared",
    titleTag: "Contractor Lead Generation Services: 6 Types Compared",
    metaDescription:
      "Contractor lead generation services compared: shared leads, exclusive pay-per-lead, PPC and LSA management, SEO, appointment setting and prospecting tools.",
    primaryKeyword: "contractor lead generation services",
    secondaryKeywords: [
      "contractor lead generation",
      "best lead service for contractors",
      "construction lead services",
      "lead generation for contractors",
      "contractor lead services",
    ],
    searchVolume: NOT_MEASURED,
    growth: NOT_MEASURED,
    cluster: "agency-growth",
    publishedDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingMinutes: 9,
    author: AUTHOR,
    relatedIndustries: ["roofing", "hvac", "plumbing", "general-contractors", "remodeling"],
    sources: [
      { label: "Google: How leads work (Local Services Help)", url: "https://support.google.com/localservices/answer/7195435" },
      { label: "Google: Getting started with Local Services Ads (US)", url: "https://support.google.com/localservices/answer/6224841" },
      CAN_SPAM_GUIDE,
    ],
    directAnswer:
      "Contractor lead generation services fall into six types: shared lead marketplaces, exclusive pay-per-lead vendors, PPC and Local Services Ads management, SEO agencies, appointment setting, and prospecting data tools for agencies. Shared leads are fastest but most competitive, ads and SEO build demand you own, and data tools suit agencies selling to contractors.",
    summary:
      "The six main types of contractor lead generation services, how each one charges, honest pros and cons, how to choose, and what to use if you are an agency selling to contractors.",
    faqs: [
      {
        q: "What is the best lead service for contractors?",
        a: "There is no single best service. Shared marketplaces suit contractors who need jobs quickly and can call back within minutes. Exclusive pay-per-lead suits those who want fewer, cleaner leads. Ads management and SEO suit contractors who want to own their demand over time. Many contractors combine two types.",
      },
      {
        q: "How do contractor lead generation services charge?",
        a: "Marketplaces and pay-per-lead vendors charge per lead or by subscription. Ads managers charge a management fee on top of the ad spend you pay to Google. SEO agencies usually charge a monthly retainer. Appointment setters charge per appointment or a monthly fee. Data tools charge a subscription or per record.",
      },
      {
        q: "Are shared contractor leads worth it?",
        a: "They can be if you respond fast, qualify on the phone and track cost per booked job rather than cost per lead. Because the same homeowner is sent to several contractors, slow follow-up usually means a lost job.",
      },
      {
        q: "What is the difference between exclusive and shared leads?",
        a: "An exclusive lead is sold to one contractor only. A shared lead is sold to several competing contractors at the same time. Exclusive leads usually cost more per lead but face less competition.",
      },
      {
        q: "Does Contractor Leads sell homeowner leads?",
        a: "No. Contractor Leads is a prospecting tool for marketing agencies, web designers and B2B sellers who sell services to contractors. It finds contractor businesses, owner contacts and marketing gaps; it does not sell homeowner job requests.",
      },
    ],
    sections: [
      {
        heading: "What are contractor lead generation services?",
        level: 2,
        body: "A contractor lead generation service is any company or tool that helps a contractor get more people asking for a quote, or helps a seller find contractors to pitch. The phrase covers very different businesses. Some sell homeowner job requests directly. Some run ads or SEO so the contractor's own phone rings. Some book appointments. And some, like Contractor Leads, sell prospecting data to the agencies that market contractors.\n\nThat difference in intent matters. A roofer searching \"contractor lead generation\" usually wants jobs. An agency owner searching the same phrase often wants contractors as clients. This guide covers both, starting with the services contractors buy.",
      },
      {
        heading: "What are the 6 types of contractor lead services?",
        level: 2,
        body: "Here is how the main types compare at a glance. Pricing models are described in general terms because rates vary by trade, market and vendor and change often.",
        table: {
          headers: ["Type", "What you get", "How it usually charges", "Best for"],
          rows: [
            ["Shared lead marketplace", "Homeowner requests sent to several contractors", "Per lead, sometimes plus a membership", "Contractors who need volume fast"],
            ["Exclusive pay-per-lead", "Requests sold to one contractor only", "Per lead, usually higher than shared", "Contractors who want less competition"],
            ["PPC and LSA management", "Google Ads and Local Services Ads run for you", "Management fee plus ad spend paid to Google", "Contractors with budget who want control"],
            ["SEO agency", "Website and Google Business Profile ranking work", "Monthly retainer", "Contractors planning for the long term"],
            ["Appointment setting", "Calls or messages that book estimates", "Per appointment or monthly fee", "Owners who hate prospecting"],
            ["Prospecting data tools", "Lists of businesses with contacts and scores", "Subscription or per record", "Agencies and B2B sellers targeting contractors"],
          ],
        },
      },
      {
        heading: "1. Shared lead marketplaces",
        level: 3,
        body: "Marketplaces collect requests from homeowners and sell each one to several contractors in the area. The appeal is speed: you can start getting requests within days. The catch is competition. The homeowner may hear from three or four companies, so the first to call and the easiest to book usually wins. Some marketplaces also charge a membership on top of per-lead fees, and policies for crediting bad leads vary. Our guide to [how much contractor leads cost](/blog/how-much-do-contractor-leads-cost) explains how to judge these prices.",
      },
      {
        heading: "2. Exclusive pay-per-lead vendors",
        level: 3,
        body: "Exclusive vendors run their own ads or websites and sell each request to one contractor. You pay more per lead, but you are not racing competitors to the phone. Ask how leads are generated, what counts as a billable lead, and how disputes work before you sign. Read [pay-per-lead for contractors](/blog/pay-per-lead-for-contractors) for the questions to ask.",
      },
      {
        heading: "3. PPC and Local Services Ads management",
        level: 3,
        body: "Here the contractor owns the ad accounts and an agency or freelancer manages them. Google Ads charges per click. Google Local Services Ads charge per lead and require the business to pass Google's screening before ads run, according to Google's Local Services help pages. The contractor pays the ad spend to Google and a separate fee to the manager. You keep the account, the data and the reviews if you switch managers. See our [LSA ads cost and setup guide](/blog/lsa-ads-cost-setup) for how LSAs work.",
      },
      {
        heading: "4. SEO agencies",
        level: 3,
        body: "SEO agencies improve the contractor's website and Google Business Profile so they show up for searches like \"roof repair near me\". Results take months rather than days, but the leads are exclusive and there is no per-lead charge. Quality varies widely, so ask for the specific work planned each month and how rankings and calls will be reported.",
      },
      {
        heading: "5. Appointment setting services",
        level: 3,
        body: "Appointment setters call, text or email prospects and book estimates or sales calls on the contractor's calendar. They suit commercial contractors and owners who would rather not prospect. Make sure you know which list they call, what scripts they use, and that any texting or calling follows the rules for your state.",
      },
      {
        heading: "6. DIY prospecting and data tools",
        level: 3,
        body: "Data tools do not deliver homeowner jobs. They give you lists of businesses with contact details so you can do outreach yourself. Commercial subcontractors use them to find general contractors, and marketing agencies use them to find contractors who need websites, SEO or ads. Contractor Leads is in this group, built for agencies selling to home-service contractors. Any cold email you send from these lists should follow the FTC's CAN-SPAM rules.",
      },
      {
        heading: "What are the pros and cons of each type?",
        level: 2,
        body: "No type is free of trade-offs. This table summarizes the main ones.",
        table: {
          headers: ["Type", "Pros", "Cons"],
          rows: [
            ["Shared marketplace", "Fast start, no marketing skills needed", "Competition on every lead, you do not own the channel"],
            ["Exclusive pay-per-lead", "Less competition, simple to budget", "Higher cost per lead, depends on vendor quality"],
            ["PPC and LSA management", "You own the account, quick to scale", "Needs ad budget, poor management wastes spend"],
            ["SEO agency", "Exclusive leads you own, compounds over time", "Slow, harder to measure early on"],
            ["Appointment setting", "Shows up on your calendar, saves owner time", "Quality depends on the list and the caller"],
            ["Prospecting data tools", "Cheap per contact, full control of targeting", "You do the outreach and follow-up yourself"],
          ],
        },
      },
      {
        heading: "How do you choose a contractor lead generation service?",
        level: 2,
        body: "Start from your situation rather than from vendor claims. A new company with an empty schedule needs different help than an established one trying to cut its cost per job.",
        bullets: [
          "Track cost per booked job, not cost per lead; a cheap lead that never books is expensive",
          "Ask exactly how leads are generated and whether they are shared or exclusive",
          "Check the dispute or credit policy for wrong numbers and out-of-area requests",
          "Prefer month-to-month terms until a service has proven itself",
          "Make sure you own any ad accounts, website and Google Business Profile",
          "Measure speed to lead: how fast your team calls back decides most shared leads",
          "Compare vendors on our list of the [best contractor lead generation companies](/blog/best-contractor-lead-generation-companies)",
        ],
      },
      {
        heading: "Should contractors combine services?",
        level: 2,
        body: "Often, yes. A common pattern is to use a marketplace or pay-per-lead vendor for short-term volume while an SEO or ads program builds demand the contractor owns. As owned channels start producing, the contractor can reduce spending on bought leads. Whatever the mix, keep one simple sheet or CRM that records the source of every booked job so you can see which service is actually paying for itself.",
      },
      {
        heading: "If you are an agency selling to contractors",
        level: 2,
        body: "If you run ads, SEO or websites for contractors, your problem is the reverse: you need contractors to pitch. That is what Contractor Leads does. Search any of 18 home-service trades, or the marketing agencies and e-commerce brands presets, by city, state or radius from live Google data. Each lead shows whether a website was found, the owner or decision-maker where it can be matched, emails labelled safe, catch-all, role-based or invalid, AI scores from 0 to 100 for website, SEO, ads and marketing, and whether the business runs Meta ads.\n\nExport to CSV or Excel, send leads to GoHighLevel, HubSpot or Zapier, or start outreach inside the app. Build a list on the [contractor list builder](/contractor-list) and see plans on the [pricing](/pricing) page.",
        callout: {
          title: "Plans in brief",
          text: "Starter $19.99/month for 750 credits, Growth $49/month for 2,500 credits, Agency $99/month for 6,000 credits. 1 credit = 1 lead. Your first 10 leads are free, no credit card required.",
        },
      },
    ],
  },

  // 2. How to find web design clients
  {
    slug: "how-to-find-web-design-clients",
    type: "cluster",
    title: "How to Find Web Design Clients: 9 Ways That Work for Local Businesses",
    titleTag: "How to Find Web Design Clients: 9 Ways That Work",
    metaDescription:
      "How to find web design clients among local businesses: nine practical ways, from businesses without websites to cold email with a mockup and referrals.",
    primaryKeyword: "how to find web design clients",
    secondaryKeywords: [
      "find web design clients",
      "how to get web design clients",
      "web design clients for local businesses",
      "where to find web design clients",
      "web design prospecting",
    ],
    searchVolume: NOT_MEASURED,
    growth: NOT_MEASURED,
    cluster: "agency-growth",
    publishedDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingMinutes: 9,
    author: AUTHOR,
    relatedIndustries: ["roofing", "landscaping", "painting", "cleaning-services", "pest-control"],
    sources: [
      { label: "Google Business Profile Help: Tips to improve your local ranking", url: "https://support.google.com/business/answer/7091" },
      CAN_SPAM_GUIDE,
    ],
    directAnswer:
      "To find web design clients, target local businesses with a clear gap: no website or an outdated one. Search Google Maps by trade and city, ask tradespeople and print shops for referrals, network locally, and send short cold emails or calls with a mockup. A portfolio of local work makes every channel convert better.",
    summary:
      "Nine practical ways web designers find local business clients, which ones work fastest, and a step-by-step walkthrough for building a prospect list.",
    faqs: [
      {
        q: "Where can I find web design clients?",
        a: "Local service businesses are a strong starting point: contractors, cleaners, landscapers and similar trades often have no website or a weak one. Find them on Google Maps, through referrals from other trades, at local business events and through partners such as print and sign shops.",
      },
      {
        q: "How do I get my first web design client?",
        a: "Pick one trade in one city, find businesses with no website or an outdated one, and send a short personal email or make a call with a simple mockup of their homepage. Offer a clear, fixed-price package and ask a local contact for an introduction if you can.",
      },
      {
        q: "Is cold emailing web design clients legal?",
        a: "In the US, commercial email to businesses is allowed under CAN-SPAM if you use accurate sender details and subject lines, include a valid physical postal address, offer a clear way to opt out and honor opt-outs promptly. Other countries have stricter rules.",
      },
      {
        q: "Should I build a free mockup before pitching?",
        a: "A quick homepage mockup or screenshot often earns more replies than a text-only pitch because the owner can picture the result. Keep it light, such as one hero section with their name and reviews, so you do not spend hours on prospects who never reply.",
      },
      {
        q: "How do I find businesses without websites?",
        a: "Search Google Maps for a trade and city and check each listing for a website link, or use Contractor Leads, which labels every result No website or Website found and scores existing sites so weak ones stand out.",
      },
    ],
    sections: [
      {
        heading: "Why are local businesses good web design clients?",
        level: 2,
        body: "Local service businesses need a website to win trust, but many owners are busy on job sites and never get around to building a good one. They usually want a straightforward site that shows their services, service area, reviews and a way to call or request a quote. That is a clear, repeatable project you can price as a package. Once you have done a few sites in one trade, you can reuse the structure and speak the owner's language.\n\nThe nine methods below are grouped from most targeted to slowest burning. Most designers get the best results by combining two or three of them.",
      },
      {
        heading: "What are the best ways to find web design clients?",
        level: 2,
        body: "Each method suits a different budget, personality and timeline.",
        table: {
          headers: ["Method", "Speed to first client", "Cost", "Best for"],
          rows: [
            ["Businesses without websites", "Fast", "Low", "Clear, easy-to-explain pitch"],
            ["Outdated websites", "Fast", "Low", "Redesign and higher-value projects"],
            ["Google Maps prospecting", "Fast", "Low", "Building a list in any city"],
            ["Referrals from trades", "Medium", "Free", "Warm introductions"],
            ["Local networking", "Medium", "Low", "Designers who like meeting people"],
            ["Print and sign shop partnerships", "Medium", "Free", "Steady referral flow"],
            ["Cold email with a mockup", "Fast", "Low", "Scaling outreach"],
            ["Cold calling", "Fast", "Low", "Confident phone talkers"],
            ["Content and portfolio", "Slow", "Time", "Long-term inbound leads"],
          ],
        },
      },
      {
        heading: "1. Target businesses without websites",
        level: 3,
        body: "A business with no website has the most obvious need. Your pitch is simple: customers search online, and right now they find a listing with no site to click. Look for businesses with good reviews and an active Google listing but no website link, because they already have customers and care about reputation. Our guide on [how to find businesses without websites](/blog/how-to-find-businesses-without-websites) covers the manual and tool-based methods.",
      },
      {
        heading: "2. Look for outdated or weak websites",
        level: 3,
        body: "Plenty of businesses have a site that is slow, not mobile friendly, missing a clear phone number or years out of date. These owners already understand the value of a website, so a redesign can be an easier conversation and a bigger project. In Contractor Leads, a low website score is a quick way to spot them before you open each site yourself.",
      },
      {
        heading: "3. Prospect on Google Maps",
        level: 3,
        body: "Google Maps is the most complete free directory of local businesses. Search a trade plus a city, note the rating, review count and website for each result, and work through one category at a time. It is slow by hand but costs nothing. Google says local results are based mainly on relevance, distance and prominence, which is a useful talking point when you explain why a better site and profile help.",
      },
      {
        heading: "4. Ask tradespeople for referrals",
        level: 3,
        body: "Contractors know other contractors. A plumber you built a site for knows electricians, roofers and remodelers. After a project goes well, ask directly: who else do you work with that could use a better website? A small thank-you, such as a gift card or a discount on their next update, makes it easy to say yes.",
      },
      {
        heading: "5. Network locally",
        level: 3,
        body: "Chamber of commerce events, trade association meetings and local business groups put you in a room with owners. Go to listen rather than pitch. Ask about their busiest season and how customers find them. Follow up with one useful observation about their online presence.",
      },
      {
        heading: "6. Partner with print and sign shops",
        level: 3,
        body: "Print shops, sign makers and vehicle wrap companies work with new and growing local businesses every week, often before those businesses have a website. Offer them a referral fee or a simple bundle, such as a site that matches the new truck wrap. Their customers are already spending on their brand, which makes the conversation easier.",
      },
      {
        heading: "7. Send cold email with a mockup",
        level: 3,
        body: "A short email that mentions the business by name, notes one specific gap and links to a quick mockup of their homepage stands out from generic pitches. Keep it under 120 words, ask one easy question, and follow up two or three times. Our guides to [cold email follow-up](/blog/cold-email-follow-up) and [cold email templates for businesses without a website](/blog/cold-email-template-business-without-website) give you wording to start from.",
      },
      {
        heading: "8. Make cold calls",
        level: 3,
        body: "Many trade owners answer the phone because it might be a customer. A short, respectful call that names their business, notes the missing or outdated site, and asks whether a better one is on their list this year can book a meeting faster than email. Call outside their busiest hours, keep the first call under two minutes, and offer to send the mockup by email.",
      },
      {
        heading: "9. Build content and a portfolio",
        level: 3,
        body: "A portfolio of real local sites is the single most persuasive thing you can show. Add a short case page for each project that explains what the business needed and what you built. Over time, posts that answer local owners' questions bring in inbound inquiries. This is the slowest method, but it makes every other method convert better.",
      },
      {
        heading: "How do you build a web design prospect list with Contractor Leads?",
        level: 2,
        body: "If you sell websites to home-service businesses, Contractor Leads turns methods 1 to 3 into a few minutes of work. The [businesses without websites](/businesses-without-websites) page explains the feature in more detail.",
        bullets: [
          "Pick one of 18 home-service trades and a city, state or radius; results come from live Google data",
          "Look for the No website label to find businesses with no site, or look for a low website score to find weak ones",
          "Check the owner or decision-maker where it can be matched, and each email's label: safe, catch-all, role-based or invalid",
          "Use the AI scores (0 to 100) for website, SEO, ads and marketing to decide what to pitch",
          "Export to CSV or Excel, send to GoHighLevel, HubSpot or Zapier, or write outreach inside the app",
          "Start with 10 free leads, no credit card required; paid plans start at $19.99/month for 750 credits",
        ],
      },
      {
        heading: "How do you turn a prospect into a client?",
        level: 2,
        body: "Finding the business is only half the job. Owners buy when the offer is simple and the risk feels low. Lead with a fixed-price package, show a site you built for a similar business, and explain what happens in the first week. Our guide on [how to sell websites to contractors](/blog/how-to-sell-websites-to-contractors) covers pricing, objections and closing.",
        callout: {
          title: "Keep outreach clean",
          text: "Send only to emails labelled safe where you can, use your real name and business address, include an easy opt-out and honor it promptly. These basics follow the FTC's CAN-SPAM guidance and protect your sender reputation.",
        },
      },
    ],
  },

  // 3. Cold email template for a business without a website
  {
    slug: "cold-email-template-business-without-website",
    type: "cluster",
    title: "Cold Email Template for a Business Without a Website (5 Examples)",
    titleTag: "Cold Email Template for a Business Without a Website",
    metaDescription:
      "Five cold email templates for pitching a business without a website, with subject lines, follow-up timing, personalization tips and CAN-SPAM basics.",
    primaryKeyword: "cold email template for business without website",
    secondaryKeywords: [
      "cold email to business without website",
      "web design cold email template",
      "email template for selling websites",
      "how to pitch a website to a small business",
      "no website cold email",
    ],
    searchVolume: NOT_MEASURED,
    growth: NOT_MEASURED,
    cluster: "agency-growth",
    publishedDate: PUBLISHED,
    updatedDate: PUBLISHED,
    readingMinutes: 8,
    author: AUTHOR,
    relatedIndustries: ["roofing", "plumbing", "landscaping", "painting", "cleaning-services"],
    sources: [
      CAN_SPAM_GUIDE,
      { label: "Google Business Profile Help: Tips to improve your local ranking", url: "https://support.google.com/business/answer/7091" },
    ],
    directAnswer:
      "A good cold email to a business without a website is short, names the business, mentions one real detail such as their Google reviews, explains what a simple site would do for them and asks one easy question. Use a plain subject line, follow up two or three times, and include your address and an opt-out.",
    summary:
      "Five short cold email templates for pitching a website to a local business that has none, plus subject lines, follow-up timing, what to personalize and the CAN-SPAM basics.",
    faqs: [
      {
        q: "How do I write a cold email to a business without a website?",
        a: "Keep it under about 120 words. Open with their business name and one real detail, such as their review count, say plainly that you could not find a website, explain one benefit in their terms and end with a single yes-or-no question.",
      },
      {
        q: "What subject line should I use?",
        a: "Short, plain and specific works best, such as the business name plus website, or a question like quick question about your Google listing. Avoid hype, all caps and anything misleading, which CAN-SPAM prohibits.",
      },
      {
        q: "How many follow-ups should I send?",
        a: "Two or three follow-ups after the first email is a reasonable plan, spaced a few days to a week apart, replying in the same thread. Stop as soon as someone replies, bounces or asks you to stop.",
      },
      {
        q: "Should I include a price in the first email?",
        a: "Usually not. A price before the owner sees value invites a quick no. Mention that you offer a simple fixed-price package and share the number once they reply or ask.",
      },
      {
        q: "Do I need an unsubscribe link in a cold email?",
        a: "Under CAN-SPAM, commercial emails must tell recipients how to opt out, and you must honor opt-out requests within 10 business days. A link or a clear line asking them to reply to opt out both work, as long as the opt-out is easy and works.",
      },
    ],
    sections: [
      {
        heading: "What makes a cold email to a business without a website work?",
        level: 2,
        body: "Owners of local businesses get a lot of generic sales email. The messages that get replies read like a note from a real person who actually looked at their business. That means three things: a specific detail only they would recognize, one clear benefit in plain words, and an easy next step.\n\nBefore you write, find the right prospects. On the [businesses without websites](/businesses-without-websites) page you can search a trade and city and look for the No website label on each result, along with the owner's name and an email status where one is found.",
        bullets: [
          "Keep the first email under about 120 words",
          "Use the owner's first name where you have it",
          "Mention one real detail: reviews, rating, years in business or service area",
          "State the gap plainly without insulting them",
          "Ask one yes-or-no question rather than asking for a call",
        ],
      },
      {
        heading: "What should you personalize?",
        level: 2,
        body: "Personalization does not need to be long, it needs to be true. Spend two minutes on each prospect's Google listing before you send.",
        table: {
          headers: ["Detail", "Where to find it", "How to use it"],
          rows: [
            ["Review count and rating", "Google Business Profile", "Compliment it and say a site would show those reviews to more people"],
            ["A recent review", "Google reviews", "Quote a few words a customer wrote about them"],
            ["Services listed", "Profile and photos", "Name the service you would put on the homepage"],
            ["Service area", "Profile or address", "Mention the towns they serve"],
            ["Photos of their work", "Profile photos", "Offer to turn them into a project gallery"],
            ["Owner's name", "Profile, Contractor Leads or the business sign", "Address the email to them personally"],
          ],
        },
      },
      {
        heading: "Which subject lines work for this pitch?",
        level: 2,
        body: "Plain beats clever. The subject line should look like it came from a person, match what the email is about and never mislead. Our list of [cold email subject lines for contractors](/blog/cold-email-subject-lines-for-contractors) has more options.",
        bullets: [
          "{{businessName}} website",
          "Quick question about {{businessName}}",
          "Your {{reviewCount}} Google reviews",
          "Website for {{businessName}}?",
          "Idea for your Google listing",
        ],
      },
      {
        heading: "5 cold email templates for a business without a website",
        level: 2,
        body: "Swap the variables for real details. In Contractor Leads campaigns, {{firstName}}, {{businessName}} and {{city}} fill in automatically; fill the others, such as review count, rating and mockup link, from the lead before you send. Every template ends with your name, business name, physical address and an opt-out line.",
      },
      {
        heading: "Template 1: the review compliment",
        level: 3,
        body: "Best when the business has strong reviews.",
        callout: {
          title: "Subject: Your {{reviewCount}} Google reviews",
          text: "Hi {{firstName}},\n\n{{businessName}} has {{reviewCount}} Google reviews at {{rating}} stars, which is great work. I could not find a website for you, though, so people who want to see your services or past jobs have nowhere to click.\n\nI build simple sites for local {{trade}} companies that show your reviews, services and a quote button.\n\nWould it be worth a look?\n\n{{senderName}}\n{{senderCompany}}, {{senderAddress}}\nReply \"no thanks\" and I will not email again.",
        },
      },
      {
        heading: "Template 2: the mockup",
        level: 3,
        body: "Best when you can spend 15 minutes on a quick homepage design.",
        callout: {
          title: "Subject: Website for {{businessName}}?",
          text: "Hi {{firstName}},\n\nI noticed {{businessName}} does not have a website yet, so I sketched what a homepage could look like using your name, services and a few of your reviews: {{mockupLink}}\n\nNo cost to look. If you like the direction, I can have it live in about two weeks.\n\nWant me to send details?\n\n{{senderName}}\n{{senderCompany}}, {{senderAddress}}\nReply \"stop\" to opt out.",
        },
      },
      {
        heading: "Template 3: the customer's view",
        level: 3,
        body: "Best for trades where customers compare several companies before calling.",
        callout: {
          title: "Subject: Quick question about {{businessName}}",
          text: "Hi {{firstName}},\n\nWhen someone in {{city}} searches for a {{trade}} company and finds {{businessName}}, there is no website to check your services, service area or photos of your work.\n\nA simple site can answer those questions before they call. I make one-page and five-page sites for local trades at a fixed price.\n\nIs a website on your list this year?\n\n{{senderName}}\n{{senderCompany}}, {{senderAddress}}\nNot interested? Reply and I will remove you.",
        },
      },
      {
        heading: "Template 4: the local angle",
        level: 3,
        body: "Best when you are genuinely local to the prospect.",
        callout: {
          title: "Subject: Fellow {{city}} business",
          text: "Hi {{firstName}},\n\nI run a small web design studio here in {{city}} and work with local service businesses. I saw {{businessName}} on Google and could not find a website for you.\n\nHappy to meet for coffee or a 10-minute call to show you a couple of sites I built for local companies.\n\nWould next week work?\n\n{{senderName}}\n{{senderCompany}}, {{senderAddress}}\nReply \"no\" and I will not follow up.",
        },
      },
      {
        heading: "Template 5: the one-liner",
        level: 3,
        body: "Best as a short first touch or for very busy owners.",
        callout: {
          title: "Subject: {{businessName}} website",
          text: "Hi {{firstName}},\n\nI could not find a website for {{businessName}}. If you want one that shows your reviews and gets more quote requests, I can send a quick example. Interested?\n\n{{senderName}}\n{{senderCompany}}, {{senderAddress}}\nReply \"stop\" to opt out.",
        },
      },
      {
        heading: "When should you follow up?",
        level: 2,
        body: "A first email often lands at a bad moment for a busy owner, so plan follow-ups before you send. Reply in the same thread, keep each one shorter and add something new each time. Our [cold email follow-up](/blog/cold-email-follow-up) guide has more templates.",
        table: {
          headers: ["Touch", "When", "What to add"],
          rows: [
            ["Email 1", "Day 1", "One of the templates above"],
            ["Follow-up 1", "Day 3 or 4", "A new detail, such as a recent review"],
            ["Follow-up 2", "Day 7 to 9", "The mockup or an example site"],
            ["Follow-up 3", "Day 14 to 16", "A polite close that leaves the door open"],
          ],
        },
      },
      {
        heading: "What does CAN-SPAM require for cold email?",
        level: 2,
        body: "In the US, the CAN-SPAM Act applies to commercial email, including email to businesses. The FTC's compliance guide lists the core requirements. This is a summary, not legal advice; read our guide to [CAN-SPAM for cold email](/blog/can-spam-cold-email-contractors) for more.",
        bullets: [
          "Do not use false or misleading header information, such as the from name or reply-to address",
          "Do not use deceptive subject lines",
          "Clearly identify the message as an ad; the law gives you flexibility in how you do this",
          "Include a valid physical postal address",
          "Tell recipients how to opt out, and make it easy",
          "Honor opt-out requests within 10 business days",
          "You remain responsible if you hire someone else to send for you",
        ],
      },
      {
        heading: "How do you keep these emails out of spam?",
        level: 2,
        body: "Deliverability matters as much as wording. Send from a separate domain or mailbox that has been warmed up, keep daily volume per mailbox modest, avoid heavy links and images in the first email, and send only to addresses that verify. In Contractor Leads, emails are labelled safe, catch-all, role-based or invalid, so you can send to safe addresses first. Read [email warmup for cold email](/blog/email-warmup-for-cold-email) before your first campaign.",
        callout: {
          title: "Try it on 10 free leads",
          text: "Search a trade and city, look for the No website label, and send your first emails from inside the app or export to CSV. Your first 10 leads are free, no credit card required.",
        },
      },
    ],
  },

  // 4. How to find businesses with bad websites
  {
    slug: "how-to-find-businesses-with-bad-websites",
    type: "cluster",
    title: "How to Find Businesses With Bad Websites: Signs and Free Checks",
    titleTag: "How to Find Businesses With Bad Websites (Free Checks)",
    metaDescription:
      "How to find businesses with bad websites: the signs of an outdated site, free tools to check each one, and a step-by-step way to build a redesign list.",
    primaryKeyword: "how to find businesses with bad websites",
    secondaryKeywords: [
      "find businesses with outdated websites",
      "local businesses with bad websites",
      "how to find websites that need redesign",
      "find clients for website redesign",
      "outdated website prospecting",
    ],
    searchVolume: NOT_MEASURED,
    growth: NOT_MEASURED,
    cluster: "agency-growth",
    publishedDate: "2026-11-30",
    updatedDate: "2026-11-30",
    readingMinutes: 8,
    author: AUTHOR,
    relatedIndustries: ["roofing", "plumbing", "hvac", "landscaping", "painting"],
    sources: [
      { label: "Google: PageSpeed Insights", url: "https://pagespeed.web.dev/" },
      { label: "web.dev: Web Vitals (Core Web Vitals thresholds)", url: "https://web.dev/articles/vitals" },
      { label: "Chrome for Developers: Introduction to Lighthouse", url: "https://developer.chrome.com/docs/lighthouse/overview" },
      CAN_SPAM_GUIDE,
    ],
    directAnswer:
      "To find businesses with bad websites, search a trade and city on Google Maps, open each listing's website and check it with free tools: Google PageSpeed Insights for speed and mobile issues, the browser padlock for HTTPS, the footer copyright year and a tap-to-call phone number. Keep businesses with good reviews and weak sites, then pitch one specific fix.",
    summary:
      "The signs of an outdated or weak local business website, the free tools that check each one, a step-by-step way to build a redesign prospect list, and how to pitch the owner without insulting their current site.",
    faqs: [
      {
        q: "How do I find local businesses with outdated websites?",
        a: "Search a trade and city on Google Maps, open the website link on each listing and check a few signs: a slow or poor mobile result in PageSpeed Insights, no padlock in the address bar, an old copyright year, and no tap-to-call phone number. Keep the businesses with good reviews and two or more of these problems.",
      },
      {
        q: "What free tool shows if a website is bad?",
        a: "Google PageSpeed Insights is the most useful free check. Paste in the address and it runs Lighthouse, showing performance, accessibility, best practices and SEO scores for mobile and desktop, plus Core Web Vitals field data when Google has enough real visits. Then open the site on your own phone to see what customers see.",
      },
      {
        q: "Is a low PageSpeed score enough reason to pitch a redesign?",
        a: "Not on its own. A low score is a useful signal, but owners care about calls and quote requests, not scores. Pair the score with something they can see, such as a phone number that is hard to tap on mobile or a contact form that is buried, and explain what it costs them in plain words.",
      },
      {
        q: "Are businesses with bad websites better prospects than businesses with no website?",
        a: "They are different, not better. A business with no website needs the idea explained. A business with a weak site already paid for one, so it understands the value, and a redesign can be a bigger project. Many designers work both lists and adjust the pitch to each one.",
      },
      {
        q: "How does Contractor Leads help find bad websites?",
        a: "Every lead is marked No website or Website found. Businesses with a site get AI scores from 0 to 100 for website, SEO, ads and marketing. Look at the website score on each lead to see which sites look weak, then open the site and confirm the problems yourself before you reach out.",
      },
    ],
    sections: [
      {
        heading: "Why are businesses with bad websites good prospects?",
        level: 2,
        body: "A business with an outdated website has already decided a website matters. The owner paid for one, maybe years ago, and has simply not updated it. That makes the conversation different from pitching a business with no site at all. You do not have to sell the idea of a website. You only have to show that the current one is holding them back.\n\nRedesign projects can also be larger than a first site, because there is existing content, photos and pages to move over. And the problems are easy to show. A slow page, tiny text on a phone or a footer that still says a year long gone are things an owner can see for themselves in a few seconds.\n\nIf you want the other half of the market, our guide on [how to find businesses without websites](/blog/how-to-find-businesses-without-websites) covers prospects with no site at all.",
      },
      {
        heading: "What are the signs of a bad or outdated website?",
        level: 2,
        body: "Most weak local business sites share a handful of problems. You can check every one of them for free in a few minutes. The table lists each sign, how to check it and why the owner should care.",
        table: {
          headers: ["Sign", "How to check (free)", "Why it matters to the owner"],
          rows: [
            ["Slow loading", "Run the address through Google PageSpeed Insights and look at the mobile Performance score and Core Web Vitals", "Visitors on a phone may leave before the page shows"],
            ["Hard to use on a phone", "Open the site on your phone, or use device mode in Chrome DevTools; check the mobile results in PageSpeed Insights", "Many people looking for a local service search on a phone"],
            ["No HTTPS", "Look for the padlock in the browser address bar and check that the address starts with https", "Browsers can warn visitors that the page is not secure, which scares some of them off"],
            ["Old copyright year", "Scroll to the footer and read the year", "A hint that nobody has touched the site in a long time"],
            ["No click-to-call", "On your phone, tap the phone number; if nothing happens, it is plain text or an image", "Callers have to copy the number by hand, and some will not bother"],
            ["Buried contact or quote form", "Count the taps from the homepage to a way to request a quote", "Fewer quote requests from people ready to buy"],
            ["Thin or outdated content", "Look for missing services, an old service area, stock photos and no reviews", "The site undersells the business compared with competitors"],
            ["Weak search basics", "Check the SEO category in PageSpeed Insights and the page title shown in the browser tab", "Harder for the business to show up in Google"],
          ],
        },
      },
      {
        heading: "What do PageSpeed Insights scores and Core Web Vitals tell you?",
        level: 2,
        body: "PageSpeed Insights is Google's free tool at pagespeed.web.dev. It runs Lighthouse on the page you enter and reports scores from 0 to 100 in four categories: Performance, Accessibility, Best Practices and SEO. It shows separate results for mobile and desktop. Always look at mobile first, because many people look for a local service business on their phone.\n\nWhen Google has enough data from real Chrome users, the report also shows Core Web Vitals field data at the top. Many small local sites do not get enough traffic for this, so you will often see only the lab results from Lighthouse. That is fine for prospecting.\n\nAccording to web.dev, a page has a good experience on each Core Web Vital when it meets these thresholds at the 75th percentile of page loads:",
        bullets: [
          "Largest Contentful Paint (LCP), which measures loading: 2.5 seconds or less",
          "Interaction to Next Paint (INP), which measures responsiveness: 200 milliseconds or less",
          "Cumulative Layout Shift (CLS), which measures visual stability: 0.1 or less",
        ],
      },
      {
        heading: "How should you read the scores?",
        level: 3,
        body: "Use the numbers to decide where to look, not as the pitch itself. Lab scores can change a little between runs, so do not quote a single number as if it were exact. A clear red Performance score on mobile, a failing LCP and an obvious layout jump when the page loads are strong signals. A site that scores well but has no tap-to-call number and no quote form still has a sales problem you can fix.",
      },
      {
        heading: "How do you find businesses with bad websites, step by step?",
        level: 2,
        body: "This process works by hand with nothing but Google Maps and a browser. It is slow, but it is free.",
      },
      {
        heading: "Step 1: Pick one trade and one city",
        level: 3,
        body: "Choose a trade where a good website clearly brings in work, such as roofing, plumbing, HVAC or landscaping. Pick one city or a small group of nearby towns. Staying narrow lets you reuse your research, your examples and your pitch for every business on the list.",
      },
      {
        heading: "Step 2: Search Google Maps and list businesses with a website",
        level: 3,
        body: "Search the trade plus the city on Google Maps. For each result, note the business name, rating, review count, phone number and website link. Skip listings with no website for now; they belong on a separate list with a different pitch.",
      },
      {
        heading: "Step 3: Open each site on your phone",
        level: 3,
        body: "Open every website on a real phone before you run any tool. Note how long it takes to show something useful, whether you can read the text without zooming, whether the phone number is tappable and how many taps it takes to request a quote.",
      },
      {
        heading: "Step 4: Run PageSpeed Insights and check the basics",
        level: 3,
        body: "Paste each address into PageSpeed Insights and record the mobile Performance score and any failed Core Web Vitals. Then check the padlock in the address bar and the copyright year in the footer. Add a column to your sheet for each check from the table above, so you can sort later.",
      },
      {
        heading: "Step 5: Score and shortlist",
        level: 3,
        body: "Give each business a simple count of the problems you found. Keep the ones with two or more clear issues and a healthy review count. Good reviews show the business has real customers and something to lose if its website keeps sending people away.",
      },
      {
        heading: "Step 6: Find the owner and write down one specific fix",
        level: 3,
        body: "Look on the About page, the Google listing or the state business registry for the owner's name. Then write one sentence per business that names a real problem and the result of fixing it, such as: your phone number is not tappable on mobile, so callers have to copy it by hand. That sentence becomes the opening of your email or call.",
      },
      {
        heading: "Which bad-website prospects should you contact first?",
        level: 2,
        body: "Not every weak site is worth the same effort. Start with the most likely buyers.",
        table: {
          headers: ["Priority", "What you see", "Why"],
          rows: [
            ["First", "Many good reviews, slow or broken mobile site, no tap-to-call", "Busy business losing calls it could easily keep"],
            ["Second", "Good reviews, site works but looks years old", "Owner can afford a refresh and may already feel embarrassed by the site"],
            ["Third", "Few reviews, weak site", "May need reviews and a profile first; pitch a small starter package"],
            ["Later", "Site looks recent but has small issues", "Harder sell; a tune-up or SEO offer may fit better than a redesign"],
          ],
        },
      },
      {
        heading: "How do you find bad websites faster with Contractor Leads?",
        level: 2,
        body: "Checking sites by hand is fine for 20 businesses. For a few hundred, Contractor Leads does the first pass for you if you sell to home-service businesses. The [businesses without websites](/businesses-without-websites) page explains the No website label in more detail, and [pricing](/pricing) lists every plan.",
        bullets: [
          "Pick one of 18 home-service trades and a city, state or radius; results come from live Google data",
          "Every lead is marked No website or Website found, so you can split the two lists right away",
          "Businesses with a site get AI scores from 0 to 100 for website, SEO, ads and marketing",
          "Look at the website score on each lead to see which sites look weakest, then open them and confirm with the free checks above",
          "Check the owner or decision-maker where one can be matched, and each email's label: safe, catch-all, role-based or invalid",
          "Export to CSV or Excel, send to GoHighLevel, HubSpot or Zapier, or write outreach inside the app",
        ],
        callout: {
          title: "Start with 10 free leads",
          text: "Your first 10 leads are free, no credit card required. Paid plans are Starter at $19.99 a month for 750 credits, Growth at $49 for 2,500 and Agency at $99 for 6,000, and 1 credit equals 1 lead.",
        },
      },
      {
        heading: "How do you pitch a redesign without insulting the owner?",
        level: 2,
        body: "Nobody likes hearing that their website is bad. Talk about what customers experience, not about the site's quality. Say what you saw, why it matters and what a fix would look like.\n\nKeep the first message short. Mention the business by name, point to one problem the owner can check on their own phone, and ask one easy question, such as whether a faster mobile site is on their list this year. A quick before-and-after mockup of the homepage often helps the owner picture the result. Our [cold email templates for businesses without a website](/blog/cold-email-template-business-without-website) are easy to adapt: swap the no website line for the specific problem you found.\n\nFor pricing, packages and handling objections, read [how to sell websites to contractors](/blog/how-to-sell-websites-to-contractors). For more ways to fill your pipeline beyond weak websites, see [how to find web design clients](/blog/how-to-find-web-design-clients).",
        callout: {
          title: "Keep outreach clean",
          text: "Use your real name and business address, write honest subject lines, include an easy way to opt out and honor opt-outs promptly. These basics follow the FTC's CAN-SPAM guidance and protect your sender reputation.",
        },
      },
    ],
  },
  // 5. Contractor lead list by city
  {
    slug: "contractor-leads-by-city",
    type: "cluster",
    title: "Contractor Leads by City: How to Build a Local List That Gets Replies",
    titleTag: "Contractor Leads by City: Build a Local Lead List",
    metaDescription:
      "How agencies build contractor lead lists city by city: choosing a metro, splitting it into suburbs, timing outreach by season and checking licenses.",
    primaryKeyword: "contractor leads by city",
    secondaryKeywords: [
      "local contractor leads",
      "contractor leads near me",
      "contractor list by city",
      "find contractors in a city",
      "city contractor email list",
    ],
    searchVolume: NOT_MEASURED,
    growth: NOT_MEASURED,
    cluster: "agency-growth",
    publishedDate: "2026-12-11",
    updatedDate: "2026-12-11",
    readingMinutes: 8,
    author: AUTHOR,
    relatedIndustries: ["roofing", "hvac", "plumbing", "remodeling", "landscaping"],
    sources: [CAN_SPAM_GUIDE],
    directAnswer:
      "To build a contractor lead list by city, pick one metro area, split it into suburbs and districts, and search one trade in one area at a time. Keep businesses with good reviews and a visible marketing gap, confirm the owner through the public license record, and time your outreach to the local busy season. Small, local lists get more replies than one large statewide export.",
    summary:
      "A step-by-step way for agencies to build contractor lead lists one city at a time: how to choose a metro, how to split it into searchable areas, which trades fit which climates, when to send, and how license records confirm the owner.",
    faqs: [
      {
        q: "Why build contractor lead lists by city instead of by state?",
        a: "Contractors work a small area, often a few neighboring suburbs. A list built for one city lets you name the area in your message, use local examples and reuse your research. A statewide list mixes markets with different weather, housing and busy seasons, so the pitch ends up generic and replies drop.",
      },
      {
        q: "How do I split a large city into smaller searches?",
        a: "Use the names local people use: suburbs, districts and nearby towns. For Houston that means places like Katy, Sugar Land and The Woodlands. For Chicago it means Naperville, Evanston and Oak Park. Run one trade in one area per search, then move to the next area. The [city guides](/locations) list areas for 30 metros.",
      },
      {
        q: "Which city should an agency start with?",
        a: "Start with the metro you know best, usually your own. You already understand the neighborhoods, the weather and how people talk. If you want a second market, pick one with a similar climate so the same trades and the same pitch still apply.",
      },
      {
        q: "How do I confirm who owns a contractor business?",
        a: "Check the public license record. In states that license contractors, such as California, Florida and Arizona, the state board's search shows the business and the people named on the license. Where a state does not license general contractors, the city often does. Contractor Leads also shows the owner's name where it can be matched.",
      },
      {
        q: "Can Contractor Leads search any city?",
        a: "Yes. Pick one of 18 home-service trades and enter a city, suburb, state or radius. Results come from live Google data and show the rating, review count, website status and, where it can be matched, the owner's name and a checked email. The first 10 leads are free.",
      },
    ],
    sections: [
      {
        heading: "Why do city-level contractor lists work better?",
        level: 2,
        body: "A roofer in one suburb has little in common with a roofer three hours away. Their weather is different, their homes are different and their busy months are different. When you build a list for one city, every business on it shares the same conditions. You can write one honest, specific pitch and it fits all of them.\n\nThere is a second reason. Owners reply to messages that sound local. Naming the suburb you found them in, or the kind of work that is common there, shows you looked at their business and did not buy a national list.",
      },
      {
        heading: "Step 1: How do you choose the metro?",
        level: 2,
        body: "Choose one metro and stay in it until the list is finished. Three things make a metro a good first choice.",
        bullets: [
          "You know it. Your own city is the easiest place to sound credible.",
          "It has many suburbs. Spread-out metros such as [Dallas](/locations/texas/dallas), [Phoenix](/locations/arizona/phoenix) and [Atlanta](/locations/georgia/atlanta) give you dozens of separate local markets to search.",
          "The weather creates steady work for the trade you serve. Heat favors air conditioning firms, storms favor roofers, and cold winters favor heating and plumbing firms.",
        ],
      },
      {
        heading: "Step 2: How do you split the metro into searchable areas?",
        level: 2,
        body: "Do not search the city name alone. A search for a whole metro returns the largest firms with the biggest marketing budgets, which are the hardest to win. Split the metro into the names local people use, then search each one. The table shows the idea for five metros.",
        table: {
          headers: ["Metro", "Example areas to search one at a time", "City guide"],
          rows: [
            ["Houston", "Katy, Sugar Land, The Woodlands, Pearland", "[Contractors in Houston](/locations/texas/houston)"],
            ["Los Angeles", "Pasadena, Long Beach, Glendale, Torrance", "[Contractors in Los Angeles](/locations/california/los-angeles)"],
            ["Chicago", "Naperville, Evanston, Oak Park, Schaumburg", "[Contractors in Chicago](/locations/illinois/chicago)"],
            ["Miami", "Hialeah, Coral Gables, Kendall, Doral", "[Contractors in Miami](/locations/florida/miami)"],
            ["Seattle", "Bellevue, Kirkland, Renton, Redmond", "[Contractors in Seattle](/locations/washington/seattle)"],
          ],
        },
      },
      {
        heading: "Step 3: Which trade should you search in each city?",
        level: 2,
        body: "Let the climate and the housing decide. The same trade is not the best choice everywhere.",
        table: {
          headers: ["Local condition", "Trades it keeps busy", "Example metros"],
          rows: [
            ["Long, hot summers", "HVAC, pool services, solar", "Phoenix, Las Vegas, Houston"],
            ["Hail and severe storms", "Roofing, windows and doors, fencing", "Dallas, Fort Worth, Denver"],
            ["Hurricane season", "Roofing, windows and doors, general contractors", "Miami, Tampa, Jacksonville"],
            ["Cold winters", "HVAC, plumbing, roofing", "Chicago, Minneapolis, Detroit, Boston"],
            ["Older housing", "Remodeling, electrical, plumbing", "Philadelphia, Boston, New York City"],
            ["Fast suburban growth", "Landscaping, fencing, concrete", "Austin, Charlotte, Nashville"],
          ],
        },
      },
      {
        heading: "Step 4: Which businesses do you keep?",
        level: 2,
        body: "A raw search is not a lead list. Filter it down to businesses that can pay and have a problem you solve.",
        bullets: [
          "Keep firms with a solid rating and a healthy number of reviews. Reviews show real customers and steady work.",
          "Keep firms with a visible gap: no website, a weak site, no ads or a thin Google profile.",
          "Drop national franchises and call centers. The local manager rarely chooses the marketing agency.",
          "Drop listings with no reviews and no phone number. They are often inactive.",
        ],
      },
      {
        heading: "Step 5: How do you confirm the owner?",
        level: 2,
        body: "A message addressed to the owner by name is far more likely to be read than one sent to an info address. The public license record is the most reliable free source. California, Florida, Arizona, Nevada and Oregon license contractors at state level and publish a searchable record. Texas, New York, Illinois, Colorado and Ohio leave general contractors to the cities, so check the city license search there. The [guide to finding owner names through license lookups](/blog/contractor-license-lookup-owner-name) walks through the process, and each [city guide](/locations) names the body that licenses contractors there.",
      },
      {
        heading: "Step 6: When should you send?",
        level: 2,
        body: "Reach owners just before their busy season, not during it. An air conditioning contractor in Phoenix has no time to read email in the middle of summer, but is planning in early spring. A roofer in a hail market is easiest to reach in late winter. A heating firm in Minneapolis plans in late summer. Each city guide has a timing section built on the local weather.",
        callout: {
          title: "Keep outreach clean",
          text: "Use your real name and business address, write honest subject lines, include an easy way to opt out and honor opt-outs promptly. These basics follow the FTC's CAN-SPAM guidance and protect your sender reputation.",
        },
      },
      {
        heading: "How does Contractor Leads speed this up?",
        level: 2,
        body: "The steps above work by hand with Google Maps and a spreadsheet. Contractor Leads does the searching, labelling and owner matching for you. The [contractor list](/contractor-list) page shows what a finished list looks like, and [pricing](/pricing) lists every plan.",
        bullets: [
          "Pick one of 18 home-service trades and a city, suburb, state or radius; results come from live Google data",
          "Every lead shows its Google rating, review count and phone number",
          "Every lead is marked No website or Website found",
          "AI scores from 0 to 100 for website, SEO, ads and marketing show where the gap is",
          "The owner's name and a checked email are shown where they can be matched, with each email labelled safe, catch-all, role-based or invalid",
          "Export to CSV or Excel, or send to GoHighLevel, HubSpot or Zapier",
        ],
        callout: {
          title: "Start with 10 free leads",
          text: "Your first 10 leads are free, no credit card required. Paid plans are Starter at $19.99 a month for 750 credits, Growth at $49 for 2,500 and Agency at $99 for 6,000, and 1 credit equals 1 lead.",
        },
      },
      {
        heading: "Which city guides are available?",
        level: 2,
        body: "There are detailed guides for 30 US metros, each with areas to search, four first searches, the trades that fit, seasonal timing and local licensing. Start with [Houston](/locations/texas/houston), [Dallas](/locations/texas/dallas), [Los Angeles](/locations/california/los-angeles), [Phoenix](/locations/arizona/phoenix), [Chicago](/locations/illinois/chicago), [New York City](/locations/new-york/new-york-city), [Miami](/locations/florida/miami), [Atlanta](/locations/georgia/atlanta), [Denver](/locations/colorado/denver) and [Seattle](/locations/washington/seattle), or see [all locations](/locations). Outside the United States, see [contractor leads by country](/countries).",
      },
    ],
  },
];
