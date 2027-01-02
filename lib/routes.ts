// The explicit .ts extension lets scripts/check-links.mjs import this file
// directly with Node's type stripping.
import { ABOUT_PATH } from "../content/about.ts";
import {
  PUBLISHED_CASE_STUDIES,
  assertPublishable,
} from "../content/case-studies.ts";
import { LOCATIONS } from "../content/locations.ts";
import { POSTS } from "../content/posts.ts";
import { SERVICES } from "../content/services.ts";
import { SAVINGS_CALCULATOR } from "../content/tools.ts";
import { USE_CASES } from "../content/use-cases.ts";

// Every public page, with the date its content last changed. The sitemap,
// the link checker and the visible "Last updated" date all read this list,
// so a new page goes here too.
export type SiteRoute = { path: string; lastModified: string };

// When the first version of the service, use case and city pages was written.
const FIRST_VERSION = "2026-10-17";

// Pages whose own copy changed in a growth batch. See docs/GROWTH-LOG.md.
// A new blog post listed under "From the blog" does not count: the visible
// date must mean the page's own content changed.
const GROWTH_BATCH = "2026-11-22";
const GROWTH_BATCH_2 = "2026-11-23";
const GROWTH_BATCH_3 = "2026-11-24";
const GROWTH_BATCH_4 = "2026-11-25";
const GROWTH_BATCH_5 = "2026-11-26";
const GROWTH_BATCH_6 = "2026-11-27";
const growthPages = new Set([
  "/use-cases/missed-calls-at-the-front-desk",
  "/use-cases/ai-receptionist-for-accounting-firms",
  "/locations/beverly-hills",
  // The other AI accounting use cases: new pages, or new links and the calculator.
  ...USE_CASES.filter((u) => u.service === "ai-accounting").map(
    (u) => `/use-cases/${u.slug}`,
  ),
]);
const growthPages2 = new Set([
  "/services/ai-accounting",
  "/services/ai-receptionist",
  "/use-cases/ai-reconciliation-tool-evaluation-checklist",
  "/use-cases/ai-transaction-matching-for-quickbooks",
  "/use-cases/automated-bank-reconciliation",
  "/locations/los-angeles",
  "/locations/pasadena",
]);
const growthPages3 = new Set([
  "/use-cases/ai-receptionist-buyer-checklist",
  "/use-cases/missed-calls-at-the-front-desk",
  "/use-cases/ai-receptionist-for-accounting-firms",
  "/locations/los-angeles",
]);
const growthPages4 = new Set([
  "/use-cases/ai-vs-rules-vs-manual-bank-reconciliation",
  "/use-cases/ai-receptionist-vs-answering-service-vs-voicemail",
  "/use-cases/automated-bank-reconciliation",
  "/use-cases/ai-reconciliation-tool-evaluation-checklist",
  "/use-cases/ai-transaction-matching-for-quickbooks",
  "/use-cases/ai-receptionist-buyer-checklist",
  "/locations/los-angeles",
  "/locations/pasadena",
]);
// Batch 5 dates only the two pages whose main copy changed. The pages that
// only gained a link to the new page keep their dates.
const growthPages5 = new Set([
  "/use-cases/ai-receptionist-for-accounting-firms",
  "/use-cases/first-ai-automation-projects-small-business-los-angeles",
]);
// Batch 6 dates only the new page. The pages that only gained a link keep
// their dates. The KPMG post's date comes from its own dateModified below.
const growthPages6 = new Set([
  "/use-cases/ai-year-end-bookkeeping-cleanup-checklist",
]);
// Batch 7 dates only the new page. The pages that only gained a link keep
// their dates. The three posts that gained "Quick answers" (Thomson Reuters
// CoCounsel, ChatGPT for Accounting, Blue J and Deloitte Canada) take
// 2026-11-28 from their own dateModified below.
const GROWTH_BATCH_7 = "2026-11-28";
const growthPages7 = new Set([
  "/use-cases/ai-payment-processor-payout-reconciliation",
]);
// Batch 8 dates only the new page. The pages that only gained a link keep
// their dates. The KPMG Clara post (reworded and extended "Quick answers")
// and the Deloitte WA post (new "Quick answers") take 2026-11-29 from their
// own dateModified below.
const GROWTH_BATCH_8 = "2026-11-29";
const growthPages8 = new Set([
  "/use-cases/ai-vs-ocr-vs-manual-invoice-entry",
]);
// Batch 9 dates only the new page. The pages that only gained a link keep
// their dates. The ChatGPT for Accounting post (new link in "My take") and
// the Blue J post ("What is Blue J?" question) take 2026-11-30 from their own
// dateModified below.
const GROWTH_BATCH_9 = "2026-11-30";
const growthPages9 = new Set([
  "/use-cases/chatgpt-vs-accounting-software-ai-vs-custom-automation",
]);
// Batch 10 dates the new page and Pasadena, whose "What does AI consulting
// in Pasadena involve?" section gained a sentence. Los Angeles and the two
// use cases that only gained a link keep their dates. The QuickBooks and
// Rightworks posts ("Quick answers") take 2026-12-01 from their own
// dateModified below.
const GROWTH_BATCH_10 = "2026-12-01";
const growthPages10 = new Set([
  "/use-cases/questions-to-ask-before-hiring-an-ai-consultant",
  "/locations/pasadena",
]);
// Batch 11 dates only the new page. Los Angeles, Santa Monica and the two use
// cases that only gained a link keep their dates. The AI costs post and the
// TaxDome post ("Quick answers", and a link on the TaxDome post) take
// 2026-12-02 from their own dateModified below.
const GROWTH_BATCH_11 = "2026-12-02";
const growthPages11 = new Set([
  "/use-cases/why-bank-reconciliation-does-not-balance",
]);
// Batch 12 adds no page. It refreshes two existing pages for people: the bank
// reconciliation pillar (shorter answer-first lead, "Which reconciliation
// guide should you read?") and the accounting firm receptionist (how calls
// are sorted, two FAQs). The seven pages listed in that guide keep their
// dates, because their own copy did not change.
const GROWTH_BATCH_12 = "2026-12-03";
const growthPages12 = new Set([
  "/use-cases/automated-bank-reconciliation",
  "/use-cases/ai-receptionist-for-accounting-firms",
]);
// Batch 13 adds no page. It refreshes /locations/pasadena with a typical first
// 30 days plan, a data handling checklist and two FAQs. The BDO, DualEntry and
// IRSAC posts ("Quick answers") take 2026-12-04 from their own dateModified.
const GROWTH_BATCH_13 = "2026-12-04";
const growthPages13 = new Set(["/locations/pasadena"]);
// Batch 14 adds no page. It refreshes /locations/beverly-hills with an
// answer-first lead, the calls AI should never take, a discreet handoff and
// what to log, plus one FAQ. The Xero JAX post ("Quick answers") takes
// 2026-12-05 from its own dateModified.
const GROWTH_BATCH_14 = "2026-12-05";
const growthPages14 = new Set(["/locations/beverly-hills"]);
// Batch 15 adds no page. It refreshes the bank reconciliation pillar with a
// lead that says plainly what AI powered reconciliation does, what it does
// not do and who signs off. The Deloitte WA post (a five minute check for
// AI-prepared numbers and one FAQ) takes 2026-12-06 from its own dateModified.
const GROWTH_BATCH_15 = "2026-12-06";
const growthPages15 = new Set(["/use-cases/automated-bank-reconciliation"]);
// Batch 16 adds no page. It refreshes /services/ai-receptionist with a
// remote-first Los Angeles opening line, which calls to forward to the AI
// first (four forwarding modes, who each suits and the trade off), what to
// check in the first two weeks and two FAQs. The SEC and tax authorities
// posts ("Quick answers") take 2026-12-07 from their own dateModified.
const GROWTH_BATCH_16 = "2026-12-07";
const growthPages16 = new Set(["/services/ai-receptionist"]);
// Batch 17 adds no page. It refreshes two use cases so each answers its query
// first: the invoice entry comparison (a lead that defines OCR vs AI invoice
// capture, two FAQs) and payout reconciliation (a lead on why a payout does
// not match the sales report, one FAQ on what the report should show). The
// Xero JAX post (two FAQs) takes 2026-12-08 from its own dateModified.
const GROWTH_BATCH_17 = "2026-12-08";
const growthPages17 = new Set([
  "/use-cases/ai-vs-ocr-vs-manual-invoice-entry",
  "/use-cases/ai-payment-processor-payout-reconciliation",
]);
// Batch 18 adds no page. It refreshes /locations/los-angeles with "Pick your
// first AI automation in three questions" (where customers wait, what is
// retyped, what happens at night or at the weekend, each linked to an existing
// use case) and one FAQ on whether a business is ready. The Byron and Digits
// posts ("Quick answers") take 2026-12-09 from their own dateModified.
const GROWTH_BATCH_18 = "2026-12-09";
const growthPages18 = new Set(["/locations/los-angeles"]);
// Batch 19 adds no page. It refreshes the "why reconciliation does not
// balance" use case with a lead that answers "why does my bank statement not
// balance" in its first two sentences (timing items, a duplicated or missing
// line, transposed digits, an opening balance carried from an earlier month,
// a bank feed overlap, and what to check first) and one FAQ. The Copilot and
// AI policy posts ("Quick answers") take 2026-12-10 from their own
// dateModified.
const GROWTH_BATCH_19 = "2026-12-10";
const growthPages19 = new Set([
  "/use-cases/why-bank-reconciliation-does-not-balance",
]);
// Week 1 (2026-12-10, same day as batch 19) refreshes the three pages that
// already get Search Console impressions: /locations/pasadena (AI consulting
// and AI automation lead, three FAQs, links to the calculator and two posts),
// the bank reconciliation pillar ("AI in bank reconciliation" lead, three
// FAQs, more links) and the accounting firm receptionist (lead, three FAQs,
// more links). All three end with the shared contact block.
const WEEK_1 = "2026-12-10";
const week1Pages = new Set([
  "/locations/pasadena",
  "/use-cases/automated-bank-reconciliation",
  "/use-cases/ai-receptionist-for-accounting-firms",
]);
// Batch 20 adds no page. It adds one FAQ to each of two reconciliation use
// cases: what a reconciliation discrepancy is and how to resolve one (why
// reconciliation does not balance), and whether AI reconciliation is the same
// as machine learning reconciliation (payout reconciliation).
const GROWTH_BATCH_20 = "2026-12-11";
const growthPages20 = new Set([
  "/use-cases/why-bank-reconciliation-does-not-balance",
  "/use-cases/ai-payment-processor-payout-reconciliation",
]);
// Batch 21 adds no page. It adds one FAQ to /services/ai-receptionist
// (whether an AI receptionist is the same as a receptionist kiosk) and one to
// /locations/los-angeles (how an AI receptionist works for a Los Angeles
// business). The IRSAC and AI-powered tax authorities posts ("Quick answers")
// and the Xero JAX post (one FAQ on JAX pricing) take 2026-12-12 from their
// own dateModified.
const GROWTH_BATCH_21 = "2026-12-12";
const growthPages21 = new Set([
  "/services/ai-receptionist",
  "/locations/los-angeles",
]);
// Batch 22 (2026-12-15) adds no page and changes no service, use case or city
// page, so it has no set here. It rewrites the page title and description of
// the TurboTax, AI accounting benchmark, Deloitte WA and SEC posts and adds
// one FAQ (agent cost) to the Digits post. All five take 2026-12-15 from
// their own dateModified.
// Batch 23 adds no page. It refreshes /locations/burbank (title, description
// and lead that answer "AI services in Burbank", one FAQ linking the services)
// and /services/custom-crm-and-workflows (a lead that defines a custom CRM
// workflow in one sentence, one FAQ with an example).
const GROWTH_BATCH_23 = "2026-12-16";
const growthPages23 = new Set([
  "/locations/burbank",
  "/services/custom-crm-and-workflows",
]);
// Batch 24 adds no page. It adds internal links to pages Google had not
// indexed yet: point links on /locations/pasadena, /locations/los-angeles and
// /locations/burbank (Burbank also lists Culver City as a neighbour), one
// sentence with two use case links on the home page (see HOME_EDITED), and
// "Keep reading" links on the SEC, Digits, AI accounting benchmark and Xero
// JAX posts. Under the date rule below, none of those city pages or posts
// changed visible copy (only links), so on 2026-12-31 (batch 34) they went
// back to their last real content change: Pasadena 2026-12-10 (week 1), Los
// Angeles 2026-12-12 (batch 21), Burbank 2026-12-16 (batch 23), and in
// content/posts.ts the SEC, Digits and AI accounting benchmark posts
// 2026-12-15 (batch 22) and the Xero JAX post 2026-12-12 (batch 21). The set
// is kept empty so the history stays readable. The home page sentence with
// two use case links is copy, so HOME_EDITED keeps 2026-12-17.
const GROWTH_BATCH_24 = "2026-12-17";
const growthPages24 = new Set<string>([]);
// Date rule (CLAUDE.md): a page's date changes only when its visible content
// really changed. A post that only gained a "Keep reading" link keeps the
// dateModified of its last real content change. Batches 25 to 32 first bumped
// the dates of such link-only posts; those bumps were reverted on 2026-12-30,
// and the notes below say what each batch really changed.
// Batch 25 (2026-12-22) adds one post, QuickBooks in Claude, and changes no
// service, use case or city page, so it has no set here. The new post takes
// its dates from content/posts.ts, and /, /blog and the home page follow the
// newest post. The ChatGPT for Accounting and AI recommends QuickBooks posts
// gained a "Keep reading" link to it and keep their dates.
// Batch 26 (2026-12-23) adds one post, the PCAOB staff guidance for auditors
// on AI in financial reporting, and changes no service, use case or city
// page, so it has no set here either. The new post takes its dates from
// content/posts.ts, and /, /blog and the home page follow the newest post.
// The SEC financial reporting and BDO AI estimates posts gained a "Keep
// reading" link to it and keep their dates.
// Batch 27 (2026-12-24) adds two posts, the IRS Form W-9 transition period
// and electronic signatures, and employees using unapproved AI tools, and
// changes no service, use case or city page, so it has no set here either.
// The new posts take their dates from content/posts.ts, and /, /blog and the
// home page follow the newest post. The IRS Advisory Council AI guidance and
// accounting firms AI policy posts gained "Keep reading" links to them and
// keep their dates.
// Batch 28 (2026-12-25) adds one post, how ChatGPT search ranks web results
// (relevance, recency and intent), and changes no service, use case or city
// page, so it has no set here either. The new post takes its dates from
// content/posts.ts, and /, /blog and the home page follow the newest post.
// The AI recommends QuickBooks and ChatGPT for Accounting posts gained a
// "Keep reading" link to it and keep their dates. The W-9 and unapproved AI
// tools posts got new hero images with no change to their copy, and keep
// their 2026-12-24 date.
// Batch 29 (2026-12-26) adds one post, the Form 1099-NEC threshold of $2,000
// for payments made in 2026, and changes no service, use case or city page,
// so it has no set here either. The new post takes its dates from
// content/posts.ts, and /, /blog and the home page follow the newest post.
// The W-9 transition period and IRS Advisory Council AI guidance posts gained
// a "Keep reading" link to it and keep their dates.
// Batch 30 (2026-12-27) adds one post, PwC's Wes Bricker on an AI agent
// register, and changes no service, use case or city page, so it has no set
// here either. The new post takes its dates from content/posts.ts, and /,
// /blog and the home page follow the newest post. The unapproved AI tools and
// AI agents human approval posts gained a "Keep reading" link to it and keep
// their dates.
// Batch 31 (2026-12-28) adds one post, Capgemini's survey on AI spending over
// budget and AI Yield, and changes no service, use case or city page, so it
// has no set here either. The new post takes its dates from content/posts.ts,
// and /, /blog and the home page follow the newest post. The AI agent register
// and unapproved AI tools posts gained a "Keep reading" link to it and keep
// their dates.
// Batch 32 (2026-12-29) adds one post, the Journal of Accountancy feature on
// preventing AI agent failures (rules first, then a human checkpoint). The new
// post takes its dates from content/posts.ts, and /, /blog and the home page
// follow the newest post. The AI agent register and AI spending over budget
// posts gained a "Keep reading" link to it and keep their dates. It also
// refreshes two use cases, whose copy really changed, so both take
// 2026-12-29: the bank reconciliation pillar (a lead that says rules place
// the predictable lines, AI proposes the odd ones and a person approves, plus
// a "Read next" link to the new post) and unanswered quote follow-ups (a lead
// that answers "AI quote follow up" directly and one FAQ on how it works).
// Batch 33 (2026-12-30) adds one post, a Journal of Accountancy Tech Q&A on
// four AI assistant settings (custom instructions, memory, connectors and
// single sign-on), and changes no service, use case or city page, so it has
// no set here. The new post takes its dates from content/posts.ts, and /,
// /blog and the home page follow the newest post. The unapproved AI tools and
// AI agent failures posts gained a "Keep reading" link to it and keep their
// dates.
// Batch 34 (2026-12-31) adds one post, the IRS Office of Professional
// Responsibility on more guidance about AI and practitioner fees, and changes
// no service, use case or city page, so it has no set here. The new post takes
// its dates from content/posts.ts, and /, /blog and the home page follow the
// newest post. The IRS Advisory Council AI guidance and unapproved AI tools
// posts gained a "Keep reading" link to it and keep their dates. It also
// applies the date rule to batch 24: see growthPages24 above.
// Batch 35 (2027-01-01) adds one post, Congress approving the Taxpayer
// Assistance and Service (TAS) Act, and changes no service, use case or city
// page, so it has no set here. The new post takes its dates from
// content/posts.ts, and /, /blog and the home page follow the newest post.
// The IRS OPR AI and fees and Form W-9 transition period posts gained a "Keep
// reading" link to it and keep their dates. The PCAOB staff guidance post got
// a new page title and meta description (visible in search results and on
// /blog), so its dateModified in content/posts.ts moves to 2027-01-01.
// Batch 36 (2027-01-02) adds one post, AI oversight for small businesses (the
// intern comparison and the review checklist), and changes no service, use
// case or city page, so it has no set here. The new post takes its dates from
// content/posts.ts, and /, /blog and the home page follow the newest post.
// The TAS Act post was updated because the act was signed into law on
// December 28, 2026 (new title, lead, sections, FAQ and source), so its
// dateModified, and with it its date here, moves to 2027-01-02. The AI agent
// failures and Xero JAX posts gained a "Keep reading" link to the new post,
// and the IRS OPR and Form W-9 posts had their TAS Act link text corrected;
// all four keep their dates.
const GROWTH_BATCH_32 = "2026-12-29";
const growthPages32 = new Set([
  "/use-cases/automated-bank-reconciliation",
  "/use-cases/unanswered-quote-follow-ups",
]);
/** The last edit to the home page's own copy (it also shows the newest posts). */
const HOME_EDITED = GROWTH_BATCH_24;
// Newest batch first: a page takes the date of the latest batch it is in.
const BATCHES: [Set<string>, string][] = [
  [growthPages32, GROWTH_BATCH_32],
  [growthPages24, GROWTH_BATCH_24],
  [growthPages23, GROWTH_BATCH_23],
  [growthPages21, GROWTH_BATCH_21],
  [growthPages20, GROWTH_BATCH_20],
  [week1Pages, WEEK_1],
  [growthPages19, GROWTH_BATCH_19],
  [growthPages18, GROWTH_BATCH_18],
  [growthPages17, GROWTH_BATCH_17],
  [growthPages16, GROWTH_BATCH_16],
  [growthPages15, GROWTH_BATCH_15],
  [growthPages14, GROWTH_BATCH_14],
  [growthPages13, GROWTH_BATCH_13],
  [growthPages12, GROWTH_BATCH_12],
  [growthPages11, GROWTH_BATCH_11],
  [growthPages10, GROWTH_BATCH_10],
  [growthPages9, GROWTH_BATCH_9],
  [growthPages8, GROWTH_BATCH_8],
  [growthPages7, GROWTH_BATCH_7],
  [growthPages6, GROWTH_BATCH_6],
  [growthPages5, GROWTH_BATCH_5],
  [growthPages4, GROWTH_BATCH_4],
  [growthPages3, GROWTH_BATCH_3],
  [growthPages2, GROWTH_BATCH_2],
  [growthPages, GROWTH_BATCH],
];
const contentDate = (path: string) =>
  BATCHES.find(([pages]) => pages.has(path))?.[1] ?? FIRST_VERSION;
const dated = (path: string): SiteRoute => ({
  path,
  lastModified: contentDate(path),
});

export const ROUTES: SiteRoute[] = [
  {
    path: "/",
    lastModified: [POSTS[0]?.datePublished ?? "2026-11-22", HOME_EDITED].sort().at(-1)!,
  },
  { path: ABOUT_PATH, lastModified: "2026-11-23" },
  { path: "/privacy", lastModified: "2026-11-22" },
  { path: "/terms", lastModified: "2026-11-22" },
  { path: "/data-deletion", lastModified: "2026-11-22" },
  { path: "/services", lastModified: FIRST_VERSION },
  ...SERVICES.map((s) => dated(`/services/${s.slug}`)),
  { path: "/use-cases", lastModified: GROWTH_BATCH_2 },
  ...USE_CASES.map((u) => dated(`/use-cases/${u.slug}`)),
  { path: "/locations", lastModified: FIRST_VERSION },
  ...LOCATIONS.map((l) => dated(`/locations/${l.slug}`)),
  { path: SAVINGS_CALCULATOR.path, lastModified: GROWTH_BATCH_2 },
  // Only published case studies, each checked for a real result and source.
  // Drafts (published: false) never reach the sitemap or the link checker.
  ...PUBLISHED_CASE_STUDIES.map((c) => {
    assertPublishable(c);
    return { path: `/case-studies/${c.slug}`, lastModified: c.lastModified };
  }),
  { path: "/blog", lastModified: POSTS[0]?.datePublished ?? "2026-10-29" },
  ...POSTS.map((p) => ({
    path: `/blog/${p.slug}`,
    lastModified: p.dateModified ?? p.datePublished,
  })),
];

/** The date shown on a page, from the same list the sitemap uses. */
export function lastModifiedFor(path: string): string {
  const route = ROUTES.find((r) => r.path === path);
  if (!route) throw new Error(`No route for "${path}" in lib/routes.ts`);
  return route.lastModified;
}
