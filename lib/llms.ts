import { ABOUT_BACKGROUND } from "@/content/about";
import { CONTACT_EMAIL, absoluteUrl } from "./site";

// Shared by /llms.txt and /llms-full.txt, the plain text versions of the
// site for AI assistants and answer engines.

// The email address is optional (NEXT_PUBLIC_CONTACT_EMAIL), so this line
// only names one when it is set.
const CONTACT_LINE = CONTACT_EMAIL
  ? `There is no office address or phone number: contact is through the free AI audit booking page, email (${CONTACT_EMAIL}), Instagram, Facebook or LinkedIn.`
  : "There is no office address, email address or phone number: contact is through the free AI audit booking page, Instagram, Facebook or LinkedIn.";

export const LLMS_INTRO =
  `Hiroshi Murakami builds AI automation and AI accounting for small and mid-size businesses, serving Los Angeles County and clients worldwide, remote-first. AI does the first pass of repetitive work and a person reviews what matters. ${CONTACT_LINE} Use cases on the site are illustrative scenarios, not client case studies, and worked examples use labelled assumptions, not client results. ${ABOUT_BACKGROUND}`;

export const mdLink = (title: string, path: string, note?: string) =>
  `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;

/** Post titles are written as sentences; lists and feeds drop the full stop. */
export const listTitle = (title: string) => title.replace(/\.$/, "");

export const textResponse = (body: string) =>
  new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
