import type { ServiceSlug } from "./services";

// Client case studies, rendered at /case-studies/<slug> by
// app/case-studies/[slug]/page.tsx. Unlike use cases, which are illustrative
// scenarios, a case study describes real work for a real client, so it may
// only be published once every claim is true and approved:
//
// - `published: false` (the default for a draft) keeps the page out of
//   lib/routes.ts, the sitemap, every link and every listing. In a production
//   build the page answers 404; in `npm run dev` it renders with noindex so
//   the draft can be previewed.
// - A published entry must carry a real measured result with its source, and
//   the client's approval. `assertPublishable()` fails the build if a
//   published entry still holds placeholder text, a result without a number
//   or a source, or a quote without the client's approval.
// - No invented clients, results or quotes. A client may stay anonymous
//   ("a 12 person CPA firm in Pasadena"), but the facts must be real.
// - "AI" in capitals, no em or en dashes, as everywhere on the site.
//
// See README "Case studies" for how to fill one in.

/** Marks text that still has to be replaced before publishing. */
export const PLACEHOLDER = "[Placeholder]";

export type CaseStudyResult = {
  /** What was measured, for example "Hours spent on bank reconciliation each month". */
  metric: string;
  /** The value before, with its unit, for example "14 hours". */
  before: string;
  /** The value after, with its unit, for example "3 hours". */
  after: string;
  /** Over what period and how it was measured, for example "Average of March to May 2027, from the client's timesheets". */
  period: string;
  /** Where the number comes from and who confirmed it. Required. */
  source: string;
};

export type CaseStudy = {
  slug: string;
  /** False until the client has approved the text and the result is real. */
  published: boolean;
  /** Page title, 60 characters or fewer. */
  seoTitle: string;
  /** Meta description, 155 characters or fewer. */
  seoDescription: string;
  /** The H1, a sentence without the closing full stop. */
  title: string;
  /** The service the work belongs to. */
  service: ServiceSlug;
  /** The kind of client, for example "A 12 person CPA firm in Pasadena". */
  clientType: string;
  /** Short lead under the H1. */
  summary: string;
  /** The problem before the work, in plain business terms. */
  problem: string[];
  /** What was built, step by step or as a short list. */
  built: string[];
  /** The measured result. A real number with its source, never an estimate. */
  result: CaseStudyResult;
  /** A quote from the client, only with their written approval. */
  quote: { text: string; attribution: string; approved: boolean } | null;
  /** Date of the last content change, YYYY-MM-DD. */
  lastModified: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    // A template to copy. It is not a client and must never be published.
    slug: "case-study-template",
    published: false,
    seoTitle: "Case study template | Hiroshi Murakami",
    seoDescription:
      "Template for a client case study. Not a real client and not published: every field is a placeholder until a client approves the text and the result.",
    title: "Case study template, not a real client",
    service: "ai-accounting",
    clientType: `${PLACEHOLDER} Client type, for example the size and kind of business and its city. Added after client approval.`,
    summary: `${PLACEHOLDER} One or two sentences on what was built and what changed. This is a template, not a client case study.`,
    problem: [
      `${PLACEHOLDER} The problem before the work, in the client's own terms: what took too long, what was missed and what it cost them.`,
    ],
    built: [
      `${PLACEHOLDER} What was built, which tools it connects to and where a person reviews the output.`,
    ],
    result: {
      metric: `${PLACEHOLDER} What was measured`,
      before: "Result to be added after client approval",
      after: "Result to be added after client approval",
      period: `${PLACEHOLDER} Period and method of measurement`,
      source: `${PLACEHOLDER} Source of the number and who confirmed it`,
    },
    quote: {
      text: `${PLACEHOLDER} Quote to be added only with the client's written approval.`,
      attribution: `${PLACEHOLDER} Name and role, or an anonymous description agreed with the client`,
      approved: false,
    },
    lastModified: "2026-12-10",
  },
];

/** Published case studies only. Everything public reads this list. */
export const PUBLISHED_CASE_STUDIES: CaseStudy[] = CASE_STUDIES.filter(
  (c) => c.published,
);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

/**
 * Throws if a published case study still holds placeholder text, a result
 * without a number or a source, or an unapproved quote. Called from
 * lib/routes.ts, so `npm run build` and `npm run check` both fail on it.
 */
export function assertPublishable(c: CaseStudy): void {
  const problems: string[] = [];
  const text = JSON.stringify(c);
  if (text.includes(PLACEHOLDER)) problems.push("placeholder text remains");
  if (/to be added after client approval/i.test(text))
    problems.push("the result is still a placeholder");
  if (!/\d/.test(c.result.before) || !/\d/.test(c.result.after))
    problems.push("the result needs a real number before and after");
  if (!c.result.source.trim()) problems.push("the result needs a source");
  if (c.quote && !c.quote.approved)
    problems.push("the quote is not approved by the client");
  if (problems.length)
    throw new Error(
      `Case study "${c.slug}" is published but ${problems.join(", ")}.`,
    );
}
