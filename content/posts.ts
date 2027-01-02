// Blog posts, rendered by app/blog/[slug]/page.tsx and listed on /blog.
// Newest first. A post reports on a published source and credits it, with
// its own opinion clearly labelled. Only use facts the source states: no
// invented numbers, names, clients or claims.

import type { ServiceSlug } from "./services";

export type PostSection = {
  /** In-page anchor, kebab-case. */
  id: string;
  title: string;
  paragraphs: string[];
};

export type PostLink = { href: string; label: string; text: string };

/**
 * The lead, section and take paragraphs and the "What this means for you"
 * points may link to a page on this site as [anchor text](/path). Only
 * internal paths starting with "/" are links; anything else stays text.
 */
export const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Copy without the link markup, as a reader sees it. */
export function plainText(text: string): string {
  return text.replace(INLINE_LINK, "$1");
}

/** A 1600 by 900 WebP under public/images/blog/. */
export type PostImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type Post = {
  slug: string;
  /** The H1, written as a sentence. */
  title: string;
  /** Page title, 60 characters or fewer. */
  seoTitle: string;
  /** Meta description, 155 characters or fewer. */
  description: string;
  author: string;
  /**
   * The service the post is about. Its page is linked under "More from the
   * blog", and the service and its use case pages list the post under
   * "From the blog".
   */
  service: ServiceSlug;
  /** ISO dates (YYYY-MM-DD). */
  datePublished: string;
  dateModified?: string;
  /** The lead paragraph under the H1. */
  lead: string;
  /** "At a glance", three short points. */
  glance: string[];
  /** The reported part of the post, in order. */
  sections: PostSection[];
  /** The author's own opinion, labelled as such on the page. */
  take: PostSection;
  /** The "What this means for you" box. */
  forYou: string[];
  /** The source the post is based on, credited and linked. */
  source: {
    publisher: string;
    title: string;
    note: string;
    links: { href: string; label: string }[];
  };
  /** Internal links under "Keep reading". */
  related: PostLink[];
  /**
   * Optional short questions and answers, shown under the post and emitted
   * as FAQPage JSON-LD. Facts only from the source; any opinion says so.
   * Not counted in the post's word count.
   */
  faqs?: { question: string; answer: string }[];
  cta: { title: string; text: string };
  /**
   * Every post has two images in the site's look: the main image under the
   * lead and one inside the body, placed right after the section with id
   * `afterSectionId`. Generated illustrations say so in the caption.
   */
  images: {
    hero: PostImage;
    inline: { afterSectionId: string; image: PostImage };
  };
};

export const POSTS: Post[] = [
  {
    slug: "ai-oversight-small-business-intern-review-checklist",
    title: "AI can reach a small business faster than the oversight to supervise it, so treat it like a very good intern and check its work.",
    seoTitle: "AI oversight for small business: check it like an intern",
    description:
      "AI can reach a small business faster than the oversight it needs. Start narrow, keep a qualified reviewer and make the tool show its work.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2027-01-02",
    dateModified: "2027-01-02",
    lead: "AI can enter a small business faster than the oversight needed to supervise it, Thomson Reuters Checkpoint News reports, so start narrow, keep a qualified person reviewing and make the tool show its work. This is not tax, legal or financial advice.",
    glance: [
      "Xero US CEO Matan Bar likens AI to \"a very good intern\" whose work you check.",
      "Start with narrow tasks such as capturing and categorizing bills, not a full tax cycle.",
      "Review means checking the records and correcting or escalating, not just clicking approve.",
    ],
    sections: [
      {
        id: "start-narrow-and-earn-trust",
        title: "Start narrow and earn trust",
        paragraphs: [
          "Owners can use AI to categorize expenses or process invoices without the compliance and risk staff larger organizations have. Matan Bar, CEO of software vendor Xero US, compares AI in 2026 to \"a very good intern\": \"It can do a lot, but you need to understand its limits and check what it delivers.\" Capturing and categorizing a bill is a task where AI can be very accurate today, he says, while \"running a full tax cycle with no human involved isn't there yet, maybe not this year and maybe never.\" The Small Business Administration recommends that companies new to AI \"start small\" and test tools before expanding use.",
        ],
      },
      {
        id: "oversight-is-more-than-approval",
        title: "Oversight is more than clicking approve",
        paragraphs: [
          "Oversight \"has to be more than someone clicking approve\", Bar says. A reviewer should understand what the system was asked to do, what it relied on and what it recommends or changes, compare the result with the underlying records, and correct or escalate.",
          "The article turns the voluntary NIST AI Risk Management Framework (Govern, Map, Measure, Manage) into four plain questions: what is the AI allowed to do, what data is it using, how will someone know when it is wrong, and what happens when it is uncertain?",
        ],
      },
      {
        id: "qualified-human-and-the-tool",
        title: "A qualified human, and the tool's part",
        paragraphs: [
          "The challenge is a qualified human in the loop, not just a human. If AI does the entry level work accountants learn from, supervisors may have done it less often themselves, the article says, citing an AICPA and CIMA discussion.",
          "Bar says a responsible tool shows how it reached a decision and on what information, and below a confidence threshold says it is not sure and brings you in. The IRS Office of Professional Responsibility's June 24 guidelines ([our post](/blog/irs-opr-ai-fees-guidance-practitioners-small-business)) say AI does not remove the duty to review and generative AI can fabricate information.",
        ],
      },
      {
        id: "ai-agents-and-limits",
        title: "AI agents and the limits on what to hand over",
        paragraphs: [
          "For AI agents, Bar says \"Control stays with the human manager.\" Agents should start in a learning mode and gain independence as trust builds.",
          "The article's list: automate narrow, repeatable work first, require review while reliability is established, escalate low-confidence results, add review as financial, tax, employment or legal consequences rise, and keep consequential decisions with a qualified person. The FTC has pursued companies over deceptive AI claims; the word \"AI\" alone is not evidence of reliability.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the source.",
        "Write a one page oversight list. For each AI task, note what it may do, what records it reads, who reviews it, and the confidence or dollar level at which it must stop and ask. A small [rules first, human checkpoint](/blog/prevent-ai-agent-failures-rules-first-human-checkpoint) plan.",
        "Start with invoice capture and categorizing, as [Xero's JAX](/blog/xero-accountable-intelligence-jax-bookkeeping) does. Keep payments, payroll and tax filing with a person, as in [AI agents and human approval](/blog/ai-agents-spending-money-trust-human-approval), and keep staff off [unapproved AI tools](/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data).",
        "That is how we approach [AI accounting](/services/ai-accounting) across the [Los Angeles area](/locations): AI sorts and proposes, a person reviews and signs.",
      ],
    },
    forYou: [
      "Small business owner: write the one page list before any new AI task, and keep payments with a person.",
      "Bookkeeper or accounting firm: give reviewers the source records and have a qualified person check entry level work.",
      "Founder or operations lead: set the confidence or dollar level at which each AI tool must stop and ask.",
    ],
    source: {
      publisher: "Thomson Reuters Checkpoint News",
      title: "As AI takes on more small business work, human accountability comes into focus",
      note: "Thomson Reuters Checkpoint News, November 2026. Matan Bar speaks as CEO of Xero US, a software vendor. We have not tested the tools mentioned. This is not tax, legal or financial advice.",
      links: [
        {
          href: "https://tax.thomsonreuters.com/news/as-ai-takes-on-more-small-business-work-human-accountability-comes-into-focus/",
          label: "Read the Thomson Reuters Checkpoint News article",
        },
      ],
    },
    related: [
      {
        href: "/blog/prevent-ai-agent-failures-rules-first-human-checkpoint",
        label: "Why AI agents fail: rules first, then a human checkpoint",
        text: "A post: rules for the clear steps, AI for judgment, and a mandatory human approval gate.",
      },
      {
        href: "/blog/xero-accountable-intelligence-jax-bookkeeping",
        label: "Xero AI bookkeeping: JAX and accountable intelligence",
        text: "A post: JAX does the first pass on bank lines and receipts, and you approve.",
      },
      {
        href: "/blog/ai-agents-spending-money-trust-human-approval",
        label: "AI agents and human approval",
        text: "A post: why people want a copilot, not an autopilot, for money decisions.",
      },
      {
        href: "/blog/irs-opr-ai-fees-guidance-practitioners-small-business",
        label: "OPR on AI and practitioner fees",
        text: "A post: the OPR plans more guidance on AI and fees, and warns about tax data in public AI tools.",
      },
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "How much should a small business let AI do in its books?",
        answer:
          "The article suggests starting with narrow, repeatable work such as capturing and categorizing bills, and requiring review while reliability is established. Bar says a full tax cycle with no human involved \"isn't there yet\". In my opinion, keep payments, payroll and tax filing with a person.",
      },
      {
        question: "What does a human in the loop actually mean?",
        answer:
          "Per the article, more than someone clicking approve. The reviewer should understand what the AI was asked to do and what it relied on, compare the result with the underlying records, and be able to correct or escalate. It should be a qualified person, not just any person.",
      },
      {
        question: "What should an owner ask an AI bookkeeping tool before trusting it?",
        answer:
          "Use the article's four questions: what is the AI allowed to do, what data is it using, how will someone know when it is wrong, and what happens when it is uncertain. Bar adds that a responsible tool shows how it reached a decision and says when it is not sure.",
      },
      {
        question: "Is there a standard for AI oversight to follow?",
        answer:
          "The NIST AI Risk Management Framework is one, and it is voluntary. It organizes AI risk around four functions: Govern, Map, Measure and Manage. This is not legal advice.",
      },
    ],
    cta: {
      title: "Want a one page oversight list for the AI in your books?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can list what each AI task may do, what it reads, who reviews it and when it must stop and ask. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-oversight-small-business-intern-review-hero.webp",
        width: 1600,
        height: 900,
        alt: "A glowing helper figure carrying a document toward a glowing ring gate on a dark background",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "oversight-is-more-than-approval",
        image: {
          src: "/images/blog/ai-oversight-small-business-intern-review-checks.webp",
          width: 1600,
          height: 900,
          alt: "Three glowing checkpoint rings standing along a path of light on a dark background",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "taxpayer-assistance-service-act-irs-modernization-small-business",
    title: "The Taxpayer Assistance and Service Act is now law, signed on December 28, 2026, with more than 60 IRS modernization and taxpayer rights provisions.",
    seoTitle: "TAS Act is now law: IRS changes for small business",
    description:
      "The TAS Act was signed into law on Dec. 28, 2026, with more than 60 IRS modernization and taxpayer rights provisions. What small businesses should know.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2027-01-01",
    dateModified: "2027-01-02",
    lead: "The Taxpayer Assistance and Service (TAS) Act was signed into law on December 28, 2026, the National Taxpayer Advocate reports. For a small business owner nothing changes overnight, but online access to IRS records and penalty reviews are set to change. This is not tax, legal or financial advice.",
    glance: [
      "President Trump signed the bipartisan TAS Act into law on December 28, 2026.",
      "Businesses get expanded electronic access to their IRS information within 36 months after enactment.",
      "Certain penalties need an individualized review and written supervisory approval before the IRS assesses them.",
    ],
    sections: [
      {
        id: "what-passed-and-where-it-sits",
        title: "What passed and where it sits",
        paragraphs: [
          "The Senate approved the TAS Act reforms by unanimous consent on a Wednesday in December 2026. Most of the package was included in H.R. 11373, the SECURE 2.0 Technical Corrections Act of 2026, a larger House bill that also incorporated S. 5944 and H.R. 8873, the Recover COVID Unemployment Fraud in Banks Act.",
          "President Trump signed it into law on December 28, 2026, the National Taxpayer Advocate says, and it has more than 60 provisions.",
        ],
      },
      {
        id: "electronic-access-and-digital-records",
        title: "Electronic access and digital records",
        paragraphs: [
          "The law aims to modernize the IRS. The advocate's blog says it requires more transparency about processing backlogs and phone wait times, better online accounts for notices and responses, broader phone callback options and more electronic processing of returns and correspondence. The AICPA has long supported such measures.",
          "Section 2103 gives the IRS 36 months after enactment to expand electronic access for business taxpayers, longer than the Senate version allowed. The earlier deadline stays for individuals, trusts and estates.",
        ],
      },
      {
        id: "penalty-review-and-refund-checks",
        title: "Penalty review and the refund-check penalties",
        paragraphs: [
          "Section 2112 requires individualized, case-specific review and written supervisory approval before the IRS assesses certain penalties, rather than simply written approval by an immediate supervisor or another official directly responsible for the decision.",
          "Section 2503 keeps the penalty for improperly endorsing or negotiating a taxpayer's refund check and raises it from $500 to $650. The Senate version would have eliminated it. Both versions create a separate penalty for preparers who misappropriate taxpayer refunds.",
        ],
      },
      {
        id: "what-the-aicpa-and-advocate-said",
        title: "What the AICPA and the taxpayer advocate said",
        paragraphs: [
          "AICPA president and CEO Mark Koziel called it \"a meaningful step toward transforming tax administration, strengthening taxpayer protections, and improving the efficiency and responsiveness of the IRS.\" The AICPA called it \"an important victory\" for taxpayers and tax professionals.",
          "National Taxpayer Advocate Erin Collins said the passage \"sends an important message to America's taxpayers: Congress recognizes that taxpayer rights matter, taxpayer service matters, and when the tax system falls short, taxpayers deserve solutions.\" Sen. Mike Crapo, the Senate Finance chairman, said it covers \"modernizing IRS services and protecting victims of fraud\".",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the source.",
        "It is law now, but the business access deadline is 36 months after enactment, so do not wait for it. Keep your records organised and digital, keep your IRS online account login working, and keep a copy of every IRS notice.",
        "Ask your preparer or bookkeeper how they would use expanded online access. Clean files help today too, from a [W-9](/blog/irs-form-w-9-transition-period-electronic-signatures) for each vendor to knowing how your preparer uses AI, as in the [OPR guidance on AI and fees](/blog/irs-opr-ai-fees-guidance-practitioners-small-business) and the [IRS Advisory Council's AI guidance](/blog/irs-advisory-council-ai-guidance-tax-preparers).",
        "That is how we approach [AI accounting](/services/ai-accounting) across the [Los Angeles area](/locations): AI can sort and flag documents, a person reviews and signs.",
      ],
    },
    forYou: [
      "Small business owner: the TAS Act is law, so keep your IRS login working and file every notice.",
      "Bookkeeper or accounting firm: plan how you would use expanded business access to IRS records once it arrives.",
      "Founder or operations lead: keep tax records digital and in one place, so a person can find them fast.",
    ],
    source: {
      publisher: "Journal of Accountancy and the National Taxpayer Advocate",
      title: "Congress approves Taxpayer Assistance and Service Act",
      note: "Journal of Accountancy (Martha Waggoner), December 2026, on the bill passing Congress. Also the National Taxpayer Advocate blog, \"A New Chapter for Taxpayers: The TAS Act Is Now Law\", on the signing on December 28, 2026. This is not tax, legal or financial advice.",
      links: [
        {
          href: "https://www.journalofaccountancy.com/news/2026/dec/congress-approves-taxpayer-assistance-and-service-act/",
          label: "Read the Journal of Accountancy report",
        },
        {
          href: "https://www.taxpayeradvocate.irs.gov/news/nta-blog/new-chapter-taxpayers-tas-act-is-now-law/",
          label: "Read the National Taxpayer Advocate blog",
        },
      ],
    },
    related: [
      {
        href: "/blog/irs-opr-ai-fees-guidance-practitioners-small-business",
        label: "OPR on AI and practitioner fees",
        text: "A post: the OPR plans more guidance on AI and fees, and warns about tax data in public AI tools.",
      },
      {
        href: "/blog/irs-form-w-9-transition-period-electronic-signatures",
        label: "IRS Form W-9 transition period and e-signatures",
        text: "A post: what Announcement 2026-20 changes for businesses that collect W-9s.",
      },
      {
        href: "/blog/irs-advisory-council-ai-guidance-tax-preparers",
        label: "IRS AI guidance for tax preparers",
        text: "A post: the IRS Advisory Council asks for broader AI guidance and flags an AI vendor and data security gap.",
      },
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "Is the TAS Act law yet?",
        answer:
          "Yes. President Trump signed it into law on December 28, 2026, according to the National Taxpayer Advocate.",
      },
      {
        question: "What does the TAS Act change for small businesses?",
        answer:
          "It has more than 60 provisions to modernize the IRS and strengthen taxpayer rights. For businesses, it expands electronic access to their IRS information, requires individualized review and written supervisory approval before certain penalties, and raises the refund-check endorsement penalty from $500 to $650. This is not tax or legal advice.",
      },
      {
        question: "When will businesses get expanded electronic access to IRS information?",
        answer:
          "Section 2103 gives the IRS 36 months after enactment for business taxpayers. The earlier deadline in the Senate version stays for individuals, trusts and estates.",
      },
      {
        question: "Does it change what I should do with my records now?",
        answer:
          "Nothing in it applies overnight. In my opinion, keep records organised and digital, keep your IRS online account login working, keep copies of IRS notices, and ask your preparer or bookkeeper how they would use expanded access.",
      },
    ],
    cta: {
      title: "Want your tax records organised, with a person signing off?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at where your records and IRS notices live today, what AI could sort and flag, and who reviews it. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/taxpayer-assistance-service-act-irs-modernization-hero.webp",
        width: 1600,
        height: 900,
        alt: "A glowing doorway on a dark shore with a path of light leading toward a softly lit shield under an aurora",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "electronic-access-and-digital-records",
        image: {
          src: "/images/blog/taxpayer-assistance-service-act-irs-modernization-digital.webp",
          width: 1600,
          height: 900,
          alt: "Paper document sheets turning into a stream of light that flows into a tidy glowing folder cube on a dark background",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "irs-opr-ai-fees-guidance-practitioners-small-business",
    title: "The IRS Office of Professional Responsibility says more guidance on AI and practitioner fees is coming, and it is not telling preparers to cut fees.",
    seoTitle: "IRS OPR plans more guidance on AI and tax preparer fees",
    description:
      "The IRS OPR plans more guidance on AI and practitioner fees, and says preparers need not cut fees because AI saves time. What it means if you hire one.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-31",
    dateModified: "2026-12-31",
    lead: "The IRS Office of Professional Responsibility (OPR) will issue more guidance on AI and practitioner fees in the coming months, and its director says it is not asking preparers to cut fees simply because AI saves time, the Journal of Accountancy reports. If you hire a preparer or CPA, nothing changes yet. This is not tax, legal or financial advice.",
    glance: [
      "The OPR director said more guidance on AI and fees is due in the next couple of months.",
      "The OPR is not suggesting practitioners must cut fees simply because AI makes some tasks faster, he said.",
      "The session also urged caution before entering tax return information into public AI tools.",
    ],
    sections: [
      {
        id: "what-opr-said-about-fees",
        title: "What the OPR said about fees",
        paragraphs: [
          "The OPR will issue additional guidance on AI and practitioner fees after several organizations, including the AICPA, raised concerns about language in earlier guidance. Director Thomas Curtin said so at the National Tax Conference, noting he spoke in a personal capacity and not on behalf of the IRS.",
          "He said the OPR was \"not suggesting that practitioners must reduce fees simply because AI allows you to complete certain tasks more effectively.\" The guidance is meant to address transparency and unconscionable fee concerns. He compared AI to earlier tools such as tax software and document scanning, and said \"they're just guidelines\", not new authority.",
        ],
      },
      {
        id: "june-alert-aicpa-objection",
        title: "The June alert and the AICPA objection",
        paragraphs: [
          "The June 2026 alert, Issue Number 2026-19, cited the Treasury Circular 230 prohibition on charging unconscionable fees. It said practitioners using generative AI should pass along efficiencies through billing practices that reflect reduced research and drafting time.",
          "In September the AICPA told the OPR that this language does not appear to allow a value-pricing model and overlooks the costs and risks of implementing the technology.",
        ],
      },
      {
        id: "the-cost-side",
        title: "The cost side, from a firm partner",
        paragraphs: [
          "Ryan Corcoran, a partner at RSM, said AI economics are more complicated than time saved, because firms keep paying implementation, governance, security and training costs. \"What time savings? It's just more volume.\" Still, he appreciated the guidance as \"not very heavy-handed\".",
        ],
      },
      {
        id: "data-and-client-ai-work",
        title: "Your data, and AI work clients bring in",
        paragraphs: [
          "The session warned taxpayers and practitioners to be cautious about entering tax return information into public AI tools, because of confidentiality and Sec. 7216 concerns. Curtin said AI is not a \"person\" under Circular 230, so practitioners cannot rely on AI-generated work the way they can rely on another professional's.",
          "Corcoran raised \"shadow AI\", employees using unapproved tools. Many practitioners now receive AI-generated tax analyses from clients, which they must review with the same professional judgment they apply to other client-provided information.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "Fees are between you and your preparer. This rule is about practitioners, not owners, and the final guidance is not out yet, so do not assume your fee will fall or rise.",
        "What you can do today: ask your preparer or CPA how they use AI on your return, and whether your data goes into a public tool or an approved one, the vendor question the [IRS Advisory Council](/blog/irs-advisory-council-ai-guidance-tax-preparers) raised. Do not paste your own tax or bank records into a public AI tool, and watch for staff using [unapproved AI tools](/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data).",
        "If you bring an AI-written tax summary to your preparer, say so. They must still review it. Clean records, such as a [W-9](/blog/irs-form-w-9-transition-period-electronic-signatures) on file for each vendor, make that review easier.",
        "It is how we approach [AI accounting](/services/ai-accounting) across the [Los Angeles area](/locations): AI can sort and flag, a person signs.",
      ],
    },
    forYou: [
      "Small business owner: ask your preparer how AI touches your return and where your data goes.",
      "Bookkeeper or accounting firm: list the AI tools staff use, and review client AI summaries like any client document.",
      "Founder or operations lead: keep tax and bank records out of public AI tools, and say when a summary came from AI.",
    ],
    source: {
      publisher: "Journal of Accountancy",
      title: "IRS official signals additional guidance on AI, practitioner fees",
      note: "Journal of Accountancy (Martha Waggoner), November 2026, reporting remarks at the National Tax Conference. Curtin spoke in a personal capacity, not on behalf of the IRS. Also OPR Issue Number 2026-19 (June 2026) and the Journal of Accountancy report on the AICPA response (September 2026). This is not tax, legal or financial advice.",
      links: [
        {
          href: "https://www.journalofaccountancy.com/news/2026/nov/irs-official-signals-additional-guidance-on-ai-practitioner-fees/",
          label: "Read the Journal of Accountancy report",
        },
        {
          href: "https://www.irs.gov/pub/opr-taxpros/issue-number-2026-19-introductory-guidelines-for-responsible-ai-use-in-federal-tax-practice.pdf",
          label: "Read OPR Issue Number 2026-19 (PDF)",
        },
        {
          href: "https://www.journalofaccountancy.com/news/2026/sep/aicpa-seeks-irs-clarity-on-ai-guidelines-cpa-fees/",
          label: "Read the report on the AICPA response",
        },
      ],
    },
    related: [
      {
        href: "/blog/irs-advisory-council-ai-guidance-tax-preparers",
        label: "IRS AI guidance for tax preparers",
        text: "A post: the IRS Advisory Council asks for broader AI guidance and flags an AI vendor and data security gap.",
      },
      {
        href: "/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data",
        label: "Employees using unapproved AI tools",
        text: "A post: how a small business can keep bookkeeping data out of personal AI tools.",
      },
      {
        href: "/blog/irs-form-w-9-transition-period-electronic-signatures",
        label: "IRS Form W-9 transition period and e-signatures",
        text: "A post: what Announcement 2026-20 changes for businesses that collect W-9s.",
      },
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/taxpayer-assistance-service-act-irs-modernization-small-business",
        label: "The TAS Act is now law",
        text: "A post: more than 60 IRS modernization and taxpayer rights provisions, signed into law on December 28, 2026.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "Is the IRS OPR requiring tax preparers to cut fees because of AI?",
        answer:
          "No. The OPR director said the office is not suggesting practitioners must reduce fees simply because AI lets them complete certain tasks more effectively. More guidance on AI and fees is expected in the coming months, so the final wording is not out yet.",
      },
      {
        question: "Is the OPR guidance on AI a law?",
        answer:
          "No. The OPR director called it \"just guidelines\", not new authority. The June 2026 alert does point to an existing rule, the Circular 230 prohibition on unconscionable fees. This is not tax or legal advice.",
      },
      {
        question: "Can I put my tax records into ChatGPT?",
        answer:
          "The session urged taxpayers and practitioners to be cautious about entering tax return information into public AI tools, because of confidentiality and Sec. 7216 concerns. In my opinion, keep tax and bank records out of public AI tools. This is not tax or legal advice.",
      },
      {
        question: "Should I ask my CPA if they use AI?",
        answer:
          "In my opinion, yes. Ask how AI is used on your return and whether your data goes into a public tool or an approved one. Per the session, AI is not a \"person\" under Circular 230, so your CPA cannot rely on AI work the way they would on another professional's.",
      },
    ],
    cta: {
      title: "Want AI in your books with a person signing off?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at which AI tools touch your financial records, where the data goes, and who reviews the result. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/irs-opr-ai-guidance-practitioner-fees-hero.webp",
        width: 1600,
        height: 900,
        alt: "A glowing balance scale held level, with a circuit cube on one pan and a coin on the other, above dark water under an aurora",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "data-and-client-ai-work",
        image: {
          src: "/images/blog/irs-opr-ai-guidance-practitioner-fees-person.webp",
          width: 1600,
          height: 900,
          alt: "A faceless glowing silhouette behind a frosted glass panel, with a separate glowing orb resting beside the panel, on a dark shore under an aurora",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "ai-assistant-settings-custom-instructions-memory-connectors-sso",
    title: "Custom instructions, memory, connectors and single sign-on are the AI settings to know, a Journal of Accountancy Q&A says.",
    seoTitle: "Four AI settings to check in Claude, ChatGPT and Copilot",
    description:
      "A Journal of Accountancy Q&A explains four settings in Claude, ChatGPT and Copilot: custom instructions, memory, connectors and single sign-on.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    lead: "Check four settings in Claude, ChatGPT or Copilot: custom instructions, memory, connectors and, at organization level, single sign-on, according to a Tech Q&A in the December 2026 Journal of Accountancy. This is not legal or financial advice.",
    glance: [
      "Custom instructions give the AI a baseline: who you are, how to answer, its role and your defaults.",
      "Review what memory has stored, and check what each connector can read or write.",
      "Single sign-on is set at organization level and is best set up by an IT professional.",
    ],
    sections: [
      {
        id: "custom-instructions",
        title: "Custom instructions: the baseline",
        paragraphs: [
          "The Q&A answers a reader asking which settings make generative AI software work better. The author, Wesley Hartman, founder of Automata Practice Development, mainly uses Claude, also holds ChatGPT and Microsoft Copilot licenses, and shows where each setting lives. Users control most; one is organization level.",
          "Custom instructions are the baseline the AI works from. In Claude they are \"Instructions for Claude\" under Settings, General; in ChatGPT, \"Custom Instructions\" under Personalization; in Copilot, Chat Settings, Personalization, \"Edit Instructions\".",
          "His example has four parts: biography (who you are and what you do), responding (for example short and direct), role (guiding, redirecting, sanity checking or executing, by task) and defaults, such as pros, cons and a recommendation when giving options, and clarifying questions instead of guessing.",
        ],
      },
      {
        id: "memory",
        title: "Memory: skim it, then correct it",
        paragraphs: [
          "Claude summarizes what it learns from your interactions into memory, such as your business, staff and projects. The author suggests skimming it for what to add or remove, asking the AI to update it, then checking again. Claude: Settings, Capabilities, View and manage memory. ChatGPT: Personalize, Memory Summary. Copilot: Chat Settings, Personalize.",
        ],
      },
      {
        id: "connectors",
        title: "Connectors: what the AI can read and write",
        paragraphs: [
          "Connectors link the AI to tools such as Outlook, Teams, SharePoint, Gmail, Drive and CRMs, so it can request and enter data there. What it can do depends on the app publisher: the Microsoft connector only searches, while a CRM like Pipedrive can create contacts.",
          "The author installs connectors only from trusted vendors and checks that the vendor's own website publishes the connector. ChatGPT calls them apps (Plugins directory); Copilot calls them Sources (Chat Settings, Sources).",
        ],
      },
      {
        id: "single-sign-on",
        title: "Single sign-on: the organization-level setting",
        paragraphs: [
          "Single sign-on (SSO) ties staff logins to their Microsoft credentials: convenient, and more importantly governance, because you control access to your organization's AI accounts. Setup (domain verification, identity provider configuration in Claude, Microsoft Entra, Google Workspace and others) is best left to an IT professional. ChatGPT: Settings, Identity and Access. Copilot, a Microsoft product, has it built in.",
          "The author's closing view: these are baselines practitioners should know and use in every generative AI implementation.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the source.",
        "The settings that matter most for a small business are the ones that carry your books' data. Before asking bookkeeping questions, check what memory holds about clients and vendors.",
        "Add a connector only when you know who can use it and what it can write, and keep an approval step as in [QuickBooks in Claude](/blog/quickbooks-in-claude-ledger-access-approval) and a person signing off, as in [rules first, then a human checkpoint](/blog/prevent-ai-agent-failures-rules-first-human-checkpoint).",
        "Do not paste bank or payroll data into a personal account the business does not control. One business login per tool beats five personal ones, and closes the gap behind [unapproved AI tools](/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data). Keep a one line note of which tool connects to what, a small [AI agent register](/blog/ai-agent-register-pwc-bricker-digital-workforce-ledger).",
        "It is how we approach [AI accounting](/services/ai-accounting) across the [Los Angeles area](/locations): business accounts, known connections, a person approves.",
      ],
    },
    forYou: [
      "Small business owner: check each AI tool's memory for client or vendor details that do not belong there.",
      "Bookkeeper or accounting firm: write custom instructions for client work; keep bank and payroll data in business accounts.",
      "Founder or operations lead: list which tool is connected to what, and ask IT whether single sign-on fits.",
    ],
    source: {
      publisher: "Journal of Accountancy",
      title: "Settings to optimize Claude, ChatGPT, and Copilot AI",
      note: "Journal of Accountancy, December 2026 issue. A Tech Q&A by Wesley Hartman, founder of Automata Practice Development. We have not tested these products for this post. This is not legal or financial advice.",
      links: [
        {
          href: "https://www.journalofaccountancy.com/issues/2026/dec/settings-to-optimize-claude-chatgpt-and-copilot-ai/",
          label: "Read the Journal of Accountancy Q&A",
        },
      ],
    },
    related: [
      {
        href: "/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data",
        label: "Employees using unapproved AI tools",
        text: "A post: how a small business can keep bookkeeping data out of personal AI tools.",
      },
      {
        href: "/blog/ai-agent-register-pwc-bricker-digital-workforce-ledger",
        label: "An AI agent register for your business",
        text: "A post: PwC's Wes Bricker proposes a ledger of AI agents, with an owner, limits and cost for each.",
      },
      {
        href: "/blog/quickbooks-in-claude-ledger-access-approval",
        label: "QuickBooks in Claude",
        text: "A post: ledger read and write access, with the owner approving changes before they are saved.",
      },
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "Which settings should I check in an AI tool?",
        answer:
          "Start with custom instructions, memory and connectors, which each user controls, and single sign-on, which is set for the whole organization. The Journal of Accountancy Q&A shows where each lives in Claude, ChatGPT and Copilot.",
      },
      {
        question: "What is a connector?",
        answer:
          "A link between the AI and an outside tool such as Outlook, Gmail, Drive or a CRM, so it can request data from that app and enter data into it. What it can do depends on what the app publisher allows. ChatGPT calls them apps and Copilot calls them Sources.",
      },
      {
        question: "Why does AI memory matter for bookkeeping?",
        answer:
          "Memory summarizes what the AI has learned from your chats, such as your business, staff and projects, and it shapes later answers. In my opinion, check what it holds about clients and vendors before asking bookkeeping questions. This is not legal or financial advice.",
      },
      {
        question: "Does a small business need single sign-on?",
        answer:
          "The Q&A presents it as governance: it ties staff logins to their Microsoft credentials so you control access to AI accounts. Setup involves domain verification and identity provider configuration, best handled by an IT professional. In my opinion, at minimum use one business login per tool.",
      },
    ],
    cta: {
      title: "Want your AI tools set up around your books?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can go through your AI tools' memory, connectors and logins, and decide what each one should be allowed to touch. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-assistant-settings-custom-instructions-memory-hero.webp",
        width: 1600,
        height: 900,
        alt: "A dark control panel with three glowing sliders and a large button, beside a row of coloured cubes with one cube lifted above the rest, under an aurora",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "connectors",
        image: {
          src: "/images/blog/ai-assistant-settings-custom-instructions-memory-access.webp",
          width: 1600,
          height: 900,
          alt: "A glowing doorway of light with a ring key at its centre, linked by thin lines to three small orbs, on a dark shore under an aurora",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "prevent-ai-agent-failures-rules-first-human-checkpoint",
    title: "AI agents in finance fail more often from weak design and controls than from flawed technology, a Journal of Accountancy feature says.",
    seoTitle: "Why AI agents fail: rules first, then a human checkpoint",
    description:
      "A Journal of Accountancy feature says AI agents fail from weak design and controls, not the technology. Rules first, a human checkpoint, and what it means.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-29",
    dateModified: "2026-12-29",
    lead: "AI agents in finance are more likely to fail because design, controls and governance lack rigor than because the technology is flawed, according to a feature in the December 2026 Journal of Accountancy. This is not legal or financial advice.",
    glance: [
      "The author says agentic AI fails mostly from weak design, controls and governance, not flawed technology.",
      "Use rules for steps with clear criteria, and AI only where judgment is needed.",
      "Any step with financial statement impact needs a mandatory human approval gate.",
    ],
    sections: [
      {
        id: "why-errors-hide",
        title: "Why AI agent errors are hard to see",
        paragraphs: [
          "The author, who says they have designed and built AI agents for large U.S. financial services organizations, warns that outputs can look complete and correct yet hide errors rooted in bad data, flawed logic, a misconfigured prompt or a hallucination, which can go undetected until an audit or regulatory review.",
          "The example: an agent that finds and fixes accounts in a chart of accounts that were never connected to the reporting structure. If it misclassifies accounts, errors can flow silently through several reporting cycles before surfacing in a regulatory filing or audit.",
        ],
      },
      {
        id: "rules-or-ai",
        title: "Deciding rules or AI, one step at a time",
        paragraphs: [
          "Map the current process in full, then ask of each step whether the outcome is rules-based. If someone with the right knowledge would reach the same conclusion from the same inputs every time, and the criteria can be written as clear rules, rules-based automation is usually the better choice: more reliable, easier to audit and more transparent.",
          "Where a step needs interpretation, judgment or applying guidance to new situations, AI can add value. A third category is pattern-based matching, where a model learns from past examples. The author calls this the step-level AI integration logic (SAIL) framework.",
        ],
      },
      {
        id: "staged-reconciliation",
        title: "The staged reconciliation example",
        paragraphs: [
          "The article walks through a reconciliation across a bank platform, a subledger and the general ledger. The early stages, comparing aggregate balances, finding the periods driving variances and matching records, use rules.",
          "Then comes a mandatory human checkpoint: a qualified reviewer evaluates the exceptions and explicitly approves moving on, and the agent cannot advance without it. Only then does AI analyze transaction-level data to explain each variance, with a root cause summary, evidence and a confidence indicator meant for triage, not decisions. After sign-off, the output is archived as an auditable record.",
        ],
      },
      {
        id: "after-launch",
        title: "Keeping agents current after launch",
        paragraphs: [
          "Guidance changes, and an agent that is not kept current can give wrong results. The author suggests a central registry of deployed agents (prompts, retrieval content, guidance and model versions, last-updated dates), version control, automatic run logs and human review before any change is acted on.",
          "Accountability stays with the finance professionals who approve the agent's use. The article is written for large, regulated organizations and says nothing directly about small businesses.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the source.",
        "A small business can use this without any framework. Before using AI for bank matching, list the steps. Matching an amount and a date is a rule, so let a rule do it. Save AI for the odd items that need reading and judgment, as our [comparison of AI, rules and manual reconciliation](/use-cases/ai-vs-rules-vs-manual-bank-reconciliation) explains.",
        "Put one person's sign-off between the AI's suggestions and anything posted to the books, as in our post on [AI agents and human approval](/blog/ai-agents-spending-money-trust-human-approval). Note which tool and settings produced which entries, a small [AI agent register](/blog/ai-agent-register-pwc-bricker-digital-workforce-ledger), and count review time in [what the tool costs](/blog/ai-spending-over-budget-capgemini-ai-yield-small-business).",
        "It is how we approach [AI bank reconciliation](/use-cases/automated-bank-reconciliation) and [AI accounting](/services/ai-accounting) across the [Los Angeles area](/locations): rules first, AI for the rest, a person approves.",
      ],
    },
    forYou: [
      "Small business owner: list which matching steps are simple rules, and who signs off.",
      "Bookkeeper or accounting firm: put a review step between AI suggestions and client books.",
      "Founder or operations lead: when a tool or its settings change, note the date and what changed.",
    ],
    source: {
      publisher: "Journal of Accountancy",
      title: "What CPAs can do to prevent AI agents from failing",
      note: "Journal of Accountancy, December 2026 issue. A feature by an author who says they have designed and built AI agents for large U.S. financial services organizations, written for finance professionals in large, regulated organizations. This is not legal or financial advice.",
      links: [
        {
          href: "https://www.journalofaccountancy.com/issues/2026/dec/what-cpas-can-do-to-prevent-ai-agents-from-failing/",
          label: "Read the Journal of Accountancy article",
        },
      ],
    },
    related: [
      {
        href: "/use-cases/automated-bank-reconciliation",
        label: "AI bank reconciliation: how it works",
        text: "A use case: rules and AI propose matches, a person reviews the exceptions and signs off.",
      },
      {
        href: "/use-cases/ai-vs-rules-vs-manual-bank-reconciliation",
        label: "AI vs rules vs manual reconciliation",
        text: "A fair comparison, including when not to use AI.",
      },
      {
        href: "/blog/ai-agent-register-pwc-bricker-digital-workforce-ledger",
        label: "An AI agent register for your business",
        text: "A post: PwC's Wes Bricker proposes a ledger of AI agents, with an owner, limits and cost for each.",
      },
      {
        href: "/blog/ai-agents-spending-money-trust-human-approval",
        label: "AI agents and human approval",
        text: "A post: why people want a copilot, not an autopilot, for money decisions.",
      },
      {
        href: "/blog/ai-assistant-settings-custom-instructions-memory-connectors-sso",
        label: "Four AI assistant settings to check",
        text: "A post: custom instructions, memory, connectors and single sign-on in Claude, ChatGPT and Copilot.",
      },
      {
        href: "/blog/ai-oversight-small-business-intern-review-checklist",
        label: "AI oversight for small business",
        text: "A post: treat AI like a very good intern, start narrow and keep a qualified person reviewing.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "Should AI or rules do bank reconciliation?",
        answer:
          "Usually both. The Journal of Accountancy feature suggests rules for steps that can be written as clear criteria, such as matching records, and AI only where interpretation is needed, such as explaining why a variance exists. A qualified person approves the exceptions before the AI analysis starts.",
      },
      {
        question: "What is a human checkpoint in an AI workflow?",
        answer:
          "In the article's example, it is a mandatory step where a qualified reviewer evaluates the exceptions and explicitly approves moving on. The agent cannot advance without that approval.",
      },
      {
        question: "Why do AI agents fail?",
        answer:
          "According to the article, mostly because design decisions, controls and governance are not developed with enough rigor, not because the technology is flawed. The errors can look correct and go unnoticed until an audit or regulatory review.",
      },
      {
        question: "Does this apply to small businesses?",
        answer:
          "The article is written for large, regulated organizations and says nothing directly about small businesses. In my opinion the core idea scales down: rules for the simple matches, AI for the odd items, and one person's sign-off before anything is posted. This is not legal or financial advice.",
      },
    ],
    cta: {
      title: "Want a reconciliation setup that puts rules first?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can list the steps in your bank matching, which ones a rule can handle, and where a person should approve. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-agents-fail-rules-first-human-checkpoint-hero.webp",
        width: 1600,
        height: 900,
        alt: "A glowing translucent archway standing across a path of small coloured cubes that leads toward a bright orb, on a dark background",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "staged-reconciliation",
        image: {
          src: "/images/blog/ai-agents-fail-rules-first-human-checkpoint-stages.webp",
          width: 1600,
          height: 900,
          alt: "Three translucent platforms rising like steps, rows of small cubes on the first two and a glowing arc between the second and third, on a dark background",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "ai-spending-over-budget-capgemini-ai-yield-small-business",
    title: "Most large companies spent more on AI than planned, and many do not track the full cost, a Capgemini survey finds.",
    seoTitle: "AI spending over budget: Capgemini survey on AI Yield",
    description:
      "A Capgemini survey reported by the Journal of Accountancy finds most large companies overspent on AI and many miss its full cost. Lessons for small firms.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-28",
    dateModified: "2026-12-28",
    lead: "Most large companies spent more on AI than they expected last year, and many do not track what it really costs, according to Capgemini's annual survey reported by the Journal of Accountancy. This is not legal or financial advice.",
    glance: [
      "About three in five executives said AI spending was significantly higher than expected in the past year.",
      "60% said their organizations do not fully track both direct and indirect AI costs.",
      "The survey covers companies with revenues above $1 billion, not small businesses.",
    ],
    sections: [
      {
        id: "what-the-survey-found",
        title: "What the survey found",
        paragraphs: [
          "About three in five executives said AI spending was significantly higher than expected in the past year. Among the 59% reporting significant overspending, spending was on average 24% above expectations, and about one in five (21%) overshot their AI budget by more than 30%.",
          "Only 56% are fully confident they can forecast how AI costs will evolve. 53% are concerned about the overall financial cost of AI, up from 45% a year ago.",
        ],
      },
      {
        id: "what-is-not-tracked",
        title: "What is not being tracked, and AI Yield",
        paragraphs: [
          "60% said their organizations are not fully tracking both direct and indirect AI costs, and half said AI spending is approved without adequate visibility into the full cost.",
          "80% said they are not calculating what Capgemini calls AI Yield: the verified business value generated by AI minus the full cost of achieving it.",
          "Volker Darius, CEO of Capgemini Invent, said in the company's news release that organizations need to measure cost, quality and business value together, use the most appropriate model for each task, and account for the human oversight needed to deliver outcomes safely.",
        ],
      },
      {
        id: "five-steps",
        title: "The five steps Capgemini recommends",
        paragraphs: [
          "Measure the full cost and value of every AI outcome. Strengthen governance to prevent AI costs from skyrocketing. Engineer AI workflows for cost, quality and reliability. Adopt a comprehensive strategy to optimize AI Yield. Promote a culture of responsible experimentation and value realization among the workforce.",
        ],
      },
      {
        id: "who-was-surveyed",
        title: "Who was surveyed, and why that matters",
        paragraphs: [
          "Capgemini surveyed 500 high-ranking executives in 10 countries at organizations with annual revenues above $1 billion. These are very large companies, so the survey says nothing directly about small businesses. Capgemini also sells consulting services, so read it as a vendor survey.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the source.",
        "A small business has the same blind spot at a smaller scale. AI costs hide in seat licences, per-use charges, add-on tiers inside software you already own, and the time a person spends checking the output. None of that shows up as one line called AI.",
        "A simple fix: one monthly line per tool. What we pay, who uses it, what hours it saved by our own honest estimate, what review time it costs, and keep or cancel. \"Worth it\" means value minus full cost, the same idea as AI Yield without the jargon. It fits next to an [AI agent register](/blog/ai-agent-register-pwc-bricker-digital-workforce-ledger), and it also surfaces [unapproved AI tools](/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data) paid for on someone's card.",
        "Count the review time honestly. A person checking the work is part of the cost, and in my view worth paying for, as in our post on [AI agents and human approval](/blog/ai-agents-spending-money-trust-human-approval). It is how we approach [AI accounting](/services/ai-accounting) across the [Los Angeles area](/locations): AI prepares, a person approves.",
      ],
    },
    forYou: [
      "Small business owner: list every AI tool you pay for, including add-ons inside existing software, and review it monthly.",
      "Bookkeeper or accounting firm: tag AI charges in client books so the full cost is visible in one place.",
      "Founder or operations lead: before approving a new AI tool, write down what value you expect and who will review its output.",
    ],
    source: {
      publisher: "Journal of Accountancy",
      title: "Most large companies exceed AI budgets amid struggles to forecast costs",
      note: "Journal of Accountancy, November 2026, reporting Capgemini's annual survey of 500 executives at organizations with revenues above $1 billion. Capgemini is a consulting firm that sells consulting services. This is not legal or financial advice.",
      links: [
        {
          href: "https://www.journalofaccountancy.com/news/2026/nov/most-large-companies-exceed-ai-budgets-amid-struggles-to-forecast-costs/",
          label: "Read the Journal of Accountancy report",
        },
      ],
    },
    related: [
      {
        href: "/blog/ai-agent-register-pwc-bricker-digital-workforce-ledger",
        label: "An AI agent register for your business",
        text: "A post: PwC's Wes Bricker proposes a ledger of AI agents, with an owner, limits and cost for each.",
      },
      {
        href: "/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data",
        label: "Employees using unapproved AI tools",
        text: "A post: how a small business can keep bookkeeping data out of personal AI tools.",
      },
      {
        href: "/blog/ai-agents-spending-money-trust-human-approval",
        label: "AI agents and human approval",
        text: "A post: why people want a copilot, not an autopilot, for money decisions.",
      },
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/prevent-ai-agent-failures-rules-first-human-checkpoint",
        label: "Why AI agents fail: rules first, then a checkpoint",
        text: "A post: a Journal of Accountancy feature on rules where they work, AI where they fall short, and a person who approves.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is AI Yield?",
        answer:
          "AI Yield is Capgemini's term for the verified business value generated by AI minus the full cost of achieving it. In its survey, 80% of executives said their organizations are not calculating it.",
      },
      {
        question: "Why do AI projects go over budget?",
        answer:
          "The survey does not give one cause, but 60% of executives said they do not fully track direct and indirect AI costs, and half said spending is approved without adequate visibility into the full cost. Only 56% are fully confident they can forecast how AI costs will evolve.",
      },
      {
        question: "How should a small business track AI costs?",
        answer:
          "In my opinion, keep one monthly line per AI tool: what you pay, who uses it, the hours it saved by your own honest estimate, the review time it costs, and whether to keep or cancel it. Include add-ons inside software you already own. This is not legal or financial advice.",
      },
      {
        question: "Does this survey apply to small businesses?",
        answer:
          "Not directly. Capgemini surveyed 500 executives at organizations with annual revenues above $1 billion. The idea of measuring value against full cost still applies at any size, in my opinion.",
      },
    ],
    cta: {
      title: "Want to know what your AI tools really cost?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can list the AI tools you pay for, what each costs including review time, and which ones earn their place. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-spending-over-budget-ai-yield-hero.webp",
        width: 1600,
        height: 900,
        alt: "A glowing translucent balance scale with coins of light on one side and a single sphere on the other, on a dark background",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "five-steps",
        image: {
          src: "/images/blog/ai-spending-over-budget-ai-yield-costs.webp",
          width: 1600,
          height: 900,
          alt: "Five translucent rings linked in a chain leading toward one bright point of light, on a dark background",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "ai-agent-register-pwc-bricker-digital-workforce-ledger",
    title: "PwC's Wes Bricker says companies are onboarding AI agents nobody keeps a ledger for, and proposes an agent register.",
    seoTitle: "AI agent register: PwC's Wes Bricker on a missing ledger",
    description:
      "PwC's Wes Bricker says AI agents arrive with no count, owner, approval limit or unit cost, and proposes an agent register. What it means for small firms.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-27",
    dateModified: "2026-12-27",
    lead: "In a speech excerpted in the Journal of Accountancy, PwC's Wes Bricker says organizations are onboarding AI agents almost no one keeps a ledger for, and proposes an agent register. This is not legal or financial advice.",
    glance: [
      "Bricker says most organizations have no count of their AI agents, no named owners, no approval limits and no unit cost.",
      "He proposes a register of every agent that can act: owner, authority, cost and record of action.",
      "The speech is about large organizations and standard setters, not a rule for small businesses.",
    ],
    sections: [
      {
        id: "the-gap",
        title: "The gap: a workforce with no ledger",
        paragraphs: [
          "Wes Bricker, Global Vice Chair and Global Chief Risk and Regulatory Officer at PwC, spoke in November at the World Congress of Accountants in Seoul. His claim: organizations are onboarding a workforce almost none keep a ledger for.",
          "He cites figures we have not verified: 79% of senior executives say AI agents are already being adopted in their companies, and 23% of organizations have scaled agents in at least one function. Gartner, he says, expects about 40% of enterprise applications to ship with task-specific agents by the end of 2026, up from under 5% a year earlier. Most will arrive inside software already owned, switched on by a vendor release note.",
          "One example: a procurement agent releasing payment inside a tolerance nobody re-approved in 18 months. Most agents act under a human's credentials, so that person's limit applies, and segregation of duties can collapse into one account that prepares, reviews and posts.",
        ],
      },
      {
        id: "the-register",
        title: "Four questions and a seven field register",
        paragraphs: [
          "His four questions: how many AI agents do you have, who is accountable for each, what is each allowed to approve, and what does each cost to run.",
          "The register might have seven fields: identifier, accountable owner, authority, relationships, cost of use, lifecycle and record of action. He says this maps to what accountants already have, such as the delegation of authority matrix, chart of accounts and audit trail.",
        ],
      },
      {
        id: "three-layers",
        title: "Three layers: record, reporting, assurance",
        paragraphs: [
          "The register is the record, the first of three layers. Reporting is what travels outward when dependence is material. Assurance is independent evidence that the record is complete and the controls work.",
        ],
      },
      {
        id: "what-he-asks",
        title: "What he asks of CFOs, controllers and risk officers",
        paragraphs: [
          "CFOs: put agent run cost beside people cost, with a business case, unit cost and named owner per agent. Controllers: give agents their own identity, not a borrowed human credential, and re-run segregation of duties with agents as actors. Chief risk officers: put agents on the risk register and rehearse the shutdown, who can switch an agent off and how long it takes.",
          "Assurance, he says, is an opinion on whether an organization knows what its agents are doing, not on whether a model is good.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the source.",
        "A small business does not need a global standard, but the four questions scale down to a one page list in a shared document. For each AI tool that can act, not just chat: who owns it, what it may do without a person approving (send email, pay a bill, post to the books), its monthly cost and its last review. Give it its own login, not the owner's, where possible, and know how to switch it off.",
        "See also our posts on [unapproved AI tools](/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data), the [SEC chief accountant on human oversight](/blog/sec-chief-accountant-ai-financial-reporting-human-oversight) and [AI agents and human approval](/blog/ai-agents-spending-money-trust-human-approval). It is how we approach [AI accounting](/services/ai-accounting) across the [Los Angeles area](/locations): AI prepares, a person approves.",
      ],
    },
    forYou: [
      "Small business owner: list each AI tool that can act, its owner, what it may do alone, its cost and a review date.",
      "Bookkeeper or accounting firm: check which client tools post or pay under a person's login.",
      "Founder or operations lead: when a vendor switches on an agent feature, add it to the list.",
    ],
    source: {
      publisher: "Journal of Accountancy",
      title: "A ledger for the digital workforce",
      note: "Journal of Accountancy, December 2026 issue. A lightly edited excerpt of a speech by Wes Bricker of PwC at the World Congress of Accountants in Seoul in November. The figures are as cited in the speech. This is not legal or financial advice.",
      links: [
        {
          href: "https://www.journalofaccountancy.com/issues/2026/dec/a-ledger-for-the-digital-workforce/",
          label: "Read the Journal of Accountancy article",
        },
      ],
    },
    related: [
      {
        href: "/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data",
        label: "Employees using unapproved AI tools",
        text: "A post: how a small business can keep bookkeeping data out of personal AI tools.",
      },
      {
        href: "/blog/ai-agents-spending-money-trust-human-approval",
        label: "AI agents and human approval",
        text: "A post: why people want a copilot, not an autopilot, for money decisions.",
      },
      {
        href: "/blog/sec-chief-accountant-ai-financial-reporting-human-oversight",
        label: "SEC chief accountant on AI and oversight",
        text: "A post: human oversight of AI in financial reporting.",
      },
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/ai-spending-over-budget-capgemini-ai-yield-small-business",
        label: "AI spending over budget and AI Yield",
        text: "A post: a Capgemini survey finds most large companies overspent on AI and many miss the full cost.",
      },
      {
        href: "/blog/prevent-ai-agent-failures-rules-first-human-checkpoint",
        label: "Why AI agents fail: rules first, then a checkpoint",
        text: "A post: a Journal of Accountancy feature on rules where they work, AI where they fall short, and a person who approves.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is an AI agent register?",
        answer:
          "In Wes Bricker's proposal, it is a register of every AI agent with authority to act, much like an employee record. He suggests fields such as an identifier, accountable owner, authority, relationships, cost of use, lifecycle and a record of action.",
      },
      {
        question: "Why does an AI agent need an accountable owner?",
        answer:
          "Bricker notes that most agents act under a human's credentials, so the limit in force is that person's limit, and segregation of duties can collapse into one account that prepares, reviews and posts. A named owner and the agent's own identity make it clear who answers for what it does.",
      },
      {
        question: "Does a small business need an AI agent register?",
        answer:
          "The speech is about large organizations and standard setters, not a rule for small businesses. In my opinion, a one page list is enough: each AI tool that can act, who owns it, what it may do without approval, its monthly cost, when it was last reviewed and how to switch it off.",
      },
      {
        question: "What should an AI agent register include?",
        answer:
          "Bricker's seven fields are identifier, accountable owner, authority, relationships, cost of use, lifecycle and record of action. For a small business, in my opinion, the owner, what the tool may do alone, its cost and a review date cover most of it.",
      },
    ],
    cta: {
      title: "Want to know what your AI tools are allowed to do?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can list the AI tools that touch your books, who owns each, and where a person should approve. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-agent-register-digital-workforce-hero.webp",
        width: 1600,
        height: 900,
        alt: "A glowing translucent ledger book with small orbs tied to it by thin ember lines, on a dark background",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "the-register",
        image: {
          src: "/images/blog/ai-agent-register-digital-workforce-fields.webp",
          width: 1600,
          height: 900,
          alt: "Seven small translucent cards in an arc, each linked by a line of light to one central node, on a dark background",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "form-1099-nec-2000-threshold-2026-payments",
    title: "For payments made in 2026, businesses file Form 1099-NEC only for contractors paid $2,000 or more.",
    seoTitle: "1099-NEC threshold rises to $2,000 for 2026 payments",
    description:
      "For payments made in 2026, Form 1099-NEC is filed for contractors paid at least $2,000, up from $600. What small business owners should check in January.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    lead: "For payments made in 2026, you file Form 1099-NEC for a contractor only if you paid them at least $2,000 during the year, up from $600. So the forms due in January 2027 use the new number. This is not tax advice, confirm with your tax professional.",
    glance: [
      "For 2026 payments, the Form 1099-NEC line is $2,000 for nonemployee services and attorneys' fees.",
      "Royalties ($10) and attorney gross proceeds ($600) keep their lower amounts, and backup withholding means a form at any amount.",
      "Fewer forms, but you still need totals per vendor, each vendor's status and a W-9 on file.",
    ],
    sections: [
      {
        id: "what-changed",
        title: "What changed",
        paragraphs: [
          "The IRS instructions (12/2026 revision) say to file Form 1099-NEC for each person in the course of your business to whom you paid at least $2,000 for services by someone who is not your employee, including parts and materials, or attorneys' fees of $2,000 or more.",
          "According to CPA Practice Advisor, the One Big Beautiful Bill Act, law on July 4, 2025, raised the threshold from $600 to $2,000 for tax year 2026 (section 70433), with inflation adjustments from 2027. The same report says it returned the 1099-K threshold to $20,000 and 200 transactions.",
          "Payments made in 2025 and earlier still used $600. The total paid to a contractor across the calendar year decides it, not a single invoice.",
        ],
      },
      {
        id: "who-gets-a-1099-nec",
        title: "Who still gets a 1099-NEC, and who does not",
        paragraphs: [
          "Generally, payments to a corporation, including an LLC taxed as a C or S corporation, do not need a 1099-NEC. Attorneys and law firms are the exception: reportable even if they are corporations. Payments for merchandise, telephone, freight, storage and similar items are generally not reportable.",
        ],
      },
      {
        id: "amounts-that-did-not-change",
        title: "The amounts that did not change, and backup withholding",
        paragraphs: [
          "Form 1099-MISC now lists $2,000 for rents, prizes and awards, other income, medical and health care payments and a few others. Royalties of at least $10 and gross proceeds paid to an attorney of at least $600 keep their lower amounts.",
          "If you withheld federal income tax under the backup withholding rules, you must file regardless of the amount. You may use Form W-9 to get a recipient's TIN, and must backup withhold if it is not provided.",
        ],
      },
      {
        id: "what-to-check-before-january",
        title: "What to check before January",
        paragraphs: [
          "The instructions give January 31 to furnish statements. January 31, 2027 is a Sunday, so under the usual weekend rule the practical due date is likely Monday, February 1, 2027. Confirm the date for your situation. Reporting sales of $5,000 or more of consumer products for resale on Form 1099-NEC? File by January 31.",
          "Our post on the [Form W-9 transition period](/blog/irs-form-w-9-transition-period-electronic-signatures) covers getting a W-9 on file before 1099 season.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "A higher threshold means fewer forms, not less record keeping. You still need the total paid to each vendor, whether each is a person, a sole proprietor or a corporation, and a W-9 on file.",
        "Worth doing this week: run a 2026 vendor payments report in your accounting software and sort by total paid. Flag anyone at $2,000 or more who is not a corporation. Check each has a W-9 and a TIN. Corporations are generally excluded, attorneys are not.",
        "AI can help with the sorting and flagging, not much more. A person should confirm each vendor's status and amount before any form goes out. That is how we approach [AI accounting](/services/ai-accounting) for businesses across the [Los Angeles area](/locations).",
      ],
    },
    forYou: [
      "Small business owner: run a 2026 vendor payments report, flag non-corporate vendors at $2,000 or more, and check each has a W-9.",
      "Bookkeeper or accounting firm: move client checklists to $2,000 for 2026 payments, keeping the royalty, attorney proceeds and backup withholding rules.",
      "Freelancer or contractor: a client who paid you under $2,000 in 2026 may not send a 1099-NEC, so keep your own record.",
    ],
    source: {
      publisher: "Internal Revenue Service",
      title: "Instructions for Forms 1099-MISC and 1099-NEC (12/2026)",
      note: "IRS instructions, 12/2026 revision, with background from CPA Practice Advisor (July 30, 2025) on the One Big Beautiful Bill Act. This is not tax advice, confirm with your tax professional.",
      links: [
        {
          href: "https://www.irs.gov/instructions/i1099mec",
          label: "Read the IRS instructions for Forms 1099-MISC and 1099-NEC",
        },
        {
          href: "https://www.cpapracticeadvisor.com/2025/07/30/one-big-beautiful-bill-act-changes-1099-thresholds/165863/",
          label: "Read the CPA Practice Advisor report",
        },
      ],
    },
    related: [
      {
        href: "/blog/irs-form-w-9-transition-period-electronic-signatures",
        label: "IRS Form W-9 transition period and e-signatures",
        text: "A post: what Announcement 2026-20 changes for businesses that collect W-9s.",
      },
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/use-cases/ai-year-end-bookkeeping-cleanup-checklist",
        label: "AI year-end bookkeeping cleanup checklist",
        text: "A use case: what to clean up in the books before the year closes.",
      },
      {
        href: "/blog/byron-ai-1040-preparation-cpa-firms",
        label: "AI tax preparation for CPA firms",
        text: "A post: Byron opens AI preparation of complex 1040s to every firm.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is the 1099-NEC threshold for 2026?",
        answer:
          "For payments made in 2026, the IRS instructions say to file Form 1099-NEC for each person to whom you paid at least $2,000 for services by someone who is not your employee, or attorneys' fees of $2,000 or more. Payments made in 2025 and earlier used $600. The total paid across the calendar year decides it, not a single invoice.",
      },
      {
        question: "Do I send a 1099 to a corporation?",
        answer:
          "Generally no. The IRS instructions say payments to a corporation, including an LLC taxed as a C or S corporation, generally do not need a 1099-NEC. Payments to attorneys and law firms are reportable even if they are corporations.",
      },
      {
        question: "Do payments I made in 2025 follow the new number?",
        answer:
          "No. Payments made in 2025 and earlier still used the $600 threshold. The $2,000 amount applies to payments made in 2026, reported on the forms due in early 2027.",
      },
      {
        question: "What happens if I have no W-9?",
        answer:
          "The IRS instructions say you may use Form W-9 to get a recipient's TIN, and that you must backup withhold if the TIN is not provided. If you withheld under the backup withholding rules, you must file a form regardless of the amount. This is not tax advice, confirm with your tax professional.",
      },
    ],
    cta: {
      title: "Want your vendor payments sorted before 1099 season?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at your vendor records, where W-9s live today, and what a person should review. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/form-1099-nec-2000-threshold-hero.webp",
        width: 1600,
        height: 900,
        alt: "A row of glowing translucent form cards moving toward a lit ember doorway between two columns, its gate of light slightly lifted, on a dark background",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "what-changed",
        image: {
          src: "/images/blog/form-1099-nec-2000-threshold-bars.webp",
          width: 1600,
          height: 900,
          alt: "A short teal bar beside a tall ember bar, with small paper cards passing under and larger cards stacking above, on a dark background",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "chatgpt-search-ranking-relevance-recency-intent",
    title: "OpenAI explains how ChatGPT search ranks web results: relevance, recency and intent.",
    seoTitle: "ChatGPT search ranking: relevance, recency and intent",
    description:
      "OpenAI says ChatGPT search ranks web results by relevance, recency and intent. What that means for accounting firms and small businesses online.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    lead: "How does ChatGPT search rank web results? In a help-center document updated Dec. 24, 2026, OpenAI says relevance, recency and intent can influence which results appear and how prominently. Here is what it says, and what I think it means for accounting firms and small businesses.",
    glance: [
      "ChatGPT search uses your prompt and the conversation to work out what you want, and may turn it into one or more search queries.",
      "Relevance, recency and intent can influence which web results appear and how prominently.",
      "The document explains ranking in general terms. It is not a checklist for site owners and promises no site a place in the answer.",
    ],
    sections: [
      {
        id: "what-chatgpt-search-looks-up",
        title: "What ChatGPT search looks up",
        paragraphs: [
          "OpenAI says ChatGPT search uses your prompt and the context of the conversation to understand what you are looking for, and it may turn the request into one or more search queries. Search Engine Roundtable calls these fan-out queries. That label is theirs, not OpenAI's.",
          "Your location and, when it is enabled, preferences from Memory may also influence those queries.",
        ],
      },
      {
        id: "the-three-ranking-factors",
        title: "The three ranking factors",
        paragraphs: [
          "OpenAI lists several factors that can influence which results appear and how prominently.",
          "Relevance is how closely a web page matches the subject of the search. OpenAI's example: when you ask about seasonal allergies, a page about seasonal allergies may rank higher than a general page about respiratory conditions.",
          "Recency is how up to date the information is. Recent information may carry more weight for things like train delays or election results.",
          "Intent is how well a result addresses what the person is trying to do. Ask how to renew a passport, and a step-by-step guide may rank higher. Ask where to apply online, and the renewal form itself may appear first.",
        ],
      },
      {
        id: "other-search-providers-memory-and-location",
        title: "Other search providers, Memory and location",
        paragraphs: [
          "ChatGPT search may work with other search providers, and their ranking systems can influence the order of related links in the Sources panel.",
          "The document gives a Memory example. Asked \"What should I cook tonight?\", with Memory on and a remembered vegetarian preference, it might search \"vegetarian dinner recipes\". With Memory off, it might search \"dinner recipes\". Even with Memory off, earlier messages in the same chat, custom instructions, connected apps and location can still influence a search.",
          "Location can help find local results. You can name an area in the prompt, and ChatGPT may also estimate a general area from your IP address.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "If you run an accounting firm, a bookkeeping practice or a small business and want to be found in ChatGPT search, the three factors map to ordinary good practice.",
        "Relevance: one specific page for each service and each place you serve, not one general \"we do accounting\" page. Recency: keep the dates on a page honest, and update the page when something real changes, not to touch the date. Intent: match the page to the question. A step-by-step guide answers \"how do I\" questions. A clear contact or booking page answers \"who can do this near me\".",
        "Location can shape results, so say where you work in plain words on the page. And because other search providers can influence the Sources panel, classic search still matters.",
        "We try to build our own pages this way, with a page for each service, such as [AI accounting](/services/ai-accounting), and a page for each [area we serve](/locations), without claiming any ranking result. Our post on [which accounting software AI recommends](/blog/ai-recommends-quickbooks-first) looks at the other side: which names AI answers bring up.",
      ],
    },
    forYou: [
      "Accounting firm: give each service and each area you serve its own clear page, so a specific question finds a specific answer.",
      "Bookkeeper or small business owner: say where you work in plain words, and keep a simple contact or booking page.",
      "Anyone writing web pages: match the page to the question, and change the date only when the content really changes.",
    ],
    source: {
      publisher: "OpenAI Help Center",
      title: "ChatGPT search recommendation, ranking, and personalization",
      note: "OpenAI Help Center document, updated Dec. 24, 2026, with a report from Search Engine Roundtable. The term \"fan-out queries\" is Search Engine Roundtable's, not OpenAI's.",
      links: [
        {
          href: "https://help.openai.com/en/articles/20001763-chatgpt-search-recommendation-ranking-and-personalization",
          label: "Read the OpenAI Help Center document",
        },
        {
          href: "https://www.seroundtable.com/openai-chatgpt-search-ranks-web-results-42844.html",
          label: "Read the Search Engine Roundtable report",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/locations",
        label: "Areas we serve",
        text: "Los Angeles area cities we work with, remote-first.",
      },
      {
        href: "/blog/ai-recommends-quickbooks-first",
        label: "Which accounting software does AI recommend?",
        text: "A post: AI names QuickBooks first, so use it as a shortlist.",
      },
      {
        href: "/blog/chatgpt-for-accounting-launch",
        label: "ChatGPT for Accounting: what to do",
        text: "A post: what the launch means for owners and accountants.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What does ChatGPT search use to rank web results?",
        answer:
          "According to OpenAI's help-center document, several factors can influence which results appear and how prominently: relevance (how closely a page matches the subject of the search), recency (how up to date the information is) and intent (how well a result addresses what the person is trying to do). The document describes this in general terms and does not promise any site a place in the answer.",
      },
      {
        question: "Does Memory change what ChatGPT search looks for?",
        answer:
          "It can. In OpenAI's example, asked \"What should I cook tonight?\" with Memory on and a remembered vegetarian preference, it might search \"vegetarian dinner recipes\", and with Memory off \"dinner recipes\". With Memory off, earlier messages in the same chat, custom instructions, connected apps and location can still influence a search.",
      },
      {
        question: "Does classic search still matter for ChatGPT search?",
        answer:
          "OpenAI says ChatGPT search may work with other search providers, and their ranking systems can influence the order of related links in the Sources panel. In my opinion, that means classic search still matters for a business that wants to be found.",
      },
    ],
    cta: {
      title: "Want to talk about AI for your accounting work?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at your invoices, bank feeds and reports, and where AI helps, with a person reviewing. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/chatgpt-search-ranking-sources-hero.webp",
        width: 1600,
        height: 900,
        alt: "A glowing question orb splitting into three beams of light that reach a stack of floating source cards, one card lifted and edged in ember light, on a dark background",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "the-three-ranking-factors",
        image: {
          src: "/images/blog/chatgpt-search-ranking-sources-factors.webp",
          width: 1600,
          height: 900,
          alt: "Three glowing pillars of light of different heights, each linked to one central card, on a dark background",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "irs-form-w-9-transition-period-electronic-signatures",
    title: "The IRS gives businesses more time to switch Form W-9 versions, and accepts e-signatures in any form.",
    seoTitle: "IRS Form W-9 Transition Period and Electronic Signatures",
    description:
      "IRS Announcement 2026-20 adds a Form W-9 transition period for new versions and allows e-signatures in any form. What small businesses should check.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    lead: "Form W-9 is the form you collect from a vendor or contractor to get their taxpayer identification number, or TIN. On Tuesday, Dec. 8, 2026, the IRS announced two changes to how businesses can accept it. Here is what changed, what to check before January, and where [AI accounting](/services/ai-accounting) can help. This is not tax or legal advice.",
    glance: [
      "IRS Announcement 2026-20 applies to Forms W-9 submitted on or after Dec. 7, 2026.",
      "When a revised W-9 is released, businesses can keep accepting the prior version for a transition period, and accepted W-9s stay valid.",
      "A business may now accept a W-9 e-signed in any form, even without its own electronic system, if the signature meets set requirements.",
    ],
    sections: [
      {
        id: "what-the-irs-changed",
        title: "What the IRS changed",
        paragraphs: [
          "The announcement covers Form W-9, Request for Taxpayer Identification Number and Certification. A business that collects W-9s from its vendors and contractors is the requester. The rules apply to Forms W-9 submitted on or after Dec. 7, 2026.",
          "First, a transition period. Once a revised form is released, a requester can keep accepting the prior version until the later of two dates: six months after the revision date shown on the updated form, or the end of the calendar year shown on the updated form. A W-9 you already accepted does not become invalid just because an updated version is released.",
          "Second, electronic signatures. Before, electronic submission was allowed through electronic systems the requester set up. Now a requester may accept a W-9 with an electronic signature in any form, even without its own electronic system.",
        ],
      },
      {
        id: "what-an-electronic-signature-must-do",
        title: "What an electronic signature must do",
        paragraphs: [
          "The signature has to meet authentication and verification requirements. It must be made by the person whose name is on the form, it must authenticate and verify the submission, and it must be the final entry in the submission. The form must also reasonably show that the payee, or a person authorized to sign for the payee, signed it electronically.",
          "The IRS says the change, made after stakeholder requests, aligns the W-9 rules with the Form W-8 series and reduces burden.",
        ],
      },
      {
        id: "is-there-a-new-w-9",
        title: "Is there a new W-9 yet?",
        paragraphs: [
          "The current W-9 was last revised in March 2024. The IRS has released draft revisions: a June 2026 draft would add a certification for certain digital asset brokers, a new exempt payee code and references to Form 1099-DA.",
          "None of the sources says a final revised form has been released. The transition period matters once one is.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "For most small businesses there is little to do today. The useful part is the reminder: a W-9 only helps if it is on file, signed and matches the vendor you pay. With 1099-NEC season in January, now is a good time to look.",
        "My short list: get the W-9 before the first payment. Keep the signed form in the vendor file and log the date you received it. Confirm the name and TIN match your vendor record before you pay. If you accept e-signed forms, keep what shows who signed.",
        "This is a good job for AI automation, with a person in charge. A workflow can send the W-9 request when a new vendor is added, collect the signed form and check that every paid vendor has one on file. Missing or mismatched forms go to a person to review.",
        "It sits well next to [faster month-end reporting](/use-cases/faster-month-end-reporting) and the [AI year-end bookkeeping cleanup checklist](/use-cases/ai-year-end-bookkeeping-cleanup-checklist). Choosing a tool? Use the approvals and data questions in the [AI reconciliation tool evaluation checklist](/use-cases/ai-reconciliation-tool-evaluation-checklist). Our post on whether [accountants check AI output](/blog/do-accountants-check-ai-output) shows why review matters.",
      ],
    },
    forYou: [
      "Collect a W-9 before the first payment to a new vendor or contractor.",
      "Accepting e-signed W-9s? Check them against the four requirements, and ask your tax adviser if unsure.",
      "Before January, check that every vendor you paid this year has a W-9 on file.",
    ],
    source: {
      publisher: "IRS",
      title: "Announcement 2026-20: Form W-9 transition period and electronic signatures",
      note: "IRS Announcement 2026-20, announced Dec. 8, 2026, with reports from the Journal of Accountancy and KPMG TaxNewsFlash, December 2026. This is not tax or legal advice.",
      links: [
        {
          href: "https://www.irs.gov/pub/irs-drop/a-26-20.pdf",
          label: "Read IRS Announcement 2026-20 (PDF)",
        },
        {
          href: "https://www.journalofaccountancy.com/news/2026/dec/irs-gives-businesses-more-time-to-adopt-updated-taxpayer-id-forms/",
          label: "Read the Journal of Accountancy report",
        },
        {
          href: "https://kpmg.com/us/en/taxnewsflash/news/2026/12/tnf-announcement-2026-20-updated-transition-period-and-electronic-submission-rules-for-forms-w-9.html",
          label: "Read the KPMG TaxNewsFlash summary",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/use-cases/ai-year-end-bookkeeping-cleanup-checklist",
        label: "AI year-end bookkeeping cleanup checklist",
        text: "A use case: what to clean up in the books before the year closes.",
      },
      {
        href: "/blog/irs-advisory-council-ai-guidance-tax-preparers",
        label: "IRS AI guidance for tax preparers",
        text: "A post: the IRS Advisory Council asks for updated AI guidance and flags a vendor and data security gap.",
      },
      {
        href: "/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data",
        label: "Employees using unapproved AI tools",
        text: "A post: a vendor survey on personal AI tools at work, and how to keep bookkeeping data out of them.",
      },
      {
        href: "/blog/form-1099-nec-2000-threshold-2026-payments",
        label: "1099-NEC threshold rises to $2,000",
        text: "A post: for payments made in 2026, Form 1099-NEC is filed for contractors paid $2,000 or more.",
      },
      {
        href: "/blog/taxpayer-assistance-service-act-irs-modernization-small-business",
        label: "The TAS Act is now law",
        text: "A post: more than 60 IRS modernization and taxpayer rights provisions, signed into law on December 28, 2026.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is IRS Announcement 2026-20?",
        answer:
          "It is an IRS announcement on Form W-9, Request for Taxpayer Identification Number and Certification, that applies to forms submitted on or after Dec. 7, 2026. It gives businesses that collect W-9s a transition period to keep accepting the prior version after a revised form is released, and it lets them accept a W-9 with an electronic signature in any form if the signature meets authentication and verification requirements.",
      },
      {
        question: "Can I still accept the old version of Form W-9?",
        answer:
          "Yes, for a transition period. After a revised version is released, a requester can keep accepting the prior version until the later of six months after the revision date shown on the updated form or the end of the calendar year shown on it. A W-9 already accepted does not become invalid just because an updated version is released.",
      },
      {
        question: "Can a business accept an electronically signed W-9?",
        answer:
          "Yes, even without its own electronic system, if the signature meets the requirements: it is made by the person whose name is on the form, it authenticates and verifies the submission, it is the final entry in the submission, and the form reasonably shows the payee or a person authorized to sign for the payee signed it electronically. This is not tax or legal advice.",
      },
      {
        question: "Has the IRS released a new Form W-9?",
        answer:
          "Not according to the sources. The current form was last revised in March 2024. The IRS has released draft revisions, including a June 2026 draft that would add a certification for certain digital asset brokers, a new exempt payee code and references to Form 1099-DA.",
      },
    ],
    cta: {
      title: "Want W-9s collected and checked before you pay a vendor?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at how you add vendors, where W-9s live today, and what a person should review. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/irs-form-w-9-transition-period-hero.webp",
        width: 1600,
        height: 900,
        alt: "An abstract glowing document card with a signature line of light and a small ember checkmark on a dark background",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "what-an-electronic-signature-must-do",
        image: {
          src: "/images/blog/irs-advisory-council-ai-guidance-tax-preparers-review.webp",
          width: 1600,
          height: 900,
          alt: "Two people at a desk at night checking a printed form line by line with a pen, a laptop glowing ember beside them",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "employees-using-unapproved-ai-tools-small-business-bookkeeping-data",
    title: "In a vendor survey, 59% used AI tools at work their employer did not approve. Keep your books out of them.",
    seoTitle: "Employees Using Unapproved AI Tools: Protect Your Books",
    description:
      "In a vendor survey, 59% used AI tools at work their employer did not approve. How a small business can keep bookkeeping data out of personal AI tools.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    lead: "Employees using unapproved AI tools at work is common, according to a survey reported by the Journal of Accountancy. If you run a small business, some of your bookkeeping and customer data may already be pasted into personal AI accounts. Here is what the survey found, and calm, practical steps to take. This is not legal advice.",
    glance: [
      "In a survey of 1,002 respondents by nexos.AI, an enterprise AI company, 59% reported using AI tools at work not approved by their employer in the last 12 months.",
      "Two-thirds reported using unapproved generative AI tools like ChatGPT or Claude, and 29% also used AI agents or assistants.",
      "nexos.AI sells AI tools, so read this as a vendor survey. Its advice: get visibility before writing policy.",
    ],
    sections: [
      {
        id: "what-the-survey-found",
        title: "What the survey found",
        paragraphs: [
          "The survey was run by nexos.AI, an enterprise AI company, and had 1,002 respondents. The company sells AI tools, so this is a vendor survey, not an independent study.",
          "59% reported using AI tools at work that their employer had not approved in the last 12 months, with 50% using them at least once a day. 26% paid for the tools themselves.",
          "Two-thirds reported using unapproved generative AI tools like ChatGPT or Claude. 29% also used AI agents or assistants.",
          "Use was most common among executives and senior managers (81%) and Gen Z employees (72%).",
        ],
      },
      {
        id: "why-people-use-their-own-tools",
        title: "Why people use their own AI tools",
        paragraphs: [
          "The reasons were practical. 42% cited familiarity with the tools, and 37% said they were faster or easier than the options offered at work.",
          "The article quotes three pieces of advice from nexos.AI. Get visibility before policy: which tools, who uses them and with what data. Map tools to tasks, not policies to problems. And make the sanctioned option the obvious one.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "A vendor survey is not proof of what happens in your business. But the reasons ring true: people use what they know and what is fast. Blame will not change that. A clear, easy option will.",
        "This is often called shadow AI. It came up in our post on [IRS AI guidance for tax preparers](/blog/irs-advisory-council-ai-guidance-tax-preparers), and an earlier survey found [many accounting firms have no AI policy](/blog/accounting-firms-ai-adoption-no-policy). Small businesses are often in the same spot.",
        "Here is how I would start. Ask the team which AI tools they use and for what, with no blame. Write down what must never be pasted into a personal AI tool: bank logins, full account numbers, Social Security numbers and TINs, payroll files and customer lists. Pick one approved tool per task, so the sanctioned option is the easy one. Put the rule on one page. And keep a person reviewing any AI output that touches the books.",
        "If the team keeps asking the same questions, an [internal knowledge assistant](/use-cases/internal-knowledge-assistant) can answer from your own documents and link to the source. If the work is bookkeeping, [AI accounting](/services/ai-accounting) can run in a setup you control, with a person approving. And [ChatGPT vs accounting software AI vs custom automation](/use-cases/chatgpt-vs-accounting-software-ai-vs-custom-automation) compares the options fairly.",
      ],
    },
    forYou: [
      "Ask your team which AI tools they use, and for what, without blame.",
      "Write a short list of data that never goes into a personal AI tool.",
      "Choose one approved tool per task and make it the easy one to reach.",
      "Keep a person reviewing any AI output that touches the books.",
    ],
    source: {
      publisher: "Journal of Accountancy",
      title: "Employees are relying on personal AI tools at work",
      note: "Journal of Accountancy, December 2026, reporting a survey of 1,002 respondents by nexos.AI, an enterprise AI company that sells AI tools. This is not legal advice.",
      links: [
        {
          href: "https://www.journalofaccountancy.com/news/2026/dec/employees-are-relying-on-personal-ai-tools-at-work/",
          label: "Read the Journal of Accountancy report",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/accounting-firms-ai-adoption-no-policy",
        label: "Accounting firms and AI policy",
        text: "A post: AI use in accounting firms is growing, and many have no written policy.",
      },
      {
        href: "/use-cases/internal-knowledge-assistant",
        label: "Internal knowledge assistant",
        text: "A use case: staff questions answered from your own policies and guides, with a link to the source.",
      },
      {
        href: "/blog/ai-accounting-benchmark-c-plus-to-b-minus",
        label: "AI accounting benchmark",
        text: "A post: generalist AI went from a C+ to a B- in an accounting benchmark, so some tasks still fail.",
      },
      {
        href: "/blog/irs-form-w-9-transition-period-electronic-signatures",
        label: "IRS Form W-9 transition period and e-signatures",
        text: "A post: what Announcement 2026-20 changes for businesses that collect W-9s.",
      },
      {
        href: "/blog/ai-agent-register-pwc-bricker-digital-workforce-ledger",
        label: "An AI agent register for your business",
        text: "A post: PwC's Wes Bricker proposes a ledger of AI agents, with an owner, limits and cost for each.",
      },
      {
        href: "/blog/ai-spending-over-budget-capgemini-ai-yield-small-business",
        label: "AI spending over budget and AI Yield",
        text: "A post: a Capgemini survey finds most large companies overspent on AI and many miss the full cost.",
      },
      {
        href: "/blog/ai-assistant-settings-custom-instructions-memory-connectors-sso",
        label: "Four AI assistant settings to check",
        text: "A post: custom instructions, memory, connectors and single sign-on in Claude, ChatGPT and Copilot.",
      },
      {
        href: "/blog/irs-opr-ai-fees-guidance-practitioners-small-business",
        label: "OPR on AI and practitioner fees",
        text: "A post: the OPR plans more guidance on AI and fees, and warns about tax data in public AI tools.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "How many employees use unapproved AI tools at work?",
        answer:
          "In a survey of 1,002 respondents by nexos.AI, reported by the Journal of Accountancy, 59% said they used AI tools at work not approved by their employer in the last 12 months, with 50% using them at least once a day. nexos.AI is an enterprise AI company that sells AI tools, so it is a vendor survey.",
      },
      {
        question: "Why do employees use their own AI tools at work?",
        answer:
          "In the same survey, 42% cited familiarity with the tools and 37% said they were faster or easier than the options offered at work. Use was most common among executives and senior managers (81%) and Gen Z employees (72%).",
      },
      {
        question: "What should a small business do about employees using personal AI tools?",
        answer:
          "In my opinion, start by asking the team which tools they use and for what, without blame. List data that must never be pasted into a personal AI tool, such as bank logins, full account numbers, Social Security numbers and TINs, payroll files and customer lists. Pick one approved tool per task, write a short rule, and keep a person reviewing any AI output that touches the books. This is not legal advice.",
      },
    ],
    cta: {
      title: "Want one approved AI setup your team will actually use?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at which AI tools your team uses today, what data they touch, and what an approved option could look like. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/employees-unapproved-ai-tools-hero.webp",
        width: 1600,
        height: 900,
        alt: "An abstract row of glowing app windows with one unlit window set apart in ember light on a dark background",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "why-people-use-their-own-tools",
        image: {
          src: "/images/blog/do-accountants-check-ai-output-review.webp",
          width: 1600,
          height: 900,
          alt: "Two colleagues at a desk at night checking a printed report with a pen beside a stack of paper records and a glowing laptop",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "pcaob-staff-guidance-auditors-ai-financial-reporting",
    title: "The PCAOB published staff guidance for auditors when companies use AI in financial reporting.",
    seoTitle: "PCAOB AI guidance for auditors: 5 topics, not a new standard",
    description:
      "The PCAOB's Dec. 17, 2026 staff guidance covers five audit topics when a company uses AI in financial reporting. Not a new standard. What owners can use.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-23",
    dateModified: "2027-01-01",
    lead: "On Dec. 17, 2026, the PCAOB, the US audit regulator, published staff guidance for auditors when a company uses AI in financial reporting. Here is what it covers, and what it means for [AI accounting](/services/ai-accounting) in a smaller business.",
    glance: [
      "The PCAOB published staff guidance on Dec. 17, 2026 for auditors when a company uses AI, in the regulator's wording \"Super Intelligence\" (SI), in financial reporting.",
      "It covers five topics stakeholders raised with staff, from risk assessment to the reliability of AI-generated outputs used as audit evidence.",
      "It is staff guidance on applying existing standards, not a new auditing standard. A small private business is not an SEC registrant and is not covered by it.",
    ],
    sections: [
      {
        id: "what-the-pcaob-published",
        title: "What the PCAOB published",
        paragraphs: [
          "The guidance highlights considerations for auditors. The regulator's wording is \"Super Intelligence\", or SI. CPA Practice Advisor describes the term as a rebranding of \"artificial intelligence\" by the Trump administration.",
          "The release says year-end PCAOB guidance is uncommon, but the rapidly evolving nature of SI made timely direction necessary. It is meant to complement the recent statement by SEC Chief Accountant Kurt Hohl, which used the same wording and which we covered in [the SEC's call for human oversight](/blog/sec-chief-accountant-ai-financial-reporting-human-oversight).",
          "Chairman Demetrios (Jim) Logothetis said: \"As technology, especially Super Intelligence, rapidly evolves, the PCAOB is focused on providing auditors guidance as quickly as possible.\" He said it will help auditors advance audit quality.",
        ],
      },
      {
        id: "five-topics-the-guidance-covers",
        title: "The five topics the guidance covers",
        paragraphs: [
          "Stakeholders raised these topics directly with PCAOB staff.",
          "First, how companies may currently use SI systems in financial reporting, how SI may differ from other IT systems, and how human involvement may vary, which affects the auditor's procedures.",
          "Second, the auditor's risk assessment: understanding the information system, likely sources of misstatement and the risks of material misstatement.",
          "Third, the auditor's responses to those risks, including whether substantive procedures alone can provide sufficient appropriate audit evidence, and the nature, timing and extent of procedures.",
          "Fourth, evaluating the reliability of SI-generated outputs used as audit evidence under AS 1105, Audit Evidence, including the source of the information and the effect of the system's characteristics.",
          "Fifth, professional skepticism, including considering potential bias when evaluating a company's use of SI systems and their outputs.",
        ],
      },
      {
        id: "benefits-risks-and-what-it-is-not",
        title: "Benefits, new risks, and what the guidance is not",
        paragraphs: [
          "The PCAOB recognizes potential benefits of SI for companies and auditors. It also says SI systems may give rise to new or different risks than traditional IT systems. Staff will keep monitoring and may provide additional guidance.",
          "This is staff guidance, not a new auditing standard. The release describes considerations and practical insights on applying the existing PCAOB auditing standards.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "The guidance is aimed at auditors of public companies. A small business is not an SEC registrant and is not covered by it. But the questions travel well to an owner and a bookkeeper.",
        "Can you show where an AI-prepared number came from? Who looked at it before it was used? And what could the AI not see? The BDO survey on [AI estimates and audit evidence](/blog/ai-estimates-audit-evidence-bdo-survey) found that many larger companies cannot yet fully explain theirs.",
        "This is how I already set up AI bookkeeping: AI proposes, a person reviews, and a log records what the AI proposed and who approved it. In [automated bank reconciliation](/use-cases/automated-bank-reconciliation), a person reviews the exceptions. The [AI reconciliation tool evaluation checklist](/use-cases/ai-reconciliation-tool-evaluation-checklist) helps test a tool on a month you already closed. And our post on whether [accountants check AI output](/blog/do-accountants-check-ai-output) shows why the review step matters.",
      ],
    },
    forYou: [
      "Owners with an outside accountant: for each AI-prepared number, keep the source, the reviewer's name and what changed.",
      "Accounting firms: decide how you will ask clients where an AI-prepared number came from and what the AI could not see.",
      "Anyone using AI-prepared numbers: keep a log of what the AI proposed and who approved it.",
    ],
    source: {
      publisher: "PCAOB",
      title: "PCAOB Publishes Staff Guidance for Auditors Regarding Companies' Use of Super Intelligence in Financial Reporting",
      note: "PCAOB news release, Dec. 17, 2026, and CPA Practice Advisor, Dec. 22, 2026. The release calls it staff guidance on applying existing PCAOB auditing standards, not a new standard.",
      links: [
        {
          href: "https://pcaobus.org/news-events/news-releases/news-release-detail/pcaob-publishes-staff-guidance-for-auditors-regarding-companies--use-of-super-intelligence-in-financial-reporting",
          label: "Read the PCAOB news release",
        },
        {
          href: "https://www.cpapracticeadvisor.com/2026/12/22/pcaob-publishes-guidance-for-auditors-on-super-intelligence/196640/",
          label: "Read the CPA Practice Advisor report",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/sec-chief-accountant-ai-financial-reporting-human-oversight",
        label: "The SEC on AI in financial reporting",
        text: "A post: a human must stand behind the numbers.",
      },
      {
        href: "/blog/ai-estimates-audit-evidence-bdo-survey",
        label: "AI estimates and audit evidence",
        text: "A post: a BDO survey on how many finance leaders can fully explain AI-assisted estimates.",
      },
      {
        href: "/use-cases/ai-reconciliation-tool-evaluation-checklist",
        label: "How to evaluate an AI reconciliation tool",
        text: "A use case: what to ask about matching, approvals and data, and a trial on a closed month.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is the PCAOB staff guidance on AI in financial reporting?",
        answer:
          "On Dec. 17, 2026, the PCAOB published staff guidance that highlights considerations for auditors when a company uses AI, which the regulator calls \"Super Intelligence\" (SI), in financial reporting. It covers five topics: how companies use SI, risk assessment, the auditor's responses to those risks, the reliability of SI-generated outputs used as audit evidence under AS 1105, and professional skepticism, including potential bias.",
      },
      {
        question: "Is the PCAOB guidance on AI a new rule?",
        answer:
          "No. The PCAOB calls it staff guidance, not a new auditing standard. The release describes considerations and practical insights on applying existing PCAOB auditing standards when companies use SI in financial reporting. Staff will keep monitoring and may provide additional guidance.",
      },
      {
        question: "Does the PCAOB guidance apply to a small business?",
        answer:
          "No. It is aimed at auditors of public companies, and a small private business is not an SEC registrant and is not covered by it. In my opinion the questions still help: can you show where an AI-prepared number came from, who reviewed it, and what the AI could not see.",
      },
    ],
    cta: {
      title: "Want AI in your books that you can explain to an auditor?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at where AI prepares numbers in your books, who reviews them, and what gets logged. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/pcaob-ai-staff-guidance-audit-hero.webp",
        width: 1600,
        height: 900,
        alt: "An auditor at a desk at night reviewing financial statements through an ember magnifying lens, a floating AI output panel beside the papers",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "five-topics-the-guidance-covers",
        image: {
          src: "/images/blog/pcaob-ai-staff-guidance-audit-evidence.webp",
          width: 1600,
          height: 900,
          alt: "Five glowing cards, one for each topic in the guidance, linked by lines of light to one central audit checkpoint ring",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "quickbooks-in-claude-ledger-access-approval",
    title: "QuickBooks in Claude can now edit your ledger. You approve every change.",
    seoTitle: "QuickBooks in Claude: Ledger Access With Owner Approval",
    description:
      "QuickBooks in Claude now reads and writes your general ledger. Claude proposes changes and you approve them before they are saved. What to check first.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    lead: "Intuit and Anthropic launched the QuickBooks in Claude plugin in early December 2026. It gives Claude read and write access to the QuickBooks general ledger, and the owner reviews and approves changes before they are saved. Here is what it does, and where a person still fits in [AI accounting](/services/ai-accounting).",
    glance: [
      "The new plugin adds read and write access to the general ledger. The earlier QuickBooks connector covered reports, invoicing and payroll lookups.",
      "Claude does the work, and the user approves changes before they are saved. A traceable ID links each change to the conversation behind it.",
      "It is available in the U.S. on all Claude plans. The adoption figures are the companies' own, not independently verified.",
    ],
    sections: [
      {
        id: "what-launched",
        title: "What Intuit and Anthropic launched",
        paragraphs: [
          "Anthropic and Intuit launched QuickBooks in Claude, for small business owners, and the Intuit Accountant Suite plugin, in beta, for the accountants who serve them.",
          "The earlier QuickBooks connector covered reports, invoicing and payroll lookups. The new plugin adds read and write access to the general ledger, the master record of business transactions. Anthropic says this is the first time Intuit has let customers work directly in their general ledger through an AI partner. Actions are recorded in QuickBooks. We covered a similar launch in [ChatGPT for Accounting](/blog/chatgpt-for-accounting-launch).",
        ],
      },
      {
        id: "what-an-owner-can-ask",
        title: "What an owner can ask Claude to do",
        paragraphs: [
          "Anthropic lists five uses. Set up an account and connect bank accounts, cards and sales from Shopify, PayPal, Stripe and Square. Catch up on books that are months behind: categorize the backlog, match transactions to invoices and bills, and reconcile against bank statements.",
          "Teach it rules such as \"this vendor always goes in this category\", approving each rule before it is used. See who is late on an invoice, draft a reminder and check whether there is enough cash for payroll and bills. And ask how the business is doing, down to \"why did my expenses go up this month?\"",
        ],
      },
      {
        id: "approval-for-owners-and-accountants",
        title: "How approval works for owners and accountants",
        paragraphs: [
          "Claude does the work, and the user approves changes before they are saved. A traceable ID links each change to the conversation behind it, showing what Claude proposed and what was approved. The books stay in QuickBooks, the user chooses what to share and can disconnect at any time.",
          "With the Accountant Suite plugin, accountants manage all their clients' books in one place under their firm's own standards of practice. Claude helps with categorizing and reconciling, and accountants approve changes before they are saved.",
        ],
      },
      {
        id: "adoption-and-availability",
        title: "Adoption figures and availability",
        paragraphs: [
          "Anthropic says more than 85,000 businesses have used QuickBooks in Claude through organic discovery alone, 80% of them repeat users, with more than 120,000 reconciliations completed. These are the companies' own figures, not independently verified.",
          "The plugin is available in the U.S. on all Claude plans, from the Claude Marketplace. Some features depend on the QuickBooks plan.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the source.",
        "The approval step and the traceable ID are the part worth copying in any AI bookkeeping setup.",
        "Approving single changes is not the same as reviewing the result. A person should still check a reconciliation before it is final, as in [automated bank reconciliation](/use-cases/automated-bank-reconciliation). Test on a closed month first, using the [AI reconciliation tool evaluation checklist](/use-cases/ai-reconciliation-tool-evaluation-checklist).",
        "This is a general chat tool tied to one accounting product, the one AI tends to [recommend first](/blog/ai-recommends-quickbooks-first). A business on Xero, which has [its own JAX assistant](/blog/xero-accountable-intelligence-jax-bookkeeping), or with several systems may want a workflow built around its own books. Here is how to [compare a chat assistant, built-in AI and custom automation](/use-cases/chatgpt-vs-accounting-software-ai-vs-custom-automation).",
      ],
    },
    forYou: [
      "Owners on QuickBooks: try it on a closed month, and check each change against the bank statement before approving.",
      "Accountants: decide who reviews what Claude proposes for each client.",
      "Everyone: if a change looks wrong later, the traceable ID shows what was proposed and approved.",
    ],
    source: {
      publisher: "Anthropic",
      title: "Bringing QuickBooks Financial Platform into Claude",
      note: "Anthropic's launch article on the QuickBooks in Claude and Intuit Accountant Suite plugins, early December 2026. The adoption figures are Anthropic's and Intuit's own, not independently verified.",
      links: [
        {
          href: "https://claude.com/resources/articles/intuit-quickbooks-in-claude",
          label: "Read Anthropic's article",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/chatgpt-for-accounting-launch",
        label: "ChatGPT for Accounting: what to do",
        text: "A post: what the launch means for owners and accountants.",
      },
      {
        href: "/blog/xero-accountable-intelligence-jax-bookkeeping",
        label: "Xero JAX and AI bookkeeping",
        text: "A post: Xero's AI assistant inside the ledger.",
      },
      {
        href: "/use-cases/automated-bank-reconciliation",
        label: "Automated bank reconciliation",
        text: "A use case: AI matches bank lines, a person reviews the exceptions.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is QuickBooks in Claude?",
        answer:
          "QuickBooks in Claude is a plugin from Intuit and Anthropic, launched in early December 2026, that gives Claude read and write access to the QuickBooks general ledger. A business owner can ask Claude to categorize transactions, reconcile accounts, manage bills and draft reminders for overdue invoices. It is available in the U.S. on all Claude plans, and some features depend on the QuickBooks plan.",
      },
      {
        question: "Does QuickBooks in Claude change my books without asking?",
        answer:
          "No, according to Anthropic. Claude does the work, and you review and approve changes before they are saved. Rules such as \"this vendor always goes in this category\" are approved before they are used. A traceable ID links each change to the conversation behind it, actions are recorded in QuickBooks, and you can disconnect the plugin at any time.",
      },
      {
        question: "Does QuickBooks in Claude work for accountants?",
        answer:
          "Yes, through the separate Intuit Accountant Suite plugin, in beta in the U.S. Accountants manage all of their clients' books in one place and apply their firm's own standards of practice. Claude helps with routine work like categorizing and reconciling, and accountants approve changes before they are saved.",
      },
    ],
    cta: {
      title: "Thinking about AI in your QuickBooks?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at what AI should propose in your books, and who approves it. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/quickbooks-in-claude-ledger-approval-hero.webp",
        width: 1600,
        height: 900,
        alt: "A business owner at a shop counter at night reviewing proposed ledger changes on a laptop, an ember approve button glowing on the screen",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "approval-for-owners-and-accountants",
        image: {
          src: "/images/blog/quickbooks-in-claude-ledger-approval-accountant.webp",
          width: 1600,
          height: 900,
          alt: "An accountant at a desk with floating client folders, each linked by a line of light to one shared ledger",
          caption: "An AI-generated illustration of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "byron-ai-1040-preparation-cpa-firms",
    title: "AI tax preparation for CPA firms: Byron opens complex 1040s to every firm.",
    seoTitle: "AI Tax Preparation for CPA Firms: Byron Opens 1040s",
    description:
      "AI tax preparation for CPA firms now covers complex Form 1040s. Byron opened its individual tax product. What it means with K-1s or multi-state income.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
    lead: "[AI tax preparation](/services/ai-accounting) for CPA firms is moving to the hardest personal returns. Byron, an AI agent platform for tax preparation, has opened its individual tax product to all CPA firms. It brings its AI agents to complex Form 1040 returns ahead of busy season. CPA Practice Advisor reported it on Dec. 8, 2026.",
    glance: [
      "Byron says its AI agents prepare complex 1040s, and accountants review and approve every return.",
      "It is built for returns with multiple K-1s, brokerage statements and multi-state income.",
      "The accuracy numbers are Byron's own claims, and this is a tool for CPA firms, not for do-it-yourself filers.",
    ],
    sections: [
      {
        id: "what-byron-opened",
        title: "What Byron opened to CPA firms",
        paragraphs: [
          "In a statement dated Dec. 3, Byron co-founder Blaze O'Byrne said the individual tax product is now open to all CPA firms. It is built for returns with multiple K-1s, brokerage statements and multi-state income.",
          "Individual returns run on the same platform as Byron's business tax product. So a firm can prepare 1040, 1065, 1120 and 1120-S returns in one workflow.",
          "O'Byrne said: \"We built Byron for business tax first because no one else was.\" He said starting with K-1 processing, \"the hardest work in tax\", gave Byron the foundation to take on complex individual returns, \"which are still largely manual.\"",
        ],
      },
      {
        id: "what-the-agents-do",
        title: "What the AI agents do with a client's documents",
        paragraphs: [
          "Byron connects to systems firms already use, such as Outlook, SharePoint, Canopy and Truss. It collects client documents and organizes them into a client binder.",
          "The agents extract every value from W-2s, 1099s, brokerage statements and complex K-1s. That includes footnotes, supplemental statements, K-3s and state K-1s. They build a state summary of income, withholding and credits, traced back to each source document.",
          "Byron also prepares Excel workpapers in the firm's own format, plus a bookmarked PDF binder with annotations and review notes.",
        ],
      },
      {
        id: "how-review-works",
        title: "How AI tax preparation for CPA firms keeps a reviewer in charge",
        paragraphs: [
          "AI agents prepare the work. Accountants review and approve it. Byron's site puts it this way: \"Agents handle the prep. Reviewers stay in control.\"",
          "Every extracted value is source-linked and confidence-scored, so reviewers can go straight to the items that need attention. A prior-year comparison highlights what changed before the return is finalized. Approved data then moves into the firm's existing tax software.",
          "Firm-wide views show who owns each return, which client documents are outstanding and what is due next. Byron says late K-1s and corrected forms do not send teams back to the start.",
        ],
      },
      {
        id: "security-and-claims",
        title: "Security, and the numbers to treat as claims",
        paragraphs: [
          "Byron says it is SOC 2 Type II audited. It lists encryption in transit and at rest, U.S.-only data hosting, role-based access controls and a log of every action. It also says customer data is not used to train the underlying models.",
          "Byron claims accuracy of more than 99% on standard forms and more than 97% on complex K-1s. Its site lists 100+ hours saved per month across active workflows. These are company claims, not independently verified.",
          "Separately, tax research platform Bizora partnered with Byron, so federal and all-50-state research with cited sources now feeds its agents.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "Complex returns are slow work, so it makes sense that vendors aim AI there. I like the design: source links, confidence scores and a human who approves. It matches [Digits putting agents inside the ledger](/blog/digits-ai-accounting-agents-ledger).",
        "The sources do not say fees will drop or returns will be faster, so I will not either. Treat Byron's claims as a starting point for questions.",
      ],
    },
    forYou: [
      "This is a tool for CPA firms. You do not buy it yourself.",
      "If you have K-1s, brokerage accounts or income in several states, ask your accountant whether AI is used on your return.",
      "Ask how a person reviews it, and where your documents go.",
      "Clean records help any preparer. Start with a [year-end bookkeeping cleanup checklist](/use-cases/ai-year-end-bookkeeping-cleanup-checklist).",
    ],
    source: {
      publisher: "CPA Practice Advisor and Byron",
      title: "Byron Opens AI 1040 Preparation to CPA Firms Before Tax Season",
      note: "CPA Practice Advisor, Dec. 8, 2026, based on a Byron statement dated Dec. 3, plus Byron's company site and a second CPA Practice Advisor report of Dec. 8 on Bizora. The accuracy and hours-saved figures are Byron's own claims, not independent results.",
      links: [
        {
          href: "https://www.cpapracticeadvisor.com/2026/12/08/byron-opens-ai-1040-preparation-to-cpa-firms-before-tax-season/195442/",
          label: "Read the CPA Practice Advisor report",
        },
        {
          href: "https://www.usebyron.com/",
          label: "Visit the Byron site",
        },
        {
          href: "https://www.cpapracticeadvisor.com/2026/12/08/bizoras-tax-research-now-powers-byrons-ai-agents/194909/",
          label: "Read the Bizora and Byron report",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/digits-ai-accounting-agents-ledger",
        label: "Digits and AI accounting agents",
        text: "A post: AI agents built into the ledger, with accountants signing off.",
      },
      {
        href: "/blog/ai-powered-tax-authorities-accountants-not-ready",
        label: "AI-powered tax authorities",
        text: "A post: why accountants say they are not ready.",
      },
      {
        href: "/blog/turbotax-intelligence-ai-prep-expert-sign-and-file",
        label: "TurboTax and AI prep",
        text: "A post: AI tax prep with an expert to sign and file.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is Byron?",
        answer:
          "Byron is an AI agent platform for tax preparation used by CPA firms. In December 2026 it opened its individual tax product to all CPA firms, so its AI agents now prepare complex Form 1040 returns alongside 1065, 1120 and 1120-S business returns. Accountants review and approve every return.",
      },
      {
        question: "Can AI prepare a complex 1040 with K-1s and multi-state income?",
        answer:
          "Byron says its agents extract every value from W-2s, 1099s, brokerage statements and complex K-1s, including K-3s and state K-1s, and build a state summary traced to each source document. An accountant at the firm still reviews and approves the return before the data moves into the firm's tax software.",
      },
      {
        question: "How accurate is Byron?",
        answer:
          "Byron claims more than 99% accuracy on standard forms and more than 97% on complex K-1s, and its site lists 100+ hours saved per month across active workflows. These are the company's own claims, not independently verified results.",
      },
      {
        question: "Can a small business owner use Byron for their own return?",
        answer:
          "No. It is a tool for CPA firms, not for do-it-yourself filers. In my opinion, if your return has K-1s, brokerage accounts or income in several states, ask your accountant whether AI is used on it, how a person reviews it and where your documents go.",
      },
    ],
    cta: {
      title: "Wondering where AI fits in your accounting?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at where AI can help, and who reviews it. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/byron-ai-1040-preparation-cpa-firms-hero.webp",
        width: 1600,
        height: 900,
        alt: "A tired accountant at a desk piled with paper tax forms, a laptop glowing ember orange in a dark office at night",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "how-review-works",
        image: {
          src: "/images/blog/byron-ai-1040-preparation-cpa-firms-review.webp",
          width: 1600,
          height: 900,
          alt: "A reviewer in a dark office checking a printed source document against a highlighted spreadsheet on a monitor",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "digits-ai-accounting-agents-ledger",
    title: "AI accounting agents are here: Digits puts them inside the ledger.",
    seoTitle: "AI Accounting Agents: Digits Puts Them in the Ledger",
    description:
      "AI accounting agents are shipping. Digits built them into its ledger, with accountants signing off. What it means for small business books.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-08",
    dateModified: "2026-12-15",
    lead: "[AI accounting agents](/services/ai-accounting) are no longer just a pitch. On Dec. 7, 2026, Digits, an AI-native accounting platform, released what it says are the first ledger-harnessed accounting agents for small and medium-sized businesses. They are built into its Agentic General Ledger. CPA Practice Advisor reported it.",
    glance: [
      "Digits says its agents do reconciliations, payroll, accruals and closes, and accountants sign off.",
      "They work inside the ledger, and every action is logged under the agent's own name.",
      "The accuracy numbers are Digits' own claims, and access is for its partner firms.",
    ],
    sections: [
      {
        id: "what-digits-launched",
        title: "What Digits launched",
        paragraphs: [
          "Digits calls its agents \"digits\". Its founder and CEO is Jeff Seibert. The agents take on accounting work and answer questions about the books. Accountants approve and sign off.",
          "When a new statement arrives, they can start reconciling the account. They can also book payroll, prepare accruals, and work through closes, cleanups and client projects. Tasks come in plain English or on a schedule. One example from Digits: \"Book October payroll from the payroll register and accrue the last three days.\"",
          "Finished work comes back to the accountants for final review, along with anything that needs a judgment call.",
        ],
      },
      {
        id: "why-the-ledger-harness-matters",
        title: "Why the ledger harness matters for AI accounting agents",
        paragraphs: [
          "In AI, a harness is the context, tools and controls that decide what an agent knows, what it can do and where it must stop. Digits says most accounting agents build that outside the ledger, with their own memory and instructions, which leaves the firm keeping the agent aligned with the books. Digits builds it inside the ledger.",
          "Context: a semantic knowledge graph links transactions to vendors, customers, documents, accounts and prior decisions. Tools: the agents use the ledger's native reconciliations, accrual schedules and reporting, the same tools accountants use.",
          "Controls: firms set what their digits can do, which tools they use and where approval is required. Entries must balance. Locked periods stay locked. Required reviews still apply.",
          "Record: every agent action is logged under the agent's own name in the team's audit log, with the request behind it. An accountant can trace a number to its source and see who did the work and who signed off.",
        ],
      },
      {
        id: "digits-own-numbers",
        title: "The numbers are Digits' own claims",
        paragraphs: [
          "Digits says that across hundreds of client closes evaluated with partner firms, its agents reconciled accounts with 100% accuracy. It also says supervising accountants reviewed 1,200+ completed month-end close tasks in two months of testing and rated more than 90% correct and complete.",
          "These are company claims, not independent results. Digits says it will publish agent benchmarks in Q1.",
          "Digits also says every flag an accountant raises becomes a test digits must pass from then on. Firms from solo practices to CLA use digits on real books.",
        ],
      },
      {
        id: "who-can-use-digits",
        title: "Who can use them today",
        paragraphs: [
          "Starting Dec. 7, digits are available to all Digits Certified Firm partners, through their account manager. This is not a button for every owner.",
          "Digits' pitch: no own agent stack, no extra agent subscription, no hard-to-predict token costs. The ledger stays open to other agents through its API and MCP.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "Agents doing the books is shipping now. The real question is where the agent works and who is accountable.",
        "I like what Digits describes: work logged under the agent's own name, locked periods that stay locked, and a person who signs off. That fits our posts on [the SEC's call for a human behind the numbers](/blog/sec-chief-accountant-ai-financial-reporting-human-oversight) and on [AI agents that spend money](/blog/ai-agents-spending-money-trust-human-approval). But the numbers are the vendor's own, so treat them as claims.",
      ],
    },
    forYou: [
      "Ask your accountant whether any AI touches your books.",
      "Ask whether its work is logged under its own name.",
      "Ask whether locked periods stay locked, and who signs off.",
      "Start with a [month-end close checklist](/use-cases/ai-month-end-close-checklist).",
      "Want AI matching with a person reviewing it? See [automated bank reconciliation](/use-cases/automated-bank-reconciliation), then book a free AI audit.",
    ],
    source: {
      publisher: "CPA Practice Advisor and Digits",
      title: "Digits introduces SMB accounting agents built into its Agentic General Ledger",
      note: "CPA Practice Advisor, Dec. 7, 2026, and the Digits blog post \"Meet your digits\". The accuracy and review figures are Digits' own claims, not independent results.",
      links: [
        {
          href: "https://www.cpapracticeadvisor.com/2026/12/07/digits-introduces-smb-accounting-agents-built-into-its-agentic-general-ledger/",
          label: "Read the CPA Practice Advisor report",
        },
        {
          href: "https://digits.com/blog/meet-your-digits/",
          label: "Read Meet your digits on the Digits blog",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/sec-chief-accountant-ai-financial-reporting-human-oversight",
        label: "The SEC on human oversight",
        text: "A post: why a human must stand behind AI-prepared numbers.",
      },
      {
        href: "/blog/ai-agents-spending-money-trust-human-approval",
        label: "AI agents and human approval",
        text: "A post: how much trust AI agents get with money.",
      },
      {
        href: "/blog/ai-estimates-audit-evidence-bdo-survey",
        label: "AI estimates and audit evidence",
        text: "A post: what a BDO survey says about AI in audits.",
      },
      {
        href: "/blog/xero-accountable-intelligence-jax-bookkeeping",
        label: "Xero and AI bookkeeping",
        text: "A post: Xero's AI assistant for bookkeeping.",
      },
      {
        href: "/use-cases/faster-month-end-reporting",
        label: "Faster month-end reporting",
        text: "Use case: the ledger kept coded and reconciled, with the core reports prepared for a person to review.",
      },
      {
        href: "/use-cases/ai-reconciliation-tool-evaluation-checklist",
        label: "How to evaluate an AI reconciliation tool",
        text: "Use case: what to ask about matching, approvals and data, and how to test on a month you already closed.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What are Digits accounting agents?",
        answer:
          "Digits, an AI-native accounting platform, calls its agents \"digits\". Released on Dec. 7, 2026, they are built into its Agentic General Ledger and can reconcile accounts, book payroll, prepare accruals and work through closes. Accountants review the finished work and sign off.",
      },
      {
        question: "What does a ledger-harnessed AI agent mean?",
        answer:
          "In AI, a harness is the context, tools and controls that decide what an agent knows, what it can do and where it must stop. Digits builds it inside the ledger: the agents use the ledger's own reconciliations and accrual schedules, entries must balance, locked periods stay locked, and every action is logged under the agent's own name.",
      },
      {
        question: "How accurate are the Digits agents?",
        answer:
          "Digits says its agents reconciled accounts with 100% accuracy across hundreds of client closes evaluated with partner firms, and that supervising accountants rated more than 90% of 1,200+ close tasks correct and complete. These are company claims, not independent results. Digits says it will publish agent benchmarks in Q1.",
      },
      {
        question: "Can a small business owner turn on Digits agents directly?",
        answer:
          "Not on their own. Starting Dec. 7, the agents are available to Digits Certified Firm partners through their account manager. In my opinion, the useful step for an owner is to ask their accountant whether any AI touches the books, whether its work is logged and who signs off.",
      },
      {
        question: "Do the Digits agents cost extra?",
        answer:
          "Digits says firms need no agent stack of their own, no extra agent subscription and no hard-to-predict token costs. That is the vendor's own pitch, not an independent finding. The agents reach businesses through Digits Certified Firm partners, not as a button every owner can switch on.",
      },
    ],
    cta: {
      title: "Wondering what AI should and should not do in your books?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at where AI can help, and who signs off. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/digits-ai-accounting-agents-ledger-hero.webp",
        width: 1600,
        height: 900,
        alt: "A woman accountant at a night-time desk studying a large ledger on a monitor, with thin ember lines of light running down the rows.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "why-the-ledger-harness-matters",
        image: {
          src: "/images/blog/digits-ai-accounting-agents-ledger-review.webp",
          width: 1600,
          height: 900,
          alt: "A hand holding a pen over a printed month-end close checklist beside a laptop glowing with ember light.",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "ai-powered-tax-authorities-accountants-not-ready",
    title: "AI-powered tax authorities are coming, and accountants admit they are not ready.",
    seoTitle: "AI-Powered Tax Authorities: Are Accountants Ready?",
    description:
      "AI-powered tax authorities are on the way, and accountants say their own firms are not ready. What it means for small business books, and what to do now.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-07",
    dateModified: "2026-12-12",
    lead: "AI-powered tax authorities are on the way, and the people who prepare your numbers know it. Accounting Today reported on Dec. 4, 2026 that accountants are bracing for data-driven, AI-powered tax authorities, even as they admit their own organizations are not nearly ready for their own AI deployments and governance.",
    glance: [
      "Accounting Today says accountants are bracing for AI-powered tax authorities while admitting their own AI governance is not ready.",
      "An EY survey of 1,600 finance and tax leaders found 63% are not fully prepared for real-time tax administration, and 71% call their AI-agent maturity non-existent or exploratory.",
      "The survey covers larger companies, but the lesson fits small business: faster authorities make clean books matter more.",
    ],
    sections: [
      {
        id: "ai-powered-tax-authorities-what-accountants-are-saying",
        title: "AI-powered tax authorities: what accountants are saying",
        paragraphs: [
          "The Accounting Today article says tax leaders are bracing for a technological shift by global authorities. It also expects corporate tax departments to move more of their operating models in-house. The full article is behind a subscription, so I only report its summary here.",
          "On the U.S. side, Thomson Reuters Checkpoint news reported on Nov. 2, 2026 that IRS CEO Frank Bisignano said the agency plans to make aggressive use of \"super intelligence\" in 2027. He framed it as a major accelerant for taxpayer service and collections.",
        ],
      },
      {
        id: "what-the-ey-survey-found",
        title: "What the EY survey found",
        paragraphs: [
          "The EY 2026 Tax and Finance Operations Survey asked 1,600 CFOs and senior finance and tax leaders across 30 jurisdictions. CPA Practice Advisor covered it on Nov. 13, 2026.",
          "About two in three, 63% by EY's own figure, are not fully prepared for the digital, real-time demands of the OECD Tax Administration 3.0. And 77% now expect AI agents to benefit the tax function, up from 21% a year ago. Yet 71% describe their AI-agent maturity as non-existent or exploratory.",
          "Data is the sticking point. Only 16% rate their tax function as very effective at accessing, organizing and reusing data. Insufficient AI-ready data was the greatest barrier to AI progress, cited by 64%.",
          "EY also found AI will augment, not replace, human expertise. 60% rank strategic thinking and problem-solving among the five most critical skills for future tax professionals.",
          "One plain caveat: this survey is about larger company tax and finance functions, not small businesses.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "You are not a large company, but the direction applies to you. If authorities get faster and more data-driven, messy books get riskier. Clean books and clear records matter more, not less.",
        "The EY numbers also tell me something about AI itself. Wanting it is easy. Having tidy, usable data is the hard part. That is good news for a small business, because tidy data is a habit you can start this month.",
        "AI can do the matching and reconciling. A human must stand behind the numbers. Our post on the [IRS Advisory Council's AI guidance for tax preparers](/blog/irs-advisory-council-ai-guidance-tax-preparers) points the same way. And if your accountant says they use AI, ask who checks it.",
      ],
    },
    forYou: [
      "Keep your books current. Do not let a quarter pile up.",
      "Reconcile every month, and keep receipts matched to transactions.",
      "Ask your accountant what AI they use and who checks its output.",
      "Name one person who signs off on your numbers.",
      "Start with a written [month-end close checklist](/use-cases/ai-month-end-close-checklist).",
      "Want AI to help with the matching, with a person reviewing it? See [AI accounting](/services/ai-accounting), then book a free AI audit.",
    ],
    source: {
      publisher: "Accounting Today, EY, CPA Practice Advisor and Thomson Reuters Tax",
      title: "Accountants bracing for data-driven, AI-powered tax authorities",
      note: "Accounting Today, Dec. 4, 2026 (summary only, the full article is behind a subscription). EY 2026 Tax and Finance Operations Survey, covered by CPA Practice Advisor on Nov. 13, 2026. Thomson Reuters Tax, Nov. 2, 2026. The survey is about larger company tax and finance functions.",
      links: [
        {
          href: "https://www.accountingtoday.com/news/accountants-bracing-for-data-driven-ai-powered-tax-authorities",
          label: "Read the Accounting Today article",
        },
        {
          href: "https://www.ey.com/en_gl/insights/tax/tfo-survey",
          label: "Read the EY survey page",
        },
        {
          href: "https://www.cpapracticeadvisor.com/2026/11/13/ai-ambition-outpaces-data-readiness-in-tax-and-finance-functions-ey-study-finds/193869/",
          label: "Read the CPA Practice Advisor report",
        },
        {
          href: "https://tax.thomsonreuters.com/news/bisignano-says-irs-will-use-super-intelligence-to-speed-service-collections/",
          label: "Read the Thomson Reuters Tax report",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/irs-advisory-council-ai-guidance-tax-preparers",
        label: "IRS Advisory Council AI guidance",
        text: "A post: what the council said tax preparers should do with AI.",
      },
      {
        href: "/blog/do-accountants-check-ai-output",
        label: "Do accountants check AI output?",
        text: "A post: what a survey shows about reviewing AI work.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What are AI-powered tax authorities?",
        answer:
          "Tax authorities that use data and AI to work faster. Accounting Today reported on Dec. 4, 2026 that tax leaders are bracing for this shift by global authorities. In the U.S., Thomson Reuters Checkpoint news reported that IRS CEO Frank Bisignano said the agency plans to make aggressive use of \"super intelligence\" in 2027, framed as a major accelerant for taxpayer service and collections.",
      },
      {
        question: "Are accountants ready for AI-powered tax authorities?",
        answer:
          "Mostly not yet, by their own account. In the EY 2026 Tax and Finance Operations Survey of 1,600 CFOs and senior finance and tax leaders across 30 jurisdictions, 63% said they are not fully prepared for the digital, real-time demands of the OECD Tax Administration 3.0, and 71% described their AI-agent maturity as non-existent or exploratory.",
      },
      {
        question: "What is holding back AI in tax and finance teams?",
        answer:
          "Data. Only 16% of the leaders EY surveyed rate their tax function as very effective at accessing, organizing and reusing data, and 64% named insufficient AI-ready data as the greatest barrier to AI progress. EY also found AI will augment, not replace, human expertise.",
      },
      {
        question: "Does this survey apply to small businesses?",
        answer:
          "No, the EY survey covers larger company tax and finance functions. In my opinion the direction still applies: if authorities get faster and more data-driven, messy books get riskier. Keep your books current, reconcile every month, ask your accountant what AI they use and who checks it, and name one person who signs off on your numbers.",
      },
      {
        question: "Will the IRS use AI in 2027?",
        answer:
          "That is the plan as reported. Thomson Reuters Checkpoint news reported on Nov. 2, 2026 that IRS CEO Frank Bisignano said the agency plans to make aggressive use of \"super intelligence\" in 2027, framed as a major accelerant for taxpayer service and collections.",
      },
      {
        question: "Will AI replace tax professionals?",
        answer:
          "Not according to the EY survey. EY found AI will augment, not replace, human expertise, and 60% of the leaders it asked rank strategic thinking and problem-solving among the five most critical skills for future tax professionals.",
      },
      {
        question: "Do tax and finance leaders expect AI agents to help?",
        answer:
          "Most do now. In the EY 2026 survey, 77% expect AI agents to benefit the tax function, up from 21% a year ago. Yet 71% describe their own AI-agent maturity as non-existent or exploratory.",
      },
    ],
    cta: {
      title: "Want your books ready for faster, data-driven tax authorities?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at where AI can match and reconcile, and who checks it. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-powered-tax-authorities-accountants-not-ready-hero.webp",
        width: 1600,
        height: 900,
        alt: "A small business owner reviewing receipts at night while a faint ember glow lights a laptop beside the paperwork.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "what-the-ey-survey-found",
        image: {
          src: "/images/blog/ai-powered-tax-authorities-accountants-not-ready-review.webp",
          width: 1600,
          height: 900,
          alt: "An accountant and a business owner reviewing a tax file together, with a soft ember light across the documents.",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "sec-chief-accountant-ai-financial-reporting-human-oversight",
    title: "AI in financial reporting: the SEC says a human must stand behind the numbers.",
    seoTitle: "SEC on AI in Financial Reporting: Keep Human Oversight",
    description:
      "SEC Chief Accountant Kurt Hohl says AI in financial reporting needs human oversight. His three questions for audit committees, as a checklist for owners.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-06",
    dateModified: "2026-12-15",
    lead: "AI in financial reporting just got a clear message from a regulator. On Dec. 3, 2026, the SEC's Chief Accountant, Kurt Hohl, said companies must keep human oversight as AI moves into processes that feed directly into financial statements. In his words, a human must always stand behind the numbers.",
    glance: [
      "SEC Chief Accountant Kurt Hohl says companies must keep human oversight of financial reporting as AI moves closer to the financial statements.",
      "He suggested audit committees ask what AI agents can approve alone, how the systems are tested, and what the backup is if they fail.",
      "The statement is aimed at public companies, but the same three questions work as a checklist for any owner.",
    ],
    sections: [
      {
        id: "ai-in-financial-reporting-what-the-sec-said",
        title: "AI in financial reporting: what the SEC said",
        paragraphs: [
          "Hohl issued a statement titled \"Responsible Use of Super Intelligence in Financial Reporting: The Guiding Principles Still Hold\". Anadolu Agency reported it under the headline \"US securities regulator warns against ceding oversight of financial reporting to AI\".",
          "His point: AI is moving from accounting research and document review into processes that feed directly into financial statements. He said AI could help companies spot unusual transactions earlier and give investors more timely and reliable information. He also urged management to assess whether the technology could introduce errors or create opportunities for fraud.",
        ],
      },
      {
        id: "where-companies-use-ai-today-and-where-it-goes-wrong",
        title: "Where companies use AI today, and where it goes wrong",
        paragraphs: [
          "Current uses are largely routine. Companies draft preliminary accounting analyses and pull information from large sets of documents. Some flag unusual contract terms, analyze changes in account balances and automate parts of closing the books and consolidating results. Others have tested AI to reconcile accounts or flag anomalies.",
          "Hohl named the risks. Some AI systems are a \"black box\", so it can be hard to judge whether outputs are reliable. A system can give an answer that looks plausible but is wrong. And when AI agents handle successive steps, an error at one stage can spread to later stages.",
        ],
      },
      {
        id: "three-questions-for-audit-committees",
        title: "Three questions for audit committees",
        paragraphs: [
          "Hohl suggested audit committees ask: which actions can AI agents initiate or approve on their own? How are the systems tested before deployment? Does the company have a backup if they fail?",
          "Some companies review every AI output and are considering sample checks or periodic testing as the systems prove reliable.",
          "He also said management stays responsible for assessing the controls that affect financial reporting, even when an outside provider supplies the AI or does part of the work. This builds on the Sarbanes-Oxley Act of 2002, passed after the Enron and WorldCom scandals. Section 302 requires principal executive and financial officers to certify quarterly and annual reports. Section 404 requires management to assess internal controls.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "The statement is aimed at public companies. It does not bind a small private business by law. But the three questions travel well.",
        "What can it approve alone? Drafts and flags are fine. Payments and filed numbers should wait for a person. How was it tested? Run it on a past month where you already know the answer. What is the backup? Know how you would close the month by hand.",
        "My view is simple: AI should draft and flag, and a person signs. Review every output first, then move to samples as trust is earned. Our post on whether [accountants check AI output](/blog/do-accountants-check-ai-output) shows why this habit matters, and the one on [AI agents spending money](/blog/ai-agents-spending-money-trust-human-approval) covers where approval limits belong.",
      ],
    },
    forYou: [
      "List every place AI touches your books, then mark what it can do without a person's approval.",
      "Test any new tool on a past month with a known answer.",
      "Keep a manual fallback. A written [month-end close checklist](/use-cases/ai-month-end-close-checklist) is a good start.",
      "Name one person who signs off on the numbers.",
      "Want AI help with the books and a person reviewing it? See [AI accounting](/services/ai-accounting).",
    ],
    source: {
      publisher: "SEC.gov and Anadolu Agency",
      title: "Responsible Use of Super Intelligence in Financial Reporting: The Guiding Principles Still Hold",
      note: "Statement by SEC Chief Accountant Kurt Hohl, Dec. 3, 2026, and Anadolu Agency, Dec. 4, 2026. The statement is aimed at public companies.",
      links: [
        {
          href: "https://www.sec.gov/newsroom/speeches-statements/hohl-statement-responsible-use-of-super-intelligence-in-financial-reporting-the-guiding-principles-still-hold-120326",
          label: "Read the SEC statement",
        },
        {
          href: "https://www.aa.com.tr/en/economy/us-securities-regulator-warns-against-ceding-oversight-of-financial-reporting-to-ai/4147390",
          label: "Read the Anadolu Agency report",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/do-accountants-check-ai-output",
        label: "Do accountants check AI output?",
        text: "A post: what a survey shows about reviewing AI work.",
      },
      {
        href: "/blog/ai-agents-spending-money-trust-human-approval",
        label: "AI agents spending money",
        text: "A post: trust and human approval.",
      },
      {
        href: "/blog/ai-estimates-audit-evidence-bdo-survey",
        label: "AI estimates and audit evidence",
        text: "A post: a BDO survey on how many finance leaders can fully explain AI-assisted estimates.",
      },
      {
        href: "/use-cases/faster-month-end-reporting",
        label: "Month-end reports ready for review",
        text: "Use case: books kept reconciled through the month, so a person can check the reports soon after month end.",
      },
      {
        href: "/blog/pcaob-staff-guidance-auditors-ai-financial-reporting",
        label: "PCAOB staff guidance for auditors on AI",
        text: "A post: what auditors consider when a company uses AI in financial reporting.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What did the SEC say about AI in financial reporting?",
        answer:
          "On Dec. 3, 2026, SEC Chief Accountant Kurt Hohl said companies must keep human oversight as AI moves into processes that feed directly into financial statements. In his words, a human must always stand behind the numbers. His statement is titled \"Responsible Use of Super Intelligence in Financial Reporting: The Guiding Principles Still Hold\".",
      },
      {
        question: "What risks of AI in financial reporting did he name?",
        answer:
          "Some AI systems are a \"black box\", so it can be hard to judge whether outputs are reliable. A system can give an answer that looks plausible but is wrong. And when AI agents handle successive steps, an error at one stage can spread to later stages. He urged management to assess whether the technology could introduce errors or create opportunities for fraud.",
      },
      {
        question: "What should audit committees ask about AI?",
        answer:
          "Hohl suggested three questions: which actions can AI agents initiate or approve on their own, how are the systems tested before deployment, and does the company have a backup if they fail. He also said management stays responsible for assessing the controls that affect financial reporting, even when an outside provider supplies the AI or does part of the work.",
      },
      {
        question: "Does the SEC statement apply to a small private business?",
        answer:
          "No, it is aimed at public companies and does not bind a small private business by law. In my opinion the three questions still work as a checklist for any owner: decide what AI can approve alone, test a new tool on a past month where you know the answer, and know how you would close the month by hand.",
      },
    ],
    cta: {
      title: "Want AI in your books with a person standing behind the numbers?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at where AI fits, what it can approve, and who checks it. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/sec-chief-accountant-ai-financial-reporting-human-oversight-hero.webp",
        width: 1600,
        height: 900,
        alt: "A dark office at night with an accountant reviewing financial statements beside a faint ember glow representing AI.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "where-companies-use-ai-today-and-where-it-goes-wrong",
        image: {
          src: "/images/blog/sec-chief-accountant-ai-financial-reporting-human-oversight-review.webp",
          width: 1600,
          height: 900,
          alt: "A person checking printed month-end figures at a desk while a warm ember light traces the numbers on a laptop screen.",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "turbotax-intelligence-ai-prep-expert-sign-and-file",
    title: "AI tax preparation: TurboTax AI preps, a named expert signs and files.",
    seoTitle: "TurboTax Intelligence: AI Preps, an Expert Signs and Files",
    description:
      "TurboTax Intelligence: for certain DIY filers, AI preps the return, then a TurboTax expert reviews, signs, files and takes accountability for accuracy.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-05",
    dateModified: "2026-12-15",
    lead: "AI tax preparation now comes with a named human attached. On Dec. 3, 2026, Intuit announced its Tax Year 2026 TurboTax lineup, built around TurboTax Intelligence. Later this tax season, for certain DIY filers, you prepare the return with AI, then a TurboTax expert reviews, signs and files it. Here is what it means for AI tax prep.",
    glance: [
      "TurboTax Intelligence puts agentic AI across every TurboTax service level, from DIY to Experts for Business.",
      "Later this season, for certain DIY filers, an expert will review, sign and file an AI-prepped return and take full accountability for its accuracy.",
      "Intuit calls this general product direction, and features are subject to change.",
    ],
    sections: [
      {
        id: "ai-tax-preparation-what-turbotax-intelligence-is",
        title: "AI tax preparation: what TurboTax Intelligence is",
        paragraphs: [
          "Intuit describes TurboTax Intelligence as a new AI-native experience across all service levels: DIY, Expert Assist, Expert Full Service and Experts for Business. It combines agentic AI that removes manual tasks and finds eligible tax savings with a network of local experts.",
          "It is built on a deterministic, IRS-certified tax calculation engine with an accuracy guarantee. With the user's permission, it pulls data from tax documents into the return.",
          "In DIY, AI agents analyze complex tax situations to find more deductions and credits and to resolve potential errors. Intuit says filers who used the deduction-finding AI claimed a median of $173 more in covered credits and deductions. That is Intuit's own figure.",
          "Mark Notarainni, EVP and GM of Intuit Consumer Group, said: \"By infusing TurboTax Intelligence across every single service level, ... our AI is doing the heavy lifting behind the scenes.\"",
        ],
      },
      {
        id: "expert-sign-and-file-ai-preps-a-human-signs",
        title: "Expert sign-and-file: AI preps, a human signs",
        paragraphs: [
          "The new option is expert sign-and-file. The customer prepares the return with AI. Then a TurboTax expert reviews it, signs it and files it, taking full accountability for its accuracy.",
          "Accounting Today covered the launch on Dec. 4, 2026 under the headline \"TurboTax AI will prep returns, but accountants will review and file\".",
        ],
      },
      {
        id: "what-it-means-for-small-businesses-and-the-self-employed",
        title: "What it means for small businesses and the self-employed",
        paragraphs: [
          "Full Service has flat upfront pricing, federal and state included: $150 Standard (side-gig income up to $5K) and $399 Investors and Self-Employed (self-employment income over $5K).",
          "For small businesses, TurboTax Experts for Business now has an always-on AI savings agent. It integrates directly with QuickBooks, reviews expenses year-round, builds a tax savings plan and takes uploads in Excel, PDF or CSV. It comes with a free QuickBooks subscription for 2027.",
          "Intuit lists more than 650 expert locations, including a new flagship store opening in 2027 on 3rd St Promenade in Santa Monica, California. All services carry a Lifetime Guarantee: 100% Accuracy Guarantee and Max Refund Guarantee.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "The human sign-off is the product. AI can do the typing, the document pulling and the first look for deductions. But a return still carries a signature, and the signature is where responsibility sits. The AI can be fast because a named person answers for the result.",
        "So ask the same questions of any preparer, at any price. Who signs my return? What did they actually review? What happens if the AI is wrong? Who pays for the fix, and who talks to the IRS?",
        "Accountants should ask them of their own tools too. Our post on whether [accountants check AI output](/blog/do-accountants-check-ai-output) shows why review is the habit that counts, and the one on [IRS AI guidance for tax preparers](/blog/irs-advisory-council-ai-guidance-tax-preparers) shows the same theme from the regulator's side.",
      ],
    },
    forYou: [
      "Ask your preparer, in writing: who signs, what do they review, and what happens if the AI is wrong.",
      "Keep your income and expense records tidy all year. A [year-end bookkeeping cleanup](/use-cases/ai-year-end-bookkeeping-cleanup-checklist) makes any prep faster, AI or not.",
      "If you are self-employed, check which Full Service tier fits your income.",
      "Want AI help with the books behind your return? See [AI accounting](/services/ai-accounting).",
    ],
    source: {
      publisher: "Intuit and Accounting Today",
      title: "Intuit advances AI and human intelligence leadership for Tax Year 2026 with TurboTax Intelligence",
      note: "Intuit press release via Business Wire, announced Dec. 3, 2026, and Accounting Today, Dec. 4, 2026. Intuit says the release describes general product direction and features are subject to change. The $173 figure is Intuit's own, based on median amounts.",
      links: [
        {
          href: "https://investors.intuit.com/news-events/press-releases/detail/1335/intuit-advances-ai-human-intelligence-leadership-for-tax-year-2026-with-turbotax-intelligence-and-expansion-of-full-service-filing-locations",
          label: "Read the Intuit press release",
        },
        {
          href: "https://www.accountingtoday.com/news/turbotax-ai-will-fill-returns-accountants-will-file-be-responsible-for-accuracy",
          label: "Read the Accounting Today report",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/irs-advisory-council-ai-guidance-tax-preparers",
        label: "IRS AI guidance for tax preparers",
        text: "A post: what the IRS advisory council says about AI and preparers.",
      },
      {
        href: "/blog/do-accountants-check-ai-output",
        label: "Do accountants check AI output?",
        text: "A post: what a survey shows about reviewing AI work.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is TurboTax expert sign-and-file?",
        answer:
          "Intuit says that later this tax season, for certain DIY filers, the customer prepares the return with AI, then a TurboTax expert reviews, signs and files it, taking full accountability for its accuracy. Intuit describes this as general product direction, and features are subject to change.",
      },
      {
        question: "What should I ask a tax preparer who uses AI?",
        answer:
          "In my opinion: who signs the return, what they review, and what happens if the AI is wrong. Ask who fixes a mistake and who deals with the IRS. This is my view, not a finding of Intuit or Accounting Today.",
      },
    ],
    cta: {
      title: "Want AI to help with the books behind your tax return?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at your records, what AI can do, and who checks it. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/turbotax-intelligence-ai-prep-expert-sign-and-file-hero.webp",
        width: 1600,
        height: 900,
        alt: "A tax professional's hands signing a printed return under a desk lamp, with a soft ember glow from a laptop beside it",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "expert-sign-and-file-ai-preps-a-human-signs",
        image: {
          src: "/images/blog/turbotax-intelligence-ai-prep-expert-sign-and-file-review.webp",
          width: 1600,
          height: 900,
          alt: "A self-employed auto shop owner reading a tablet in a dim workshop office, lit by a warm ember glow",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "ai-estimates-audit-evidence-bdo-survey",
    title: "AI financial estimates audit: 99% use AI, only 49% can fully explain it.",
    seoTitle: "AI Financial Estimates Audit: BDO Survey Findings",
    description:
      "AI financial estimates audit: BDO finds 99% of finance leaders use AI in estimates auditors review, but only 49% can fully document it. What to keep.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-04",
    dateModified: "2026-12-04",
    lead: "An AI financial estimates audit is now normal. BDO's 2026 Audit Innovation Survey found that 99% of surveyed finance leaders use AI to inform at least one financial estimate their external auditor reviews. Only 49% can fully document and explain all of it. The firms are large, but every business may hear the question: how did you get this number?",
    glance: [
      "99% of surveyed finance leaders use AI to generate or inform at least one estimate their auditor reviews.",
      "Only 49% say they can explain and substantiate all AI-assisted outputs. Another 46% can explain most, with gaps.",
      "The survey covers companies with $250 million to $10 billion in revenue, so read it as a signal for small businesses, not a measure of them.",
    ],
    sections: [
      {
        id: "ai-financial-estimates-audit-what-bdo-found",
        title: "AI financial estimates audit: what BDO found",
        paragraphs: [
          "BDO USA released its third annual Audit Innovation Survey on Nov. 4, 2026. According to a Corporate Compliance Insights summary, it polled 200 senior finance leaders at U.S. companies with revenues from $250 million to $10 billion. Accounting Today covered it on Dec. 1, 2026 under \"AI becoming pervasive in audit\".",
          "The headline number: 99% say their organization uses AI to generate or inform at least one financial estimate or judgment reviewed by its external auditor.",
          "The most common uses are cash flow or earnings forecasts (62%), tax provisions or deferred tax calculations (55%), and fair value measurements or asset valuations (54%). Also credit loss allowances (50%), liability estimates (47%), revenue recognition judgments (46%) and impairment assessments (42%).",
        ],
      },
      {
        id: "ai-documentation-for-auditors-the-supportability-gap",
        title: "AI documentation for auditors: the supportability gap",
        paragraphs: [
          "Only 49% say they have the documentation and processes to explain and substantiate all AI-assisted outputs. Another 46% can explain most outputs but still have gaps.",
          "BDO says that when companies use AI in significant estimates without being able to fully support them, new risks can enter the audit. Auditors may need more effort on AI-related risks.",
          "Ambition is moving fast. 55% report a defined finance and accounting AI roadmap with formal investment commitments and milestones. 17% say their AI ambitions are advancing faster than the data infrastructure and governance needed to support them. And 47% are already piloting or deploying agentic AI in finance, while 46% are evaluating it.",
        ],
      },
      {
        id: "what-leaders-expect-from-auditors",
        title: "What leaders expect from auditors",
        paragraphs: [
          "65% expect their auditors' use of AI to deliver more rigorous audits. Yet 86% worry that overreliance on AI could reduce human judgment in the audit. On continuous auditing, only 6% say their organization is ready today.",
          "A fair caveat: this is a self-reported survey of large and mid-sized companies, run by an audit firm. It is a signal for small businesses, not a measure.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "You do not need $250 million in revenue to be asked for your working. A lender, an investor, a buyer or the IRS can ask where a forecast, a tax number or a valuation came from. If AI helped, you should be able to show the inputs, the AI tool used and who reviewed it. That is AI governance in finance, at small business size.",
        "Keep a simple paper trail. Write down what the AI produced, what a human checked, and what changed. One page per estimate is enough. Save the data you gave it, and the date.",
        "Reviewing is the habit that makes the trail believable. Our post on whether [accountants check AI output](/blog/do-accountants-check-ai-output) covers why, and the one on [AI policy at accounting firms](/blog/accounting-firms-ai-adoption-no-policy) shows how often a written rule is missing. A [month-end close checklist](/use-cases/ai-month-end-close-checklist) is a good place to add the trail.",
      ],
    },
    forYou: [
      "List where AI touches a number you report: forecasts, tax figures, valuations.",
      "For each one, keep the inputs, the tool used and the name of the person who reviewed it.",
      "Note what changed between the AI draft and the final number.",
      "Ask your accountant how they want this kept. Want help setting it up? See [AI accounting](/services/ai-accounting).",
    ],
    source: {
      publisher: "BDO USA, Accounting Today and CPA Practice Advisor",
      title: "BDO research: AI moves into high-stakes financial judgments, raising the bar for governance",
      note: "BDO USA press release, Nov. 4, 2026 (Chicago), on its third annual Audit Innovation Survey. Accounting Today covered it on Dec. 1, 2026 (only the summary was readable) and CPA Practice Advisor on Nov. 5, 2026. The survey is self-reported and run by an audit firm.",
      links: [
        {
          href: "https://www.bdo.com/insights/press-releases/bdo-research-ai-moves-into-high-stakes-financial-judgments-raising-the-bar-for-governance",
          label: "Read the BDO USA press release",
        },
        {
          href: "https://www.accountingtoday.com/news/ai-becoming-pervasive-in-audit",
          label: "Read the Accounting Today report",
        },
        {
          href: "https://cpapracticeadvisor.com/2026/11/05/ai-moves-into-high-stakes-financial-judgments-raising-the-bar-for-governance/193281",
          label: "Read the CPA Practice Advisor report",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/do-accountants-check-ai-output",
        label: "Do accountants check AI output?",
        text: "A post: what a survey shows about reviewing AI work.",
      },
      {
        href: "/blog/deloitte-wa-suspended-ai-report-errors",
        label: "Deloitte AI report errors",
        text: "A post: what happens when AI errors reach a report unchecked.",
      },
      {
        href: "/blog/pcaob-staff-guidance-auditors-ai-financial-reporting",
        label: "PCAOB staff guidance for auditors on AI",
        text: "A post: what auditors consider when a company uses AI in financial reporting.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "How many companies use AI in financial estimates their auditor reviews?",
        answer:
          "Almost all of those surveyed. BDO's 2026 Audit Innovation Survey of 200 senior finance leaders at U.S. companies with revenues from $250 million to $10 billion found that 99% use AI to generate or inform at least one financial estimate or judgment reviewed by their external auditor. The most common uses are cash flow or earnings forecasts (62%), tax provisions or deferred tax calculations (55%) and fair value measurements (54%).",
      },
      {
        question: "Can companies explain their AI-assisted estimates to auditors?",
        answer:
          "Only about half can fully. In BDO's survey, 49% say they have the documentation and processes to explain and substantiate all AI-assisted outputs, and another 46% can explain most outputs but still have gaps. BDO says that using AI in significant estimates without being able to fully support them can bring new risks into the audit, and auditors may need more effort on AI-related risks.",
      },
      {
        question: "Does the BDO survey apply to small businesses?",
        answer:
          "Not directly. It is a self-reported survey of companies with $250 million to $10 billion in revenue, run by an audit firm, so it is a signal for small businesses, not a measure of them. In my opinion the question it raises still reaches anyone: a lender, an investor, a buyer or the IRS can ask where a forecast, a tax number or a valuation came from.",
      },
      {
        question: "What should a small business keep when AI helps with a number?",
        answer:
          "In my opinion, a simple paper trail, with one page per estimate. Write down the inputs, the AI tool used, what the AI produced, what a person checked, who reviewed it and what changed. Save the data you gave it, and the date. Then ask your accountant how they want it kept. This is my view, not a finding of BDO.",
      },
    ],
    cta: {
      title: "Want a simple paper trail for AI in your numbers?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at one estimate, what the AI does, and who checks it. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-estimates-audit-evidence-bdo-survey-hero.webp",
        width: 1600,
        height: 900,
        alt: "A finance lead and an auditor reviewing a binder of supporting documents across a boardroom table at night, with a faint ember glow of AI beside the laptop.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "ai-documentation-for-auditors-the-supportability-gap",
        image: {
          src: "/images/blog/ai-estimates-audit-evidence-bdo-survey-review.webp",
          width: 1600,
          height: 900,
          alt: "Hands flipping through a binder of supporting documents next to a laptop in a dim office.",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "ai-accounting-benchmark-c-plus-to-b-minus",
    title: "AI accounting accuracy: from a C+ to a B-, still not perfect.",
    seoTitle: "AI Accounting Benchmark: C+ to B-, Best Model at 91.1%",
    description:
      "DualEntry AI accounting benchmark: generalist AI went from a C+ to a B- this year. The best model scores 91.1%, so some tasks still fail. What to check.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-04",
    dateModified: "2026-12-15",
    lead: "AI accounting accuracy is getting better. Accounting Today reports that generalist AI models have gone from a C+ in accounting near the start of the year to a B- toward the end. That is just the class average. The grades come from the DualEntry Accounting AI Benchmark. Better is not perfect.",
    glance: [
      "Generalist AI models went from a C+ to a B- in accounting over the year, as a class average.",
      "In DualEntry's current round the best model scores 91.1% accuracy, so some tasks still fail.",
      "A far cheaper model can score close to a costly one, so the checks around it matter more than the price.",
    ],
    sections: [
      {
        id: "ai-accounting-accuracy-what-the-benchmark-found",
        title: "AI accounting accuracy: what the benchmark found",
        paragraphs: [
          "Accounting Today (Chris Gaetano, Dec. 1, 2026) says generalist AI models have gone from a C+ in accounting near the beginning of the year to a B- toward the end, though this is just the class average.",
          "The grades rest on DualEntry's benchmark. DualEntry is an AI-focused accounting ERP provider. Its public page tests models on 101 synthetic tasks across eight areas: transaction classification, journal entries, accounts payable, accounts receivable, bank reconciliation, financial reporting, month-end close and accounting knowledge. Every model gets the same books, instructions and tools, with no customer data. Grading is deterministic, so no AI model judges another. A score of 0.8 or higher on a task counts as a pass.",
          "An earlier round looked weaker. Accounting Today reported a best of 77.3%. In a CFO.com guest post, DualEntry's CFO Woosung Chun said the best model scored 79.2% and that \"the best model in the world gets one in five accounting tasks wrong\".",
        ],
      },
      {
        id: "can-ai-do-bookkeeping-the-current-scores",
        title: "Can AI do bookkeeping? The current scores",
        paragraphs: [
          "In the current round, Gemini 4 Argon leads at 91.1% accuracy, with 86.1% consistency, meaning tasks passed in all three runs. Gemini 4 Carbon, open model GLM-5.3 Flash and Grok 4.7 are at 88.1%. Kimi K3.1 Pro scores 86.1% and Claude Fable 5.1 85.1%.",
          "Grok 4.7 ties for second on accuracy, yet passes only 74.3% of tasks in all three runs.",
          "The kind of task matters too. Transaction classification is generally the strongest area. Month-end close and accounts receivable remain challenging for several models. Bank reconciliation ranges from Carbon's 66.7% to Kimi K3.1 Pro's 100%.",
        ],
      },
      {
        id: "price-hard-tasks-and-a-fair-warning",
        title: "Price, hard tasks and a fair warning",
        paragraphs: [
          "DeepSeek V4.1 Flash scores 84.2% at $0.003 per task. Claude Fable 5.1 scores 85.1% at $1.18 per task. That is roughly 400 times the cost for under one point more.",
          "Hard tasks (28 of the 101) are tougher. Gemini 4 Carbon leads there at 89.3%. Claude Opus 5.5 and Mistral Large 4 drop from 94.6% on easy cases to 64.3% on hard ones, a 30.3 point decline.",
          "One caveat, stated plainly. DualEntry sells AI accounting software and runs the benchmark itself, and the tasks are synthetic. Treat it as a signal, not a guarantee. Its CFO advises asking vendors for task-level accuracy, and using validation layers, review workflows and controls between AI output and the books.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "So, can AI do bookkeeping? It can draft it. Do not leave it alone. A top score of 91.1% is good, and some tasks still fail.",
        "The price result is the part I like most. A cheap model scored close to an expensive one. Put your effort into the checks, not the price tag. Our post on whether [accountants check AI output](/blog/do-accountants-check-ai-output) shows why review matters.",
        "Start with drafts and keep a person on the review step. A plan for [bank reconciliation](/use-cases/automated-bank-reconciliation) and a [month-end close checklist](/use-cases/ai-month-end-close-checklist) are good places to begin.",
      ],
    },
    forYou: [
      "Use AI to draft, and have a person approve before anything reaches the books.",
      "Ask vendors for task-level accuracy, not one headline score, as in [this checklist](/use-cases/ai-reconciliation-tool-evaluation-checklist).",
      "Review bank reconciliation and month-end close extra closely.",
      "Test any tool on your own work before you trust it. Want help? See [AI accounting](/services/ai-accounting).",
    ],
    source: {
      publisher: "Accounting Today, DualEntry and CFO.com",
      title: "Generalist AI goes from C+ to B- in accounting",
      note: "Accounting Today (Chris Gaetano), Dec. 1, 2026, plus DualEntry's public benchmark page and a CFO.com guest post by DualEntry's CFO. DualEntry sells AI accounting software and runs the benchmark itself.",
      links: [
        {
          href: "https://www.accountingtoday.com/news/generalist-ai-goes-from-c-to-b-in-accounting",
          label: "Read the Accounting Today report",
        },
        {
          href: "https://www.dualentry.com/accounting-ai-benchmark",
          label: "See the DualEntry 2026 Accounting AI Benchmark",
        },
        {
          href: "https://www.cfo.com/news/the-best-ai-model-still-fails-1-in-5-accounting-tasks-Claude-Opus-OpenAI-GPT/818100/",
          label: "Read the CFO.com guest post",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/do-accountants-check-ai-output",
        label: "Do accountants check AI output?",
        text: "A post: what a survey shows about reviewing AI work.",
      },
      {
        href: "/blog/ai-costs-accounting-software-pricing",
        label: "AI costs and accounting software pricing",
        text: "A post: how AI is changing what accounting software costs.",
      },
      {
        href: "/blog/ai-estimates-audit-evidence-bdo-survey",
        label: "AI estimates and audit evidence",
        text: "A post: why being able to explain an AI-assisted number matters when an auditor asks.",
      },
      {
        href: "/use-cases/chatgpt-vs-accounting-software-ai-vs-custom-automation",
        label: "ChatGPT vs accounting software AI vs custom automation",
        text: "Use case: when a general AI chat assistant fits, when built-in AI fits and where a person decides.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "How accurate is AI at accounting?",
        answer:
          "Better, but not perfect. Accounting Today reports that generalist AI models went from a C+ in accounting near the start of the year to a B- toward the end, as a class average. In the current round of the DualEntry Accounting AI Benchmark, the best model, Gemini 4 Argon, scores 91.1% accuracy, so some tasks still fail.",
      },
      {
        question: "How does the DualEntry benchmark test AI?",
        answer:
          "It tests models on 101 synthetic tasks across eight areas, from transaction classification and journal entries to bank reconciliation and month-end close. Every model gets the same books, instructions and tools, with no customer data. Grading is deterministic, so no AI model judges another, and a score of 0.8 or higher on a task counts as a pass. DualEntry sells AI accounting software and runs the benchmark itself.",
      },
      {
        question: "Which accounting tasks are hardest for AI?",
        answer:
          "Month-end close and accounts receivable remain challenging for several models, while transaction classification is generally the strongest area. Bank reconciliation varies widely, from 66.7% for Gemini 4 Carbon to 100% for Kimi K3.1 Pro. On hard tasks, 28 of the 101, Claude Opus 5.5 and Mistral Large 4 drop from 94.6% on easy cases to 64.3%.",
      },
      {
        question: "Does a more expensive AI model do better bookkeeping?",
        answer:
          "Not by much in this benchmark. DeepSeek V4.1 Flash scores 84.2% at $0.003 per task, and Claude Fable 5.1 scores 85.1% at $1.18 per task, roughly 400 times the cost for under one point more. In my opinion, put your effort into the checks and a person reviewing the output, not the price tag. That part is my view, not a finding of DualEntry.",
      },
    ],
    cta: {
      title: "Want AI in your books with a review step built in?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at one job, how accurate it needs to be, and who approves the result. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-accounting-benchmark-c-plus-to-b-minus-hero.webp",
        width: 1600,
        height: 900,
        alt: "A small business owner reviewing a graded accounting report at night, with a faint ember glow of AI beside the paperwork.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "can-ai-do-bookkeeping-the-current-scores",
        image: {
          src: "/images/blog/ai-accounting-benchmark-c-plus-to-b-minus-review.webp",
          width: 1600,
          height: 900,
          alt: "A person checking AI-prepared bookkeeping entries line by line on a laptop in a dim office.",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "irs-advisory-council-ai-guidance-tax-preparers",
    title: "IRS AI guidance for tax preparers: the council wants more.",
    seoTitle: "IRS AI Guidance for Tax Preparers: What the Council Said",
    description:
      "The IRS Advisory Council says IRS AI guidance for tax preparers needs updating, and flags an AI vendor and data security gap. What it means for you.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-12-04",
    dateModified: "2026-12-12",
    lead: "The IRS Advisory Council, called IRSAC, says IRS AI guidance for tax preparers needs a rethink. In its annual report, released Wednesday, Nov. 18, 2026, it told the IRS to revisit and expand its AI guidance for tax practitioners, and to close a gap on AI vendors and data security. These are recommendations, not new rules. This is not legal advice.",
    glance: [
      "IRSAC recommended that the IRS revisit and expand its AI guidance, and extend it to all PTIN holders.",
      "The council said AI use \"creates a gap\" in the IRS's model security guidance on vendor selection, data handling, access controls and retention.",
      "These are advisory recommendations. There is no evidence yet that the IRS has acted on them.",
    ],
    sections: [
      {
        id: "irs-ai-guidance-for-tax-preparers-what-the-council-asked",
        title: "IRS AI guidance for tax preparers: what the council asked for",
        paragraphs: [
          "Journal of Accountancy reports that IRSAC wants the IRS to revisit and expand its recent guidance on AI use by tax practitioners. The reason: existing standards on preparer conduct and taxpayer information \"were not developed with modern AI-assisted tools and workflows in mind\".",
          "The council said AI is increasingly used in ways that affect how practitioners receive, process, analyze, transmit and store taxpayer information. Yet \"there appears to be little or no direct guidance addressing these uses.\"",
          "It also recommended that the IRS seek comments on the guidance the Office of Professional Responsibility (OPR) issued this year, then reissue it after reviewing them. And it asked the IRS to extend AI guidance to all preparer tax identification number (PTIN) holders, not only practitioners subject to Treasury Circular 230.",
        ],
      },
      {
        id: "the-ai-vendor-and-data-security-gap",
        title: "The AI vendor and data security gap",
        paragraphs: [
          "The council's warning on vendors is plain. \"The taxpayer and preparer may not fully understand how an AI provider receives, stores, uses, or retains information submitted to the system.\"",
          "IRSAC said this \"creates a gap in the IRS's model security guidance concerning vendor selection, data handling, access controls, retention, and other risks specific to AI-enabled systems.\"",
          "The AI items were among 33 proposals in the report. IRSAC also said digital tools can improve productivity but \"does not eliminate the need for experienced employees\".",
        ],
      },
      {
        id: "what-opr-has-said-so-far",
        title: "What OPR has said so far",
        paragraphs: [
          "OPR's guidance this year is Issue Number 2026-19, \"Introductory Guidelines for Responsible AI Use in Federal Tax Practice\", from June 2026. It says practitioners cannot rely solely on AI, and that human review is essential.",
          "At the AICPA National Tax Conference, OPR director Thomas Curtin, speaking in a personal capacity, said OPR expects to issue more guidance on AI and practitioner fees in the next couple of months. The session warned taxpayers and practitioners to be careful entering tax return information into public AI tools, because of confidentiality and Sec. 7216 concerns. It said AI is not a \"person\" under Circular 230, so practitioners cannot rely on AI work as they would on another professional's. A panelist also raised \"shadow AI\", staff using unapproved AI tools outside firm controls.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "If you own a business, you do not need to wait for new rules to ask good questions. Ask your preparer which AI tools touch your records. Ask where the data goes. Ask who reviews the output. A clear answer is a good sign. Our post on whether [accountants check AI output](/blog/do-accountants-check-ai-output) shows why review matters.",
        "If you use AI yourself, do not paste a full tax return into a public AI tool. The confidentiality warning above is reason enough.",
        "If you run a firm, the shadow AI point is worth a look. A written policy helps, and [many firms have none](/blog/accounting-firms-ai-adoption-no-policy).",
      ],
    },
    forYou: [
      "Ask your preparer which AI tools touch your records, where the data goes, and who reviews the output.",
      "Do not paste full tax returns into public AI tools.",
      "Firms: list the AI tools your staff use, approved or not.",
      "Want help choosing AI tools with a person reviewing the results? See [AI accounting](/services/ai-accounting).",
    ],
    source: {
      publisher: "Journal of Accountancy and IRS OPR",
      title: "Tax practitioners need updated AI guidance, council tells IRS",
      note: "Journal of Accountancy (Martha Waggoner), November 2026. Also Journal of Accountancy, \"IRS official signals additional guidance on AI, practitioner fees\", and IRS OPR Issue Number 2026-19. This is not legal advice.",
      links: [
        {
          href: "https://www.journalofaccountancy.com/news/2026/nov/tax-practitioners-need-updated-ai-guidance-council-tells-irs/",
          label: "Read the Journal of Accountancy report",
        },
        {
          href: "https://www.journalofaccountancy.com/news/2026/nov/irs-official-signals-additional-guidance-on-ai-practitioner-fees/",
          label: "Read the report on OPR's next AI guidance",
        },
        {
          href: "https://www.irs.gov/pub/opr-taxpros/issue-number-2026-19-introductory-guidelines-for-responsible-ai-use-in-federal-tax-practice.pdf",
          label: "Read OPR Issue Number 2026-19 (PDF)",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/do-accountants-check-ai-output",
        label: "Do accountants check AI output?",
        text: "A post: what a survey shows about reviewing AI work.",
      },
      {
        href: "/blog/accounting-firms-ai-adoption-no-policy",
        label: "Accounting firms and AI without a policy",
        text: "A post: what was reported about firms using AI with no written policy.",
      },
      {
        href: "/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data",
        label: "Employees using unapproved AI tools",
        text: "A post: a vendor survey on personal AI tools at work, and how to keep bookkeeping data out of them.",
      },
      {
        href: "/blog/irs-form-w-9-transition-period-electronic-signatures",
        label: "IRS Form W-9 transition period and e-signatures",
        text: "A post: what Announcement 2026-20 changes for businesses that collect W-9s.",
      },
      {
        href: "/blog/form-1099-nec-2000-threshold-2026-payments",
        label: "1099-NEC threshold rises to $2,000",
        text: "A post: for payments made in 2026, Form 1099-NEC is filed for contractors paid $2,000 or more.",
      },
      {
        href: "/blog/irs-opr-ai-fees-guidance-practitioners-small-business",
        label: "OPR on AI and practitioner fees",
        text: "A post: the OPR says more guidance on AI and fees is coming, and is not telling preparers to cut fees.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What did the IRS Advisory Council say about AI?",
        answer:
          "In its annual report, released Nov. 18, 2026, IRSAC recommended that the IRS revisit and expand its guidance on AI use by tax practitioners, because existing standards \"were not developed with modern AI-assisted tools and workflows in mind\". It also asked the IRS to seek comments on OPR's guidance from this year, reissue it, and extend AI guidance to all PTIN holders.",
      },
      {
        question: "What is the AI vendor and data security gap?",
        answer:
          "IRSAC warned that taxpayers and preparers may not fully understand how an AI provider receives, stores, uses or retains information submitted to the system. It said this creates a gap in the IRS's model security guidance on vendor selection, data handling, access controls, retention and other risks specific to AI-enabled systems. The AI items were among 33 proposals in the report.",
      },
      {
        question: "Are these new IRS rules for tax preparers?",
        answer:
          "No. They are advisory recommendations, and there is no evidence yet that the IRS has acted on them. The guidance that exists is OPR Issue Number 2026-19 from June 2026, which says practitioners cannot rely solely on AI and that human review is essential. OPR's director, speaking in a personal capacity, said more AI guidance is expected. This is not legal advice.",
      },
      {
        question: "What should I ask my tax preparer about AI?",
        answer:
          "In my opinion, ask which AI tools touch your records, where the data goes and who reviews the output. A clear answer is a good sign. If you use AI yourself, do not paste a full tax return into a public AI tool, given the confidentiality concerns raised at the AICPA session. This is my view, not legal advice.",
      },
      {
        question: "What does OPR Issue Number 2026-19 say about AI?",
        answer:
          "OPR Issue Number 2026-19, \"Introductory Guidelines for Responsible AI Use in Federal Tax Practice\", was issued in June 2026. It says practitioners cannot rely solely on AI, and that human review is essential. IRSAC asked the IRS to seek comments on this guidance and then reissue it.",
      },
      {
        question: "Can a tax preparer put client return information into a public AI tool?",
        answer:
          "The AICPA National Tax Conference session warned taxpayers and practitioners to be careful entering tax return information into public AI tools, because of confidentiality and Sec. 7216 concerns. IRSAC also said a taxpayer and preparer may not fully understand how an AI provider receives, stores, uses or retains what is submitted. This is not legal advice.",
      },
      {
        question: "Is AI a \"person\" under Circular 230?",
        answer:
          "No, according to the AICPA session. It said AI is not a \"person\" under Circular 230, so practitioners cannot rely on AI work as they would on another professional's. That fits OPR's guidance that human review is essential.",
      },
      {
        question: "Does IRS AI guidance apply to every tax preparer?",
        answer:
          "Not fully yet, which is why IRSAC asked the IRS to extend AI guidance to all preparer tax identification number (PTIN) holders, not only practitioners subject to Treasury Circular 230. That is a recommendation, and there is no evidence yet that the IRS has acted on it.",
      },
    ],
    cta: {
      title: "Want AI in your books with clear review steps?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at one job, which tool touches the data, and who approves the result. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/irs-advisory-council-ai-guidance-tax-preparers-hero.webp",
        width: 1600,
        height: 900,
        alt: "A tax preparer reviewing a client return at night with a faint ember glow of AI beside the paperwork.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "the-ai-vendor-and-data-security-gap",
        image: {
          src: "/images/blog/irs-advisory-council-ai-guidance-tax-preparers-review.webp",
          width: 1600,
          height: 900,
          alt: "A small business owner and a tax preparer going through a printed return together in a dim office.",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "xero-accountable-intelligence-jax-bookkeeping",
    title: "Xero AI bookkeeping: JAX does the first pass, you approve.",
    seoTitle: "Xero AI Bookkeeping: JAX and Accountable Intelligence",
    description:
      "Xero AI bookkeeping now means JAX reconciling bank lines, capturing receipts and chasing invoices, with you approving. What was announced and what to do.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-30",
    dateModified: "2026-12-12",
    lead: "Xero has laid out its \"Everyday AI\" push, built on what it calls \"accountable intelligence\". For Xero AI bookkeeping, the idea is simple. AI does \"the first pass and heavy lifting\", and you \"review and approve it\". Its AI, called JAX, reconciles bank transactions, captures receipts and chases overdue invoices. Here is what was reported, and what to do.",
    glance: [
      "Xero JAX reconciles bank transactions, captures receipts and runs collections plans for overdue invoices. A person approves.",
      "Xero data now plugs into Claude, ChatGPT, Gemini and Microsoft 365. The Claude connector is read-only, so changes still happen in Xero.",
      "JAX chat is available to all Xero subscribers at no extra charge currently, and Xero reserves the right to change terms and pricing.",
    ],
    sections: [
      {
        id: "xero-ai-bookkeeping-what-xero-announced",
        title: "Xero AI bookkeeping: what Xero announced",
        paragraphs: [
          "CFOtech Australia reports that Xero describes its approach as \"accountable intelligence\". It uses predictive AI, generative AI and AI agents to reduce routine work with \"clear reasoning, review points, and audit trails, not by asking you to trust a black box\", in the words of Gracie Miles, Senior Education Specialist at Xero.",
          "Predictive AI could flag a duplicate invoice. Generative AI could draft a message to a supplier.",
        ],
      },
      {
        id: "xero-jax-and-ai-bank-reconciliation",
        title: "Xero JAX and AI bank reconciliation",
        paragraphs: [
          "Just Ask Xero, or JAX, answers questions about your finances, like outstanding invoices, overdue customers and payments due. It can also create a draft invoice from an existing one. You review it, edit it (for example, add a due date) and send it.",
          "JAX also does AI bank reconciliation. It categorises and matches statement lines using your transactions, bank rules and previous reconciliation activity. When it has enough confidence in a match, it can complete the reconciliation automatically.",
          "The reconciled view shows statement details beside accounting transactions. You can see the method used: rule, prediction, memory or matching. You can correct a line inline, and corrections improve future results.",
        ],
      },
      {
        id: "receipts-invoices-and-cash-flow",
        title: "Receipts, invoices and cash flow",
        paragraphs: [
          "Smart Document Capture extracts contacts, dates, descriptions, quantities, prices and amounts from receipts, invoices and rental statements. You can upload them, email them or use the Xero accounting mobile app. You review and correct before creating a transaction.",
          "Cash Flow Manager projects up to 180 days. It uses AI predictions of when recurring invoices and bills are likely to be paid, based on each business's payment behaviour rather than just due dates.",
        ],
      },
      {
        id: "claude-chatgpt-and-gemini-connect-to-xero",
        title: "Claude, ChatGPT and Gemini connect to Xero",
        paragraphs: [
          "Xero's blog says integrations with Microsoft 365, Claude, Claude for Small Business, ChatGPT and Google Gemini bring live Xero data into the AI tool you choose. Xero stays \"the trusted financial operating system at the center\". Accountants can switch between client organisations. We covered a similar move in [ChatGPT for accounting](/blog/chatgpt-for-accounting-launch).",
          "The Claude connector is read-only. Claude shows what is happening, but changes still happen in Xero. Xero also says bank data is read-only, and it does not make payments or transfers without your consent.",
          "JAX only acts when opened and asked, and follows your existing Xero permissions.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "The pattern is the same across accounting software. AI does the first pass, and a person approves. That is the right shape, if the approval really happens.",
        "Pick one repetitive job, like bank reconciliation or receipt entry. Switch the AI on for that job only. Then check the method it used on each line, and fix the wrong ones so it learns. Do not skip the review. Our post on whether [accountants check AI output](/blog/do-accountants-check-ai-output) shows why that habit matters.",
        "Read-only connectors are a calm way to start.",
      ],
    },
    forYou: [
      "Start with one job: [bank reconciliation](/use-cases/automated-bank-reconciliation) or receipt entry.",
      "Check the method on each matched line: rule, prediction, memory or matching.",
      "Correct wrong matches inline so future results improve.",
      "Try read-only questions in your AI tool first.",
      "Want help choosing which steps to hand to AI? See [AI accounting](/services/ai-accounting).",
    ],
    source: {
      publisher: "CFOtech Australia and Xero",
      title: "Xero expands AI tools for accounting with user control",
      note: "CFOtech Australia, 26 November 2026. Also the Xero blog, \"Everyday AI: Accountable Intelligence Meets You Wherever You Work\", and the Xero JAX product page.",
      links: [
        {
          href: "https://cfotech.com.au/story/xero-expands-ai-tools-for-accounting-with-user-control",
          label: "Read the CFOtech Australia report",
        },
        {
          href: "https://blog.xero.com/news-events/everyday-ai-accountable-intelligence-meets-you-wherever-you-work/",
          label: "Read the Xero blog post",
        },
        {
          href: "https://www.xero.com/us/ai-in-accounting/jax/",
          label: "See the Xero JAX page",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/chatgpt-for-accounting-launch",
        label: "ChatGPT for accounting",
        text: "A post: what the launch means for small businesses.",
      },
      {
        href: "/blog/do-accountants-check-ai-output",
        label: "Do accountants check AI output?",
        text: "A post: what a survey shows about reviewing AI work.",
      },
      {
        href: "/use-cases/chatgpt-vs-accounting-software-ai-vs-custom-automation",
        label: "ChatGPT vs accounting software AI vs custom automation",
        text: "Use case: a fair comparison of a chat assistant, AI built into accounting software and custom automation.",
      },
      {
        href: "/use-cases/ai-reconciliation-tool-evaluation-checklist",
        label: "How to evaluate an AI reconciliation tool",
        text: "Use case: a buyer checklist, including a one-month trial on a month you already closed.",
      },
      {
        href: "/blog/ai-oversight-small-business-intern-review-checklist",
        label: "AI oversight for small business",
        text: "A post: treat AI like a very good intern, start narrow and keep a qualified person reviewing.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is Xero JAX?",
        answer:
          "Xero JAX, short for Just Ask Xero, is Xero's AI. It answers questions about your finances, like outstanding invoices, overdue customers and payments due, and can create a draft invoice from an existing one. It also reconciles bank transactions, captures receipts and runs collections plans for overdue invoices, with a person approving.",
      },
      {
        question: "What does Xero say JAX does with bank transactions and receipts?",
        answer:
          "Xero says JAX categorises and matches bank statement lines using your transactions, bank rules and previous reconciliation activity, and can complete a reconciliation automatically when it has enough confidence in a match. Each line shows the method used: rule, prediction, memory or matching. For receipts, Smart Document Capture extracts details such as dates and amounts, and you review them before a transaction is created.",
      },
      {
        question: "Does a person still approve what JAX does?",
        answer:
          "Yes, Xero's idea is that AI does the first pass and heavy lifting, and you review and approve it. You edit a draft invoice before sending it, correct reconciled lines inline and check captured receipts before a transaction is created. JAX only acts when opened and asked, and follows your existing Xero permissions.",
      },
      {
        question: "Does connecting Xero data to ChatGPT or Claude let the AI change my books?",
        answer:
          "Not through Claude: Xero says its Claude connector is read-only, so Claude shows what is happening but changes still happen in Xero. The integrations with Claude, ChatGPT, Google Gemini and Microsoft 365 bring live Xero data into the AI tool you choose. Xero also says bank data is read-only, and it makes no payments or transfers without your consent.",
      },
      {
        question: "Can Xero automate my bookkeeping completely?",
        answer:
          "Not in the way Xero describes it. JAX does the first pass: it matches bank lines by rule, prediction, memory or matching, and can complete a reconciliation automatically when it has enough confidence in a match. You still review the work and correct wrong lines inline, and JAX only acts when opened and asked. Xero's own framing is that AI does the heavy lifting and you review and approve it.",
      },
      {
        question: "Which Xero AI bookkeeping features should I switch on first?",
        answer:
          "In my view, start with one repetitive job, such as bank reconciliation or receipt entry, and switch the AI on for that job only. Check the method shown on each matched line, and correct the wrong matches so future results improve. Do not skip the review. This is my opinion, not Xero's guidance.",
      },
      {
        question: "Does Xero charge extra for JAX?",
        answer:
          "Not for JAX chat, at the moment. JAX chat is available to all Xero subscribers at no extra charge currently, and Xero reserves the right to change its terms and pricing.",
      },
    ],
    cta: {
      title: "Want AI that does the first pass in your books?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at one repetitive job, like bank reconciliation, and who approves it. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/xero-accountable-intelligence-jax-bookkeeping-hero.webp",
        width: 1600,
        height: 900,
        alt: "An accountant reviewing reconciled bank transactions on a laptop in a dim office lit by warm ember light",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "xero-jax-and-ai-bank-reconciliation",
        image: {
          src: "/images/blog/xero-accountable-intelligence-jax-bookkeeping-review.webp",
          width: 1600,
          height: 900,
          alt: "A small business owner checking a photographed receipt on a phone beside a laptop showing bank reconciliation",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "deloitte-wa-suspended-ai-report-errors",
    title: "Deloitte AI report errors: WA suspends the firm after wrong sums.",
    seoTitle: "Deloitte AI Report Errors: WA Suspension, A$166,000 Refund",
    description:
      "Western Australia suspended Deloitte for up to three months over AI report errors: sums off by A$260m and A$311m. Deloitte confirmed a A$166,000 refund.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-29",
    dateModified: "2026-12-15",
    lead: "A Big Four firm had an AI policy and a review process. Its report still had wrong sums and wrong citations. The Western Australian government has now suspended Deloitte from two procurement panels for up to three months, and Deloitte has apologised and confirmed a A$166,000 refund. These Deloitte AI report errors are a warning for anyone using AI in their books. Here is what was reported, and how to check AI output yourself.",
    glance: [
      "WA suspended Deloitte from two procurement panels for up to three months over AI-generated errors in a university merger report. Deloitte confirmed a A$166,000 refund.",
      "The report had two basic summation errors, and its citations and references were wrong, even though Deloitte said AI outputs had a comprehensive quality assurance review.",
      "It is the second such case: last year a A$440,000 federal report had similar errors and made-up quotes.",
    ],
    sections: [
      {
        id: "deloitte-ai-report-errors-what-happened",
        title: "Deloitte AI report errors: what happened",
        paragraphs: [
          "ABC News reports that the WA government suspended Deloitte Touche Tohmatsu from most government work for up to three months. The cause was an AI-riddled report on a proposed merger of three public universities: Curtin, Murdoch and the University of Western Australia. It was a taxpayer-funded cost-benefit analysis.",
          "The suspension covers two panels: Audit and Financial Advisory Services, and Information and Communications Technology Services. The government had earlier ordered Deloitte to refund its A$166,000 fee. The West Australian reports that Deloitte apologised, said the report fell short of standards, and confirmed the refund.",
        ],
      },
      {
        id: "the-sums-that-were-wrong",
        title: "The sums that were wrong",
        paragraphs: [
          "Big4News, citing the Australian Financial Review, says the report has two basic summation errors, of A$260 million and A$311 million.",
          "In one scenario, costs of A$514 million plus A$145 million were reported as A$399 million instead of A$659 million. In another, A$396 million plus A$116 million were reported as A$823 million instead of A$512 million.",
          "A state government spokesperson said the errors \"do not affect the modelling or the findings\" but are \"disappointing\". Deloitte had called the errors minor. Tertiary Education Minister Tony Buti said he was \"very embarrassed\" and \"incredibly disappointed\".",
        ],
      },
      {
        id: "a-review-process-on-paper",
        title: "A review process on paper",
        paragraphs: [
          "The report had a section on AI use. It told the government that all AI-assisted outputs \"underwent a comprehensive quality assurance review by Deloitte professionals\". Citations and references were still wrong.",
          "ABC adds that this is the second case. Last year Deloitte produced an A$440,000 federal government report with similar errors and made-up quotes. It apologised, reissued the report and paid back nearly A$100,000.",
        ],
      },
      {
        id: "five-minute-check-ai-numbers",
        title: "A five minute check for AI-prepared numbers",
        paragraphs: [
          "The failures here were addition errors and wrong citations. Both are quick to catch. Run this check on any AI-assisted report or books summary:",
          "1. Re-add the totals yourself with a calculator.",
          "2. Trace each headline figure to a source line.",
          "3. Open every cited source and confirm it says what is claimed.",
          "4. Ask which named person signed off.",
          "5. Ask what was changed after the AI pass.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "A stated review is not the same as a review that works. If this can happen at a Big Four firm, it can happen with any AI in your books or reports.",
        "Ask your accountant or bookkeeper how AI output is checked, and by whom. See our post on whether [accountants check AI output](/blog/do-accountants-check-ai-output).",
        "My rule is simple. AI does the first pass, and a named person checks it. Keep that human sign-off, and put it in writing. The same idea sits behind [AI agents and human approval](/blog/ai-agents-spending-money-trust-human-approval).",
      ],
    },
    forYou: [
      "Ask who checks AI output in your books, and get the answer in writing.",
      "Do not accept a total you cannot trace back to its lines.",
      "Start where checking is easy, like [bank reconciliation](/use-cases/automated-bank-reconciliation), and keep a named person signing off.",
      "Accountants: tell clients which steps AI prepares and who signs off.",
    ],
    source: {
      publisher: "ABC News, Big4News and The West Australian",
      title: "Deloitte suspended by WA government after AI report on university mergers",
      note: "ABC News, 25 November 2026. Also Big4News, \"Deloitte Suspended From WA Government Work Over AI Errors\" (citing the Australian Financial Review, 25 November 2026), and The West Australian, 27 November 2026, on the apology and the A$166,000 refund.",
      links: [
        {
          href: "https://www.abc.net.au/news/2026-11-25/deloitte-suspended-from-wa-govt-contracts-after-ai-uni-merger-/107427546",
          label: "Read the ABC News report",
        },
        {
          href: "https://www.big4news.com/p/deloitte-western-australia-government-ban-ai-errors",
          label: "Read the Big4News report",
        },
        {
          href: "https://thewest.com.au/business/accounting/deloitte-apologises-for-ai-mistakes-in-uni-merger-report-confirms-166000-refund-to-wa-government-c-23221980",
          label: "Read The West Australian report",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/do-accountants-check-ai-output",
        label: "Do accountants check AI output?",
        text: "A post: what a survey shows about reviewing AI work.",
      },
      {
        href: "/blog/ai-agents-spending-money-trust-human-approval",
        label: "AI agents and human approval",
        text: "A post: why people want a copilot, not an autopilot.",
      },
      {
        href: "/blog/blue-j-deloitte-canada-ai-tax-research",
        label: "Blue J, Deloitte Canada and AI tax research",
        text: "A post: an earlier look at Deloitte and AI.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "Why did Western Australia suspend Deloitte?",
        answer:
          "Western Australia suspended Deloitte over AI-generated errors in a report on a proposed merger of Curtin, Murdoch and the University of Western Australia. The taxpayer-funded cost-benefit analysis had two basic summation errors and wrong citations and references. The suspension covers two procurement panels for up to three months, as ABC News reported on 25 November 2026.",
      },
      {
        question: "What errors were in the Deloitte AI report?",
        answer:
          "The report had two basic summation errors, of A$260 million and A$311 million, according to Big4News citing the Australian Financial Review. Costs of A$514 million plus A$145 million were reported as A$399 million instead of A$659 million, and A$396 million plus A$116 million as A$823 million instead of A$512 million. Citations and references were also wrong.",
      },
      {
        question: "Did Deloitte apologise and refund the fee?",
        answer:
          "Yes, Deloitte apologised and confirmed the refund of its A$166,000 fee, which the WA government had earlier ordered. The West Australian reports that Deloitte also said the report fell short of standards. Deloitte had called the errors minor, and a state government spokesperson said they do not affect the modelling or the findings but are disappointing.",
      },
      {
        question: "Is this the first Deloitte report with AI errors?",
        answer:
          "No, ABC News reports that this is the second case. Last year Deloitte produced an A$440,000 federal government report with similar errors and made-up quotes. It apologised, reissued the report and paid back nearly A$100,000. In the WA report, Deloitte had said all AI-assisted outputs underwent a comprehensive quality assurance review by its professionals.",
      },
      {
        question: "How do I check AI-prepared numbers in my own books?",
        answer:
          "Re-add the totals with a calculator, trace each headline figure to a source line, and open every cited source to confirm it says what is claimed. Then ask which named person signed off and what was changed after the AI pass. The errors in the Deloitte report were addition errors and wrong citations, which this kind of check is built to catch.",
      },
    ],
    cta: {
      title: "Want AI that a named person checks?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at which parts of your books AI could draft, and who signs off each step. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/deloitte-wa-suspended-ai-report-errors-hero.webp",
        width: 1600,
        height: 900,
        alt: "A finance professional at night reviewing a thick printed report with a pen while a faint ember light glows from a laptop",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "the-sums-that-were-wrong",
        image: {
          src: "/images/blog/deloitte-wa-suspended-ai-report-errors-review.webp",
          width: 1600,
          height: 900,
          alt: "Hands checking totals on a printed financial report with a calculator beside a laptop",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "ai-agents-spending-money-trust-human-approval",
    title: "AI agents, human approval and bookkeeping: why people want a copilot.",
    seoTitle: "AI Agents, Human Approval and Bookkeeping Trust",
    description:
      "AI agents human approval bookkeeping: only 8% would let AI make high-value purchases. Why a copilot beats an autopilot for your books.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-28",
    dateModified: "2026-11-28",
    lead: "AI agents can now buy things and open accounts for people. But most people do not want them acting alone. Accounting Today reports that only 8% would let AI make high-value purchases. The lesson for AI agents, human approval and bookkeeping is simple: let AI prepare the work, and let a person approve it. Here is what the data says, and what it means for your [AI accounting](/services/ai-accounting) tools.",
    glance: [
      "Only 8% of consumers would be happy with AI making high-value purchases for them, and 19% would allow smaller ones.",
      "Only 11% want AI to complete a financial application on their behalf, while 65% welcome AI help if they keep control of decisions.",
      "The data is European consumer data, not bookkeeping data. The pattern still points one way: copilot, not autopilot.",
    ],
    sections: [
      {
        id: "what-consumers-told-signicat",
        title: "What consumers told Signicat",
        paragraphs: [
          "Accounting Today's Chris Gaetano reports that AI can buy things for you, but most people are not ready to let it.",
          "The main data comes from Signicat, a UK based digital identity provider. Its report \"The Battle to Onboard 2026: The AI Reality Check\" surveyed consumers and financial providers across Europe. About 4,050 consumers in nine European markets, who had applied for a financial product in the past year, took part. This is European data, not US data.",
          "65% of consumers welcome AI assistance with financial applications, as long as they keep control of decisions. Only 11% want AI to complete the application on their behalf.",
          "Only 14% are comfortable with AI opening a financial product for them. Meanwhile 79% of providers are prepared for AI initiated applications. Emma Bauer, Signicat's CPO, framed it this way: \"Today consumers want a copilot, not an autopilot.\"",
        ],
      },
      {
        id: "trust-depends-on-the-risk",
        title: "Trust depends on the risk",
        paragraphs: [
          "Only 8% would be happy with AI making high-value purchases on their behalf. 19% would let AI make smaller purchases.",
          "Only 15% would trust AI to use their digital identity to verify who they are to the bank. Only 14% would trust AI to sign contracts for them to open an account.",
          "Accounting Today cites NMI research. It found a 200% rise in consumers using AI as the first step in shopping. But just 11% have used it to complete a transaction. Only 10% would give AI full control over a purchase, and 45% would not trust AI to make purchases on their behalf at all.",
        ],
      },
      {
        id: "ai-agents-human-approval-bookkeeping-what-the-data-covers",
        title: "AI agents, human approval and bookkeeping: what the data covers",
        paragraphs: [
          "These are consumer surveys about shopping and financial applications. They do not measure AI inside accounting software.",
          "One business poll points the same way. Accounting Today cites a Linnworks poll of e-commerce retailers. 57% would trust AI to generate demand forecasts, but only 36% would trust it to make purchasing decisions.",
          "The Signicat report adds a warning, quoted by Accounting Today: \"We cannot assume that digitally advanced markets will be the easiest to bring into an agentic AI future.\"",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "The same trust gap applies to AI in your books. The AI that wins is the one that prepares the work and then waits. It categorises, matches and drafts the payment. A person approves.",
        "Human approval is a feature, not a flaw. It is also what accountants already do. See our post on whether [accountants check AI output](/blog/do-accountants-check-ai-output).",
        "Start small. The survey shows trust rises when the stakes are lower. Matching bank lines is gentler than paying bills, so [bank reconciliation](/use-cases/automated-bank-reconciliation) is a good place to begin.",
      ],
    },
    forYou: [
      "Let AI draft and queue. You approve anything that moves money.",
      "Start with small, low-risk tasks, like categorising expenses or matching bank lines.",
      "Keep an audit trail of what AI suggested and who approved it.",
      "For bills, try [AI invoice capture for accounts payable](/use-cases/ai-accounts-payable-invoice-capture), with a person releasing every payment.",
      "Accountants: tell clients which steps AI prepares and which steps a person signs off.",
    ],
    source: {
      publisher: "Accounting Today and Signicat",
      title: "AI can buy things for you, but most aren't ready to let it",
      note: "Accounting Today, by Chris Gaetano, 25 November 2026. Also the Signicat press release on FinancialIT, \"Financial Providers Are Ready for Agentic AI Onboarding, but Consumers Aren't\" (27 October 2026), about the Signicat report \"The Battle to Onboard 2026: The AI Reality Check\". The Signicat data is from Europe.",
      links: [
        {
          href: "https://www.accountingtoday.com/news/ai-can-buy-things-for-you-but-most-aren-t-ready-to-let-it",
          label: "Read the Accounting Today report",
        },
        {
          href: "https://www.financialit.net/news/artificial-intelligence/financial-providers-are-ready-agentic-ai-onboarding-consumers-arent",
          label: "Read the Signicat press release",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/do-accountants-check-ai-output",
        label: "Do accountants check AI output?",
        text: "A post: what a survey shows about reviewing AI work.",
      },
      {
        href: "/blog/ai-costs-accounting-software-pricing",
        label: "AI costs and accounting software pricing",
        text: "A post: what vendors say and what to check at renewal.",
      },
      {
        href: "/blog/ai-agent-register-pwc-bricker-digital-workforce-ledger",
        label: "An AI agent register for your business",
        text: "A post: PwC's Wes Bricker proposes a ledger of AI agents, with an owner, limits and cost for each.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    cta: {
      title: "Want AI that prepares the work and waits for you?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at which parts of your books AI could draft, and where you stay in control. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-agents-spending-money-trust-human-approval-hero.webp",
        width: 1600,
        height: 900,
        alt: "A woman accountant approves a payment on a tablet at night while a translucent ember-orange AI assistant waits beside her holding a stack of invoices",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "trust-depends-on-the-risk",
        image: {
          src: "/images/blog/ai-agents-spending-money-trust-human-approval-review.webp",
          width: 1600,
          height: 900,
          alt: "A small business owner in an apron reviews a printed purchase list, pen hovering over the signature line, as an ember light trace runs from a laptop to the paper",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "ai-costs-accounting-software-pricing",
    title: "AI costs and accounting software pricing: what to watch.",
    seoTitle: "AI Costs and Accounting Software Pricing: What to Watch",
    description:
      "AI costs accounting software pricing: vendors say they won't pass compute costs on, but one expert expects higher subscriptions. What to check.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-27",
    dateModified: "2026-12-02",
    lead: "Will AI costs change your accounting software pricing? Nobody knows yet. Accounting Today reports that accounting tech vendors are paying far more for AI than a year ago, but say they do not plan to pass compute costs on to customers. One expert still expects small firms to see higher subscription bills. If you use [AI accounting](/services/ai-accounting) tools, here is what is known and what to check.",
    glance: [
      "Accounting tech vendors report dramatically higher AI costs than last year, but say they do not plan to pass compute costs on to customers.",
      "An AI Lab for Accountants founder expects smaller firms to see higher monthly subscription costs on regular software that now has AI features.",
      "Check renewal terms, ask if AI is bundled or an add-on, and ask if any pricing is usage based.",
    ],
    sections: [
      {
        id: "ai-costs-accounting-software-pricing-what-vendors-say",
        title: "AI costs and accounting software pricing: what vendors say",
        paragraphs: [
          "Accounting Today's Chris Gaetano reports that accounting tech companies are seeing dramatically higher AI costs than last year, like many heavy users of AI.",
          "None are letting this blunt their AI plans. Leaders consistently say the extra productivity makes the price worth it, because the technology has materially improved productivity and lowered costs in other areas.",
          "Vendors also said they do not plan to pass compute costs onto customers. They said their own AI spend is not a factor when setting the price of their offerings or the pace of their roadmap.",
          "Looking ahead, developers are pushing full speed ahead. They expect eventual commoditization to drive baseline compute costs down toward zero. That is what vendors anticipate, not a certainty.",
        ],
      },
      {
        id: "what-firms-are-seeing",
        title: "What firms are seeing",
        paragraphs: [
          "An earlier piece in the same Accounting Today series says AI spending at accounting firms has risen dramatically compared with last year. The shift is primarily, but not completely, explained by many model providers moving from subscription-based to consumption-based pricing.",
          "Philip Comerford, CFO of PKF O'Connor Davies, put it this way: \"It would be like if Netflix charged you for binging based on how many minutes you watched.\"",
          "A second piece says AI costs have spiked throughout the economy and accounting firms are no exception. The issue is especially acute for large firms with significant AI investments, but some tech-forward small firms are also feeling the pinch. Rebecca Driscoll, Founder of AI Lab for Accountants, said \"smaller firms will experience increased monthly subscription costs on their regular software that now has AI features.\"",
        ],
      },
      {
        id: "two-messages-one-open-question",
        title: "Two messages, one open question",
        paragraphs: [
          "These two messages do not match. Vendors say they will not pass costs on. An expert expects small firms to pay more for software with AI features. Nobody knows yet how it plays out.",
          "One more note. The vendor article is only partly public, so this post uses only its opening points.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "I would not panic, and I would not relax. A vendor's plan today is not a price promise for your next renewal. Treat this as a reason to look at your bills, not to worry about them.",
        "If a tool saves real time, a modest price rise may still be a good deal. If it saves little, know that before you renew.",
        "Cost is not the only question. AI output still needs a person reviewing it. See our post on whether [accountants check AI output](/blog/do-accountants-check-ai-output).",
      ],
    },
    forYou: [
      "Owners: read your renewal terms. Note the price, the notice period and any wording on price changes.",
      "Ask your vendor whether AI features are bundled in your plan or an add-on.",
      "Ask whether any pricing is usage based, where the bill grows with how much you use.",
      "Keep a short list of alternatives, so a price rise is a choice and not a trap.",
      "Keep a person reviewing AI output, for example in [expense categorization](/use-cases/ai-expense-categorization).",
      "Accountants: write down how you handle AI, as our post on [firms and AI policies](/blog/accounting-firms-ai-adoption-no-policy) suggests.",
    ],
    source: {
      publisher: "Accounting Today",
      title: "Tokenomics: Vendors trade rising AI costs for productivity",
      note: "Accounting Today, by Chris Gaetano, 23 November 2026 (updated 24 November). Also from the same Tokenomics series: \"Tech-forward small firms see higher AI bills, but controls keep costs down\" (13 November 2026) and \"Firms see surging AI costs compared to last year\" (2 November 2026). The vendor article is only partly public, so only its published summary and opening are used here.",
      links: [
        {
          href: "https://www.accountingtoday.com/news/tokenomics-vendors-trade-rising-ai-costs-for-productivity",
          label: "Read the Accounting Today report on vendors",
        },
        {
          href: "https://www.accountingtoday.com/news/tokenomics-tech-forward-small-firms-see-higher-ai-bills-but-controls-keep-costs-down",
          label: "Read the report on small firms",
        },
        {
          href: "https://www.accountingtoday.com/news/tokenomics-firms-see-surging-ai-costs-compared-to-last-year",
          label: "Read the report on surging AI costs",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/do-accountants-check-ai-output",
        label: "Do accountants check AI output?",
        text: "A post: what a survey shows about reviewing AI work.",
      },
      {
        href: "/blog/accounting-firms-ai-adoption-no-policy",
        label: "Accounting firms and AI policies",
        text: "A post: how many firms use AI without a written policy.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "Will AI costs raise accounting software prices?",
        answer:
          "Nobody knows yet. Accounting Today reports that accounting tech vendors are paying dramatically more for AI than last year, but say they do not plan to pass compute costs on to customers. Rebecca Driscoll, founder of AI Lab for Accountants, still expects smaller firms to see higher monthly subscription costs on regular software that now has AI features.",
      },
      {
        question: "Do accounting software vendors plan to pass AI costs on to customers?",
        answer:
          "No, not according to what they told Accounting Today. Vendors said they do not plan to pass compute costs on to customers, and that their own AI spend is not a factor when setting prices or the pace of their roadmap. They expect commoditization to push baseline compute costs toward zero, which is an expectation, not a certainty.",
      },
      {
        question: "Why are AI costs rising for accounting firms?",
        answer:
          "Mainly because model providers changed how they charge. Accounting Today reports that AI spending at accounting firms has risen dramatically compared with last year, primarily, but not completely, because many model providers moved from subscription-based to consumption-based pricing. Philip Comerford, CFO of PKF O'Connor Davies, compared it to Netflix charging by the minutes you watched.",
      },
      {
        question: "What should I check before my accounting software renews?",
        answer:
          "In my opinion, read your renewal terms first: the price, the notice period and any wording on price changes. Ask whether AI features are bundled or an add-on, and whether any pricing is usage based. Keep a short list of alternatives. This is my view, not a finding of Accounting Today.",
      },
    ],
    cta: {
      title: "Want to know what AI would really cost you?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at where AI helps with your accounting, and what it would cost. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-costs-accounting-software-pricing-hero.webp",
        width: 1600,
        height: 900,
        alt: "An accountant reviewing a long monthly software bill on a laptop in a dim office at night, lit by a warm ember glow.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "what-firms-are-seeing",
        image: {
          src: "/images/blog/ai-costs-accounting-software-pricing-review.webp",
          width: 1600,
          height: 900,
          alt: "Two colleagues comparing printed subscription statements and a calculator under a desk lamp at night.",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "do-accountants-check-ai-output",
    title: "Do accountants check AI output? 97% of firms review at least some.",
    seoTitle: "Do Accountants Check AI Output? What the Survey Shows",
    description:
      "Do accountants check AI output? 97% of firms using AI review at least some of it, but other surveys show checks are patchy. What to ask yours.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    lead: "Do accountants check AI output? Mostly, yes. Wolters Kluwer's Future Ready Accountant report says 97% of firms using AI have people review at least some AI-generated work. The word to watch is \"some\". If your accountant uses [AI accounting](/services/ai-accounting) tools, it is fair to ask what gets reviewed, and by whom.",
    glance: [
      "97% of firms using AI have people review at least some AI work, in a Wolters Kluwer survey of 2,600+ accounting professionals worldwide.",
      "Other surveys suggest checking is patchy. Capterra found 48% check all AI output and 39% review only some of the time.",
      "Good firms design their checks: sources, sampling and sign-off on tax and client-facing work.",
    ],
    sections: [
      {
        id: "do-accountants-check-ai-output-survey",
        title: "Do accountants check AI output? What the survey found",
        paragraphs: [
          "Wolters Kluwer Tax & Accounting published its third Future Ready Accountant report, based on 2,600+ accounting professionals worldwide. Accounting Today reports that 97% of firms using AI have people review at least some AI-generated work.",
          "Policy is less settled. 36% of firms have a written firm-wide AI policy. Another 44% give general AI guidance without a formal policy. That is about 80% with some policy or guidance. 40% of owners and directors report a written policy, against 30% of staff.",
          "Among firms with a policy or guidance, 57% require professional review of all AI-generated technical outputs. 40% require review of high-risk or client-facing outputs.",
        ],
      },
      {
        id: "where-ai-review-is-patchy",
        title: "Where AI review is patchy",
        paragraphs: [
          "Accounting Today also cites other surveys. Rightworks found that 39% of firms using AI say outputs require review often or always. The most common safeguard, at 61%, is verifying output against original sources such as IRS publications and client records. Capterra (May) found 48% of accounting professionals check all AI output for errors, and 39% review only some of the time. Financial Cents (September) found 5% use AI for routine work and spot-check it, while 23% have AI draft and review closely.",
          "Workiva found 84% of finance, audit and sustainability executives are confident in AI accuracy even without human review. Yet 26% said internal audits found AI errors that reached external audiences or the board. One AI Lab for Accountants report describes a professional who presented an AI summary that labeled a client line item \"vinegar\". The client sells no vinegar.",
        ],
      },
      {
        id: "what-good-ai-accounting-review-looks-like",
        title: "What good AI accounting review looks like",
        paragraphs: [
          "Wolters Kluwer CEO Jason Marx says firms check most the work that needs professional judgment. An AI-prepared tax return gets reviewed. Filing the same return generally does not. He says agentic tax prep can flag risk areas but still needs professional judgment, and he does not see a check-the-box mentality.",
          "Former PCAOB member Christina Ho, speaking on a MindBridge webcast, said: \"Assurance over AI output is the gap.\" She argued humans should design the checks, such as models that say they don't know, sampling and system connections, rather than re-check thousands of items by hand. And \"human in the loop\" must be active, not just an approve button.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "I do not read these numbers as accountants being careless. Most check, and the process is a work in progress. Reviewing every output is not realistic,. What matters is the design: where the answer comes from, how a sample is checked, and who signs off on tax and client-facing work.",
        "It matches what we saw in our posts on [accounting firms and AI policies](/blog/accounting-firms-ai-adoption-no-policy) and on [AI controls and insurance](/blog/ai-controls-accounting-firm-insurance-premiums).",
        "So ask your accountant three plain questions. What AI output gets reviewed? By whom? How are mistakes caught? A good firm will have a clear answer.",
      ],
    },
    forYou: [
      "Owners: ask your accountant what AI output is reviewed, by whom, and how mistakes are caught.",
      "Owners: tidy books make checks easier. Regular [bank reconciliation](/use-cases/automated-bank-reconciliation) gives your accountant a source to check against.",
      "Accountants: write your AI policy down. Only 36% of firms have a written firm-wide policy.",
    ],
    source: {
      publisher: "Accounting Today and CPA Practice Advisor",
      title: "97% of firms that use AI have people check at least some outputs",
      note: "Accounting Today, November 2026, and CPA Practice Advisor on Wolters Kluwer's Future Ready Accountant report, 18 November 2026.",
      links: [
        {
          href: "https://www.accountingtoday.com/news/97-of-firms-that-use-ai-have-people-check-at-least-some-outputs",
          label: "Read the Accounting Today report",
        },
        {
          href: "https://www.cpapracticeadvisor.com/2026/11/18/wolters-kluwers-future-ready-accountant-report-redesigning-work-around-ai-is-the-next-competitive-advantage/194162/",
          label: "Read the CPA Practice Advisor report",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/accounting-firms-ai-adoption-no-policy",
        label: "Accounting firms and AI policies",
        text: "A post: how many firms use AI without a written policy.",
      },
      {
        href: "/blog/ai-controls-accounting-firm-insurance-premiums",
        label: "AI controls and accounting firm insurance",
        text: "A post: why your accountant's AI controls matter.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    cta: {
      title: "Want AI in your books with a clear review step?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at where AI helps with your accounting, and who checks the results. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/do-accountants-check-ai-output-hero.webp",
        width: 1600,
        height: 900,
        alt: "An accountant reviewing a printed report line by line with a pen at night, a faint ember glow from the laptop beside the paper.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "where-ai-review-is-patchy",
        image: {
          src: "/images/blog/do-accountants-check-ai-output-review.webp",
          width: 1600,
          height: 900,
          alt: "Two colleagues comparing an AI-prepared report with the original invoices at a desk under a lamp.",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "blue-j-deloitte-canada-ai-tax-research",
    title: "AI tax research: Blue J and Deloitte Canada sign a multi-year deal.",
    seoTitle: "AI Tax Research: Blue J and Deloitte Canada Deal",
    description:
      "Blue J and Deloitte Canada signed a multi-year AI tax research deal for 1,500+ professionals. See what to ask your own accountant about AI.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-25",
    dateModified: "2026-11-30",
    lead: "AI tax research is moving into the big advisory firms. On 19 November 2026, Blue J announced a multi-year enterprise agreement with Deloitte Canada. It puts AI-powered tax research in front of more than 1,500 tax and legal professionals. If you use an accountant, this is a good moment to ask how they use AI, and how it fits with [AI accounting](/services/ai-accounting) in your own business.",
    glance: [
      "Blue J and Deloitte Canada signed a multi-year deal for AI tax research across Canada, covering more than 1,500 tax and legal professionals.",
      "The stated aim is faster, verifiable research and more time for advisory work, while keeping accuracy and defensibility.",
      "Blue J also raised a US$176 million Series E days earlier. The professional still keeps responsibility for the advice.",
    ],
    sections: [
      {
        id: "what-the-ai-tax-research-deal-covers",
        title: "What the AI tax research deal covers",
        paragraphs: [
          "Blue J announced the agreement from Toronto on 19 November 2026. It delivers AI-powered tax research across Canada to Deloitte Canada's team of more than 1,500 tax and legal professionals. Blue J says its research product is used by more than 6,500 organizations worldwide. That figure is the company's own claim.",
          "Select Deloitte Canada proprietary research content is integrated into the practitioner experience on the Blue J platform. It excludes client-specific information. A Model Context Protocol (MCP) integration also connects Blue J into Deloitte's own practitioner environment. It sits alongside tailored agentic workflows and more than 150 Deloitte-built codified skills and sub-agents, available to all Deloitte tax practitioners.",
          "Deloitte Canada first chose Blue J for its AI capabilities and its curated library of authoritative tax sources.",
        ],
      },
      {
        id: "accuracy-and-defensibility",
        title: "Accuracy and defensibility come first",
        paragraphs: [
          "The stated aim is faster, verifiable research support, consistent quality, and more time for higher-value advisory work, \"while maintaining the highest standards of accuracy and defensibility\".",
          "Stephen Lopes, Deloitte Canada's tax technology commercialization leader, said: \"we are deliberate in how we adopt AI, particularly in high-stakes areas like tax, where accuracy and defensibility are paramount\". Blue J CEO Benjamin Alarie said: \"Tax is complex, global, and high-stakes. Professionals need clarity they can stand behind.\"",
        ],
      },
      {
        id: "blue-j-funding",
        title: "Blue J's US$176 million raise",
        paragraphs: [
          "The deal came days after Blue J's US$176 million Series E in November 2026, led by JMI Equity. The Goodwin release is dated 18 November 2026, and LawNext, BetaKit and Accounting Today covered it.",
          "CPA Practice Advisor reports, as a company claim, that annual recurring revenue grew 165% in the 15 months after the 2025 Series D. The team doubled in a year and is expected to pass 200 employees by year end.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "You will probably never use Blue J yourself. But the firms advising you are moving to AI research tools that cite authoritative sources, and that is the right way to do it. AI does the legwork. The professional keeps responsibility.",
        "It fits a wider pattern. See our posts on [KPMG's AI audit](/blog/kpmg-clara-intelligence-ai-audit) and on [AI controls and accounting firm insurance](/blog/ai-controls-accounting-firm-insurance-premiums). Firms are adopting AI, and the careful ones keep a person in charge.",
        "So ask your accountant four plain questions. Which AI do you use? Are answers checked against the sources? Where is my data processed? Does the time saved show up in my bill or in better advice? A good accountant will have clear answers.",
      ],
    },
    forYou: [
      "Owners: ask which AI your accountant uses, and whether answers are verified against sources.",
      "Owners: ask where your data is processed, and whether time saved shows up in your bill or advice. Tidy books help too, such as regular [bank reconciliation](/use-cases/automated-bank-reconciliation).",
      "Accountants: AI research does the legwork. You keep responsibility for the answer.",
    ],
    source: {
      publisher: "Blue J, with CPA Practice Advisor and LawNext",
      title: "Blue J and Deloitte Canada Expand Strategic Collaboration",
      note: "Blue J announcement, Toronto, 19 November 2026, CPA Practice Advisor, 20 November 2026, and LawNext on the US$176 million Series E.",
      links: [
        {
          href: "https://www.bluej.com/blog/blue-j-deloitte-canada-expand-strategic-collaboration",
          label: "Read the Blue J announcement",
        },
        {
          href: "https://www.cpapracticeadvisor.com/2026/11/20/blue-j-and-deloitte-canada-expand-collaboration/194422/",
          label: "Read the CPA Practice Advisor report",
        },
        {
          href: "https://www.lawnext.com/2026/11/tax-research-platform-blue-j-raises-176m-to-expand-its-agentic-ai-and-reach-new-markets.html",
          label: "Read the LawNext funding report",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/kpmg-clara-intelligence-ai-audit",
        label: "KPMG's AI audit",
        text: "A post: agents that check every transaction in selected areas.",
      },
      {
        href: "/blog/ai-controls-accounting-firm-insurance-premiums",
        label: "AI controls and accounting firm insurance",
        text: "A post: why your accountant's AI controls matter.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is Blue J?",
        answer:
          "Blue J is an AI-powered tax research platform used by tax and legal professionals. The company says its research product is used by more than 6,500 organizations worldwide, a figure that is its own claim. In November 2026, Blue J raised a US$176 million Series E led by JMI Equity and signed a multi-year deal with Deloitte Canada.",
      },
      {
        question: "What did Blue J and Deloitte Canada agree on AI tax research?",
        answer:
          "On 19 November 2026, Blue J announced a multi-year enterprise agreement that delivers AI-powered tax research across Canada to more than 1,500 Deloitte Canada tax and legal professionals. Select Deloitte proprietary research content, excluding client-specific information, is integrated on the Blue J platform, and a Model Context Protocol (MCP) integration connects Blue J to Deloitte's practitioner environment.",
      },
      {
        question: "Why did Deloitte Canada choose Blue J for AI tax research?",
        answer:
          "Deloitte Canada first chose Blue J for its AI capabilities and its curated library of authoritative tax sources. The stated aim of the deal is faster, verifiable research, consistent quality and more time for advisory work, while keeping the highest standards of accuracy and defensibility. The professional still keeps responsibility for the advice.",
      },
      {
        question: "What should I ask my accountant about AI tax research?",
        answer:
          "In my opinion, ask four plain questions. Which AI do you use? Are answers checked against the sources? Where is my data processed? Does the time saved show up in my bill or in better advice? A good accountant will have clear answers. This is my view, not a finding of Blue J, Deloitte or the reports.",
      },
    ],
    cta: {
      title: "Want to use AI in your books with a person in charge?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at where AI helps with your accounting, and who reviews the results. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/blue-j-deloitte-canada-ai-tax-research-hero.webp",
        width: 1600,
        height: 900,
        alt: "A tax professional reviewing a tax code printout beside a glowing ember AI assistant in a dark office",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "accuracy-and-defensibility",
        image: {
          src: "/images/blog/blue-j-deloitte-canada-ai-tax-research-review.webp",
          width: 1600,
          height: 900,
          alt: "An accountant and a small business owner checking sourced tax research on a laptop",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "kpmg-clara-intelligence-ai-audit",
    title: "AI audit: KPMG's agents now check every transaction in some areas.",
    seoTitle: "AI Audit: KPMG Clara Intelligence Explained",
    description:
      "KPMG is rolling out KPMG Clara intelligence, an AI audit that checks 100% of transactions in selected areas. See what it means for your business.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-24",
    dateModified: "2026-11-29",
    lead: "An AI audit is no longer a pilot idea. On 17 November 2026, KPMG announced the U.S. rollout of KPMG Clara intelligence (KCi), which it calls an \"AI-enabled, human-assured audit\". Its agents analyze 100% of transactions in selected audit areas. Here is what AI in audit could mean if your accountant or auditor works this way.",
    glance: [
      "KPMG built AI agents into its audit platform. Auditors keep responsibility for review and final judgment.",
      "In selected audit areas, KCi analyzes 100% of transactions. That does not mean whole audits are automated.",
      "On some engagements this has shortened timelines by up to three and a half weeks and cut manual document retrieval for clients.",
    ],
    sections: [
      {
        id: "what-kpmg-announced",
        title: "What KPMG announced about AI in audit",
        paragraphs: [
          "KPMG LLP, the U.S. audit, tax and advisory firm, announced the U.S. rollout of KCi. It is built on KPMG Clara, the firm's global smart audit platform, which brings together AI, data, workflow, collaboration and KPMG's methodology. It is not a standalone tool. It puts specialized agents directly into auditor workflows, connecting client data, technical knowledge, risk assessment and substantive procedures.",
          "The agents handle routine tasks and first-pass documentation. Auditors spend more time on direction, supervision and review, and that review moves earlier in the audit. Christian Peo, Vice Chair, Audit and Assurance at KPMG U.S., said: \"Auditor judgment cannot be automated, but technology helps remove barriers between data, analysis and action.\"",
          "Two examples. In risk assessment and planning, agents draft preliminary risk considerations and first-pass documentation. In engagement orchestration, they help coordinate milestones and information requests, which gives client accounting teams more visibility.",
        ],
      },
      {
        id: "ai-audit-full-population-transaction-analysis",
        title: "AI audit of every transaction, in selected areas",
        paragraphs: [
          "In selected audit areas, automated data pipelines analyze 100% of transaction populations. They identify outliers, trends and anomalies for auditors to investigate. KPMG says that on some engagements this has shortened timelines by up to three and a half weeks. It has also removed the need for clients to manually retrieve volumes of individual support documents.",
          "The 100% applies only to those selected areas, not to whole audits. KCi also supports audit testing, automating elements of control testing and sample evaluation. Auditors are responsible for reviewing and evaluating the results.",
        ],
      },
      {
        id: "human-assured-and-governed",
        title: "Human assured, and how it is governed",
        paragraphs: [
          "KCi runs in a governed environment grounded in KPMG audit methodology, professional standards and the firm's Trusted AI framework. Traceability lets teams inspect the underlying data sources, evaluate outputs and independently corroborate findings before they enter the system of record.",
          "KPMG aims to deploy KCi in all private company audits in 2027 and plans a phased rollout for public company audits. In 2026 it reached more than 125 U.S. teams and 500 teams globally. It rests on KPMG's own capabilities plus enterprise technologies from relationships with Anthropic, Google Cloud, Microsoft and OpenAI. Nearly 1,000 audit interns trained this year on professional skepticism and evaluating AI-assisted work.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "This is one firm's announcement, not a rule for every accountant. But the direction is clear. If your accountant or auditor uses tools like this, expect fewer document requests, possibly shorter timelines and odd items surfaced earlier.",
        "It also means clean books matter more. When every transaction is checked and not just a sample, outliers will be found. Regular [bank reconciliation](/use-cases/automated-bank-reconciliation) and tidy coding are the best preparation, and [AI accounting](/services/ai-accounting) can help with the first pass while a person reviews.",
        "A person still signs off, and that is the right design. See our posts on [Thomson Reuters and AI invoice checking](/blog/thomson-reuters-cocounsel-agentic-tax-compliance) and on [AI controls and accounting firm insurance](/blog/ai-controls-accounting-firm-insurance-premiums). Ask your own accountant how they use AI, and who reviews it.",
      ],
    },
    forYou: [
      "Owners: expect fewer document requests, and keep your records clean, because outliers will be found.",
      "Accountants: the work shifts toward investigating flagged items and judging them.",
      "Everyone: this is one firm's announcement. The 100% applies only to selected audit areas.",
    ],
    source: {
      publisher: "KPMG, with Accounting Today",
      title: "KPMG Unveils Next Era of AI-Enabled, Human-Assured Audit with U.S. Launch of KPMG Clara intelligence (KCi)",
      note: "KPMG press release, New York, 17 November 2026, and Accounting Today, \"Tech news: KPMG debuts Clara Intelligence\".",
      links: [
        {
          href: "https://kpmg.com/us/en/media/news/kpmg-unveils-next-era-of-ai-enabled-human-assured-audit-with-us-launch-of-kpmg-clara-intelligence.html",
          label: "Read the KPMG press release",
        },
        {
          href: "https://www.accountingtoday.com/list/tech-news-kpmg-debuts-clara-intelligence",
          label: "Read the Accounting Today roundup",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/use-cases/automated-bank-reconciliation",
        label: "Use case: automated bank reconciliation",
        text: "Keep the books clean with transactions matched and exceptions flagged for a person.",
      },
      {
        href: "/blog/thomson-reuters-cocounsel-agentic-tax-compliance",
        label: "AI tax compliance and Thomson Reuters",
        text: "A post: invoices checked as they happen.",
      },
      {
        href: "/blog/ai-controls-accounting-firm-insurance-premiums",
        label: "AI controls and accounting firm insurance",
        text: "A post: why your accountant's AI controls matter.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is KPMG Clara?",
        answer:
          "KPMG Clara is KPMG's global smart audit platform, which brings together AI, data, workflow, collaboration and KPMG's methodology. It is the base for KPMG Clara intelligence (KCi), the AI-enabled, human-assured audit that KPMG announced for the U.S. on 17 November 2026. In 2026, KCi reached more than 125 U.S. teams and 500 teams globally.",
      },
      {
        question: "What is KPMG Clara intelligence (KCi)?",
        answer:
          "KPMG Clara intelligence (KCi) is KPMG's AI-enabled, human-assured audit, built on its KPMG Clara smart audit platform. On 17 November 2026, KPMG announced its U.S. rollout. It puts specialized AI agents directly into auditor workflows, where they handle routine tasks and first-pass documentation, while auditors direct, supervise and review the work.",
      },
      {
        question: "Does the KPMG AI audit check every transaction?",
        answer:
          "No. KCi analyzes 100% of transactions only in selected audit areas, not across whole audits. In those areas, automated data pipelines identify outliers, trends and anomalies for auditors to investigate. KPMG says this has shortened timelines on some engagements by up to three and a half weeks and cut manual document retrieval for clients.",
      },
      {
        question: "Who is responsible for an AI audit with KCi, the AI or the auditors?",
        answer:
          "The auditors are responsible, not the AI. KPMG calls KCi a human-assured audit: auditors keep responsibility for review and final judgment, and they evaluate the AI's results. Traceability lets teams inspect data sources and independently corroborate findings before they enter the system of record. As KPMG's Christian Peo put it, auditor judgment cannot be automated.",
      },
      {
        question: "How should a business owner prepare if their auditor uses AI?",
        answer:
          "In my opinion, keep your books reconciled and coded correctly all year. When every transaction in an area is checked rather than a sample, outliers will be found. Reconcile bank and card accounts regularly, code transactions consistently and keep support documents easy to find. This is my view, not a finding of KPMG or Accounting Today.",
      },
    ],
    cta: {
      title: "Want your books ready for AI-assisted checks?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at how your records are kept today, and where AI helps with a person in charge. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/kpmg-clara-intelligence-ai-audit-hero.webp",
        width: 1600,
        height: 900,
        alt: "A professional in a dark city office at night holding a tablet while glowing ember lines carry pages of ledgers and receipts across a long desk.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "ai-audit-full-population-transaction-analysis",
        image: {
          src: "/images/blog/kpmg-clara-intelligence-ai-audit-review.webp",
          width: 1600,
          height: 900,
          alt: "Hands marking a printed ledger with a pen beside a laptop showing glowing ember markers on a data map, in a dim lamp-lit office.",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "thomson-reuters-cocounsel-agentic-tax-compliance",
    title: "AI tax compliance: Thomson Reuters wants every invoice checked as it happens.",
    seoTitle: "AI Tax Compliance: Thomson Reuters CoCounsel Explained",
    description:
      "Thomson Reuters is bringing agentic AI to tax compliance and AI invoice checking in 2027. See what it does and what small businesses can do now.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-23",
    dateModified: "2026-11-28",
    lead: "AI tax compliance is moving from year-end clean-up to checking each invoice as it happens. On 17 November 2026, at its Synergy conference in Las Vegas, Thomson Reuters announced it is bringing CoCounsel agentic AI to tax and transactional compliance. This is a vendor announcement, and the new workflows are designed, not yet released. Here is what it means for a small business.",
    glance: [
      "Thomson Reuters expanded CoCounsel across tax and transactional compliance. The review, the sign-off and the judgment stay with professionals.",
      "The new agentic workflows for direct tax and transactional compliance begin to roll out in 2027.",
      "The idea is to check every customer, vendor and invoice as it is set up, so errors are fixed at the source.",
    ],
    sections: [
      {
        id: "what-thomson-reuters-announced",
        title: "What Thomson Reuters announced",
        paragraphs: [
          "Thomson Reuters announced it at Synergy, its event for corporate, tax, audit, accounting and legal professionals. The aim is to bring agentic AI into more of the workflows tax professionals use every day.",
          "There is a reason for the push. The 2026 State of the Corporate Tax Department report, from the Thomson Reuters Institute and Tax Executives Institute (October 2026), found that 62% of tax leaders said their departments made limited or no progress adopting automation and AI over the past year.",
        ],
      },
      {
        id: "ai-invoice-checking-at-the-source",
        title: "AI invoice checking at the source",
        paragraphs: [
          "Thomson Reuters says most tax teams still find out an invoice was wrong when it comes back rejected, or when a correction lands in next month's return. New e-invoicing and digital reporting rules are raising the stakes.",
          "The new transactional compliance workflows bring indirect tax, e-invoicing through the Pagero network and global trade together, so CoCounsel has one view of each transaction. They are designed to check each customer, vendor and product as they are set up, and every invoice before it reaches the tax authority. They are also designed to reconcile later changes against the books and prefill the return for review.",
          "Ray Grove, Head of Product, Transactional Compliance, said: \"The goal is to get every transaction right the first time.\" A mistake is fixed once. What reaches the end of the period is a short list of exceptions for the professional to work. A professional approves the return before anything is filed.",
        ],
      },
      {
        id: "direct-tax-and-the-fiduciary-grade-standard",
        title: "Direct tax, and a standard for trust",
        paragraphs: [
          "For direct tax, the new workflow is designed to prepare common quarter-end workpapers with the research beside each calculation. It carries the work into ONESOURCE Tax Provision, drafts footnote and disclosure language and builds board-ready materials for review. Teams start from a cited draft, with each figure traceable to its source.",
          "Thomson Reuters says it builds to its Fiduciary-Grade AI standard. The AI works from authoritative sources and shows its steps. Tax engines calculate by rule, so the same inputs give the same number. A professional verifies and signs a draft.",
          "Already launched: ONESOURCE Indirect Compliance, which Thomson Reuters says cuts routine reporting time by up to 65%. That is a company claim.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "These tools are aimed at corporate tax teams first, and the rollout starts in 2027. But the idea travels well. Check every invoice as it is created. Fix mistakes at the source. Hand a person a short list of exceptions. Let that person sign.",
        "A small business can already do a version of that with [AI accounting](/services/ai-accounting). One example is [AI accounts payable invoice capture](/use-cases/ai-accounts-payable-invoice-capture), where supplier invoices become draft bills and a person approves them. A person always reviews, which is also the point of our post on [AI controls and accounting firm insurance](/blog/ai-controls-accounting-firm-insurance-premiums).",
        "Owners, ask where mistakes get caught today: at the source, or at month end?",
      ],
    },
    forYou: [
      "Owners: a wrong invoice is cheaper to fix when it is created than when it comes back rejected.",
      "Accountants: expect work to shift from finding errors to reviewing exceptions and signing.",
      "Everyone: this is a vendor announcement. Rollout begins in 2027.",
    ],
    source: {
      publisher: "Thomson Reuters, with CPA Practice Advisor",
      title: "Thomson Reuters Brings CoCounsel Agentic AI to the Tax and Compliance Products Professionals Trust",
      note: "Thomson Reuters press release, 17 November 2026, and CPA Practice Advisor, \"Thomson Reuters Expands CoCounsel Agentic AI to Tax and Compliance Products\", 17 November 2026.",
      links: [
        {
          href: "https://www.thomsonreuters.com/en/press-releases/2026/november/thomson-reuters-brings-cocounsel-agentic-ai-to-the-tax-and-compliance-products-professionals-trust",
          label: "Read the Thomson Reuters press release",
        },
        {
          href: "https://www.cpapracticeadvisor.com/2026/11/17/thomson-reuters-brings-cocounsel-agentic-ai-to-the-tax-and-compliance-products-professionals-trust/194164/",
          label: "Read the CPA Practice Advisor article",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/use-cases/ai-accounts-payable-invoice-capture",
        label: "Use case: accounts payable invoice capture",
        text: "Supplier invoices become draft bills, checked for duplicates and routed for approval.",
      },
      {
        href: "/blog/ai-controls-accounting-firm-insurance-premiums",
        label: "AI controls and accounting firm insurance",
        text: "A post: why your accountant's AI controls matter.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question:
          "What is Thomson Reuters CoCounsel for tax, and how does it use AI for tax research?",
        answer:
          "CoCounsel is Thomson Reuters' agentic AI, and on 17 November 2026 the company announced it is bringing CoCounsel to its tax and compliance products. For direct tax, the new workflow is designed to prepare quarter-end workpapers with the research beside each calculation. The AI works from authoritative sources and shows its steps, and each figure is traceable to its source.",
      },
      {
        question: "When will the CoCounsel agentic tax compliance workflows be available?",
        answer:
          "The new agentic workflows for direct tax and transactional compliance begin to roll out in 2027. When Thomson Reuters announced them at its Synergy conference in Las Vegas on 17 November 2026, they were designed, not yet released. ONESOURCE Indirect Compliance has already launched, and Thomson Reuters claims it cuts routine reporting time by up to 65%.",
      },
      {
        question: "How does AI invoice checking work in CoCounsel transactional compliance?",
        answer:
          "The workflows are designed to check each customer, vendor and product as it is set up, and every invoice before it reaches the tax authority. They join indirect tax, e-invoicing through the Pagero network and global trade into one view of each transaction, then prefill the return for review. A professional approves the return before anything is filed.",
      },
      {
        question: "What can a small business learn from AI tax compliance tools like CoCounsel?",
        answer:
          "In my opinion, a small business can borrow the idea, even though these tools target corporate tax teams first. Check every invoice as it is created, fix mistakes at the source, hand a person a short list of exceptions and let that person sign. This is my view, not a finding of Thomson Reuters.",
      },
    ],
    cta: {
      title: "Want invoices checked before they cause problems?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at how your invoices are handled today, and where AI helps with a person in charge. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/thomson-reuters-cocounsel-agentic-tax-compliance-hero.webp",
        width: 1600,
        height: 900,
        alt: "A business owner in a dark office at night reviewing printed invoices while a faint ember light traces across the pages.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "ai-invoice-checking-at-the-source",
        image: {
          src: "/images/blog/thomson-reuters-cocounsel-agentic-tax-compliance-review.webp",
          width: 1600,
          height: 900,
          alt: "Two accountants reviewing a short list of flagged items on a laptop and a printed return at night.",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "ai-controls-accounting-firm-insurance-premiums",
    title: "AI risk and accounting firm insurance: why your accountant's AI controls matter.",
    seoTitle: "AI Risk and Accounting Firm Insurance: What to Ask",
    description:
      "Insurers now look at AI risk when pricing accounting firm insurance (E&O). See what that means and the fair question to ask your accountant.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-22",
    dateModified: "2026-11-22",
    lead: "AI risk and accounting firm insurance are now linked. CPA Practice Advisor reported on 20 November 2026 that insurers increasingly look at how firms use AI when they set errors and omissions (E&O) premiums and terms. Here is what that means, and one fair question to ask your accountant.",
    glance: [
      "Insurers increasingly factor in how businesses use AI when setting premiums and terms. For US accounting firms, lower premiums depend on managing AI risks and showing the controls.",
      "ScienceSoft predicts 60 to 80 percent of new E&O and cyber policies and renewals will weigh AI risks by 2028. That is a prediction.",
      "The article lists four measures: an AI inventory, human review, data protection and monitoring.",
    ],
    sections: [
      {
        id: "what-insurers-are-looking-at",
        title: "What AI risk means for accounting firm insurance",
        paragraphs: [
          "The article is by Vital Soupel in CPA Practice Advisor. It says domain studies indicate roughly 87 percent of accounting service providers already use at least one AI tool. Most top-tier and midsize US CPA firms carry E&O insurance, and 88 percent of CPAs report dedicated cyber liability coverage.",
          "ScienceSoft, an AI transformation company that works with the insurance industry, says differences in AI governance practice can mean a 15 to 40 percent variation in premiums for AI adopters.",
        ],
      },
      {
        id: "inventory-and-human-review",
        title: "Know your AI, and keep a person in charge",
        paragraphs: [
          "First, build an AI inventory. Record the provider, purpose, data access, whether the AI can act on its own, and who oversees it. Then write a policy on approved tools, what data staff may enter, and what is prohibited. Drafting internal agendas without confidential data is low risk. A largely autonomous AI agent doing tax research is higher risk.",
          "Second, make human review mandatory for client-facing AI output. Qualified accountants should still review AI-generated tax returns and financial advice. Keep workflow logs, corrections and approvals in engagement files.",
        ],
      },
      {
        id: "data-and-monitoring",
        title: "Protect the data, then watch the results",
        paragraphs: [
          "Third, secure sensitive data before it enters AI workflows. Use encryption, multi-factor authentication and role-based access, and check vendors on where data is stored, whether it trains models and how long it is kept. Internal Revenue Code Section 7216 restricts how return preparers use and disclose tax return data, so sharing it with third-party AI providers may raise compliance concerns.",
          "Fourth, monitor performance. Track reviewer correction rates, transaction matching accuracy and exception rates. Set alerts for error spikes, and be ready to suspend a tool that keeps misclassifying transactions.",
        ],
      },
      {
        id: "what-good-controls-can-and-cannot-do",
        title: "What good controls can and cannot do",
        paragraphs: [
          "A strong AI risk programme will not automatically earn a discount. Pricing still depends on service scope, claims history, coverage limits and insurer appetite. But good controls and records may help a firm challenge an unfavourable risk assessment and negotiate better terms.",
          "Earlier Accounting Today reporting says insurers broadly see AI as a source of risk needing strong governance, not a risk reducer. An Aon risk control lead reported no substantive AI-linked claims at accounting firms so far. CAMICO, a CPA firm insurer, says a short written AI policy is the foundation.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "Your accountant's insurance is a safety net behind the work they do on your books. Before you hand over bank feeds, payroll or tax data, ask three plain questions. Do you have a written AI policy? Does a person review AI output? How do you protect my data?",
        "It is a fair question. Our post on [firms using AI without a policy](/blog/accounting-firms-ai-adoption-no-policy) shows why it is worth asking. Another covers [clients checking their accountant's work with AI](/blog/clients-check-accountants-with-ai).",
        "For invoices, bank matching and reports with a person reviewing, see [AI accounting](/services/ai-accounting).",
      ],
    },
    forYou: [
      "Owners: ask your accountant whether they have a written AI policy, a human review step and a data-protection setup.",
      "Accountants: an AI inventory, review records and monitoring may help you show insurers your controls. A discount is not guaranteed.",
      "Everyone: good controls protect your data first.",
    ],
    source: {
      publisher: "CPA Practice Advisor, with Accounting Today and CAMICO",
      title: "How AI Risks Can Affect Accounting Firms' E&O Insurance",
      note: "Vital Soupel, CPA Practice Advisor, 20 November 2026. Also earlier Accounting Today reporting, \"Insurers eyeing AI risk at CPA firms\", and CAMICO's guidance on generative AI.",
      links: [
        {
          href: "https://www.cpapracticeadvisor.com/2026/11/20/how-ai-risks-can-affect-accounting-firms-eo-insurance/194470/",
          label: "Read the CPA Practice Advisor article",
        },
        {
          href: "https://www.accountingtoday.com/news/insurers-eyeing-ai-risk-at-cpa-firms",
          label: "Read the Accounting Today report",
        },
        {
          href: "https://camico.com/?p=12203",
          label: "Read the CAMICO generative AI guidance",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/accounting-firms-ai-adoption-no-policy",
        label: "AI policy for accounting firms",
        text: "A post: most firms use AI, few have a policy.",
      },
      {
        href: "/blog/clients-check-accountants-with-ai",
        label: "AI accounting clients are checking their accountant's work",
        text: "A post: what clients want to know about AI in their books.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    cta: {
      title: "Want AI in your books, with a person in charge?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at your invoices, bank feeds and reports, and where AI helps. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-controls-accounting-firm-insurance-premiums-hero.webp",
        width: 1600,
        height: 900,
        alt: "A man in a dim office at night reviews a printed insurance policy while a translucent glowing AI figure stands across the desk.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "inventory-and-human-review",
        image: {
          src: "/images/blog/ai-controls-accounting-firm-insurance-premiums-review.webp",
          width: 1600,
          height: 900,
          alt: "A woman accountant at a glass conference table checks AI output on her laptop next to a stamped, approved document.",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "ai-recommends-quickbooks-first",
    title: "Which accounting software does AI recommend? Mostly QuickBooks.",
    seoTitle: "Which Accounting Software Does AI Recommend?",
    description:
      "Which accounting software does AI recommend? A study found QuickBooks in about three in four answers. Use AI as a shortlist, then check fit.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-21",
    dateModified: "2026-12-01",
    lead: "Which accounting software does AI recommend? If you ask ChatGPT or Google AI, the answer is often QuickBooks. A study reported by Accounting Today on 19 November 2026 puts numbers on it. Here is what it found, and how to use the answer.",
    glance: [
      "QuickBooks was named in 75.7% of AI answers to questions that did not name a brand, and it came first 48.1% of the time.",
      "The study asked ChatGPT, Gemini, Google AI Mode and Google AI Overviews 75 real questions, three times each, for 886 answers.",
      "The study's founder says the AI's first pick is \"a shortlist, not a recommendation.\"",
    ],
    sections: [
      {
        id: "what-the-study-found",
        title: "What the study found",
        paragraphs: [
          "Top Search Agency, an SEO firm, published the study \"State of AI Search Visibility for SaaS 2027\". Its accounting category used data collected on 15 November 2026.",
          "The firm asked four AI engines 75 real accounting software questions taken from Google searches. Each question was asked three times. That gave 886 answers, naming 42 different brands.",
        ],
      },
      {
        id: "who-gets-named-first",
        title: "Who gets named, and who comes first",
        paragraphs: [
          "QuickBooks was named in 75.7% of answers to questions that did not name a brand. The study page frames that as a share of all 886 answers, and Accounting Today reports it for brand-neutral questions. Either way, it is about three in four answers.",
          "Next came Xero at 56.7%, Wave at 54.9%, Zoho Books at 52.6%, FreshBooks at 40.5% and Sage at 30.7%.",
          "QuickBooks was named first 48.1% of the time. Wave was first 10.6%, Zoho Books 10.5%, Xero 8.5%, FreshBooks 6.4% and Sage 3.4%. Overall, 70.1% of first mentions went to QuickBooks, Xero or Wave.",
        ],
      },
      {
        id: "free-software-and-head-to-head-questions",
        title: "Free software and head-to-head questions",
        paragraphs: [
          "On questions about free software, Wave was named in 86% of answers, QuickBooks in 44% and Xero in 13%.",
          "Asked \"QuickBooks vs Xero: which is better?\", QuickBooks was named first in all 12 answers. Even for problem questions, such as keeping finances ready for tax season or creating a profit and loss statement, AI tended to recommend QuickBooks.",
        ],
      },
      {
        id: "why-ai-repeats-the-web",
        title: "Why AI repeats the web",
        paragraphs: [
          "QuickBooks was the most mentioned brand on all four engines. The top brand was steady too: ChatGPT gave the same number one brand across three repeated prompts 82.7% of the time, Gemini 70.7%, Google AI Mode 77.3% and AI Overviews 82.6%.",
          "The most cited sources were QuickBooks' own site at 27.2%, YouTube at 24.2%, Wave at 23.9%, Xero at 21.9%, Reddit at 21% and NerdWallet at 18.1%.",
          "Usman Tauqir, founder and CEO of Top Search Agency, said: \"AI assistants don't test software. They repeat what the web already says about it. QuickBooks has the largest US user base and the most reviews, comparisons and 'best accounting software' lists written about it, so it comes up first. That isn't a judgment that it's the better product.\"",
          "One caveat: this is a study by an SEO firm that sells AI visibility services. It measures what AI says, not which product is best.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "Use the AI answer as a shortlist, then check fit. Look at price, bank feeds, what your accountant already uses, whether you need free software, and which country's tax rules you follow. Popular is not the same as right for you.",
        "Ask your accountant before you switch. Our post on [clients checking their accountant's work with AI](/blog/clients-check-accountants-with-ai) shows why a human check still matters.",
        "For invoices, bank matching and reports, see [AI accounting](/services/ai-accounting). For a recent example of AI inside accounting tools, read our post on [ChatGPT for Accounting](/blog/chatgpt-for-accounting-launch).",
      ],
    },
    forYou: [
      "Owners: treat the AI's first pick as a shortlist of two or three, then compare price, bank feeds and free needs.",
      "Accountants: expect clients to arrive with an AI-picked tool, and ask what fits their books and tax country.",
      "Everyone: AI repeats what the web says most. It does not test the software for you.",
    ],
    source: {
      publisher: "Accounting Today, with Top Search Agency",
      title: "AI accounting software recommendations favor narrow band of prominent brands",
      note: "Accounting Today, 19 November 2026, and the Top Search Agency study \"State of AI Search Visibility for SaaS 2027\", accounting category, with data collected on 15 November 2026.",
      links: [
        {
          href: "https://www.accountingtoday.com/news/ai-accounting-software-recommendations-favor-narrow-band-of-prominent-brands",
          label: "Read the Accounting Today report",
        },
        {
          href: "https://topsearchagency.com/ai-search-visibility-study/accounting/",
          label: "Read the Top Search Agency study",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/chatgpt-for-accounting-launch",
        label: "ChatGPT for Accounting: what to do",
        text: "A post: what the launch means for owners and accountants.",
      },
      {
        href: "/blog/clients-check-accountants-with-ai",
        label: "AI accounting clients are checking their accountant's work",
        text: "A post: what clients want to know about AI in their books.",
      },
      {
        href: "/blog/quickbooks-in-claude-ledger-access-approval",
        label: "QuickBooks in Claude can now edit your ledger",
        text: "A post: Claude proposes ledger changes, the owner approves them.",
      },
      {
        href: "/blog/chatgpt-search-ranking-relevance-recency-intent",
        label: "How ChatGPT search ranks web results",
        text: "A post: OpenAI says relevance, recency and intent shape which results appear.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "Which accounting software does AI recommend most?",
        answer:
          "Mostly QuickBooks. In a Top Search Agency study reported by Accounting Today on 19 November 2026, QuickBooks was named in 75.7% of AI answers to questions that did not name a brand, and it was named first 48.1% of the time. Xero, Wave and Zoho Books were the next most mentioned.",
      },
      {
        question: "How was the AI accounting software study done?",
        answer:
          "Top Search Agency, an SEO firm, asked four AI engines, ChatGPT, Gemini, Google AI Mode and Google AI Overviews, 75 real accounting software questions taken from Google searches. Each question was asked three times, giving 886 answers that named 42 brands. The accounting data was collected on 15 November 2026.",
      },
      {
        question: "Why does AI recommend QuickBooks first?",
        answer:
          "Because AI repeats what the web already says, according to the study's founder. Usman Tauqir of Top Search Agency said QuickBooks has the largest US user base and the most reviews, comparisons and lists written about it, so it comes up first, which is not a judgment that it is the better product.",
      },
      {
        question: "Should I choose the accounting software AI recommends?",
        answer:
          "In my opinion, use the AI's answer as a shortlist of two or three, not a decision. Then compare price, bank feeds, what your accountant already uses, whether you need free software and which country's tax rules you follow. Ask your accountant before you switch. This is my view, not a finding of the study.",
      },
    ],
    cta: {
      title: "Not sure which tool fits your books?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at your invoices, bank feeds and reports, and where AI helps. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-recommends-quickbooks-first-hero.webp",
        width: 1600,
        height: 900,
        alt: "A small business owner at a night desk asking an AI assistant which accounting software to choose, with a warm ember glow from the screen",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "free-software-and-head-to-head-questions",
        image: {
          src: "/images/blog/ai-recommends-quickbooks-first-review.webp",
          width: 1600,
          height: 900,
          alt: "An accountant and a business owner comparing accounting software options on a laptop, an ember light tracing the shortlist",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "chatgpt-for-accounting-launch",
    title: "ChatGPT for Accounting: what small businesses and accountants should do.",
    seoTitle: "ChatGPT for Accounting: What to Do With It",
    description:
      "ChatGPT for Accounting launched on 18 November 2026. It drafts entries and reconciles bank lines, and a person approves. What owners should do.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-20",
    dateModified: "2026-11-30",
    lead: "OpenAI launched ChatGPT for Accounting on 18 November 2026. It is a free Accounting plugin, plus partner plugins for QuickBooks, Xero, NetSuite and more. It prepares drafts, and a person approves every change. Here is what it does, and what to do with it.",
    glance: [
      "ChatGPT for Accounting combines a free Accounting plugin from OpenAI with partner plugins for QuickBooks Online, Xero, Oracle NetSuite, BILL, FreshBooks, Rillet and Campfire.",
      "It can draft entries from invoices and receipts, reconcile bank lines and prepare month-end reports. OpenAI says \"You make the final call.\"",
      "Outside benchmarks say AI is not yet reliable enough to close the books alone, so a review step matters.",
    ],
    sections: [
      {
        id: "what-chatgpt-for-accounting-does",
        title: "What ChatGPT for Accounting does",
        paragraphs: [
          "OpenAI announced it on 18 November 2026 through the official ChatGPT account on X, one day after ChatGPT for Sales. It targets invoice and receipt entries, bank reconciliation, month-end and client reports, data entry and audit preparation.",
          "OpenAI said it can prepare draft entries from invoices and receipts, suggest account classifications and flag unclear information. It can pull together invoices, bank statements and payment records from connected apps, emails and files.",
        ],
      },
      {
        id: "month-end-and-reusable-skills",
        title: "Month-end reports and reusable skills",
        paragraphs: [
          "At month-end, it can use your existing templates and records to prepare reports, explain key changes and point to supporting information. It can flag possible duplicate entries, missing information and unexplained differences.",
          "You can save templates, instructions and review procedures as reusable skills, then repeat them each month.",
        ],
      },
      {
        id: "a-person-approves-every-change",
        title: "A person approves every change",
        paragraphs: [
          "OpenAI says: \"You make the final call.\" Users check records, calculations and suggested classifications before approving. OpenAI's help page says to compare proposed entries with the original invoices. If an entry status is unclear, check the accounting app before retrying, to avoid a duplicate.",
          "On privacy, OpenAI said information from ChatGPT Business and Enterprise is not used to train its models by default. Workspace admins control which apps are enabled.",
        ],
      },
      {
        id: "setup-and-where-xero-fits",
        title: "Setup, and where Xero fits",
        paragraphs: [
          "It runs in the ChatGPT desktop app, with computer use set up. Business members can install Accounting without admin approval. In Enterprise, an admin must approve it first. The plugin is free, but usage varies by plan. You upload an Excel template and files, or connect an accounting app.",
          "Xero also expanded its OpenAI integration, so accountants can start month-end close reviews inside ChatGPT using live Xero data. Actions are taken back in Xero, \"where your ledger lives and where every change stays traceable.\" Xero says this is currently available in the US.",
        ],
      },
      {
        id: "how-reliable-is-it",
        title: "How reliable is it?",
        paragraphs: [
          "i-scoop.eu reports that single tasks often work, but close work is not reliable every time. On the APEX-Accounting benchmark (Mercor with Ramp), the best model solves 21.5% of tasks at least once in eight attempts, and 2.6% every time. The authors wrote: \"An agent that is usually correct but not reliably so cannot yet close the books unsupervised.\"",
          "In one independent test, it matched a $1,465 deposit to $1,500 of receipts less a $35 fee, and left an unexplained $120 debit open.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the sources.",
        "Use it for the first pass, not the last word. Let AI draft invoice entries, match bank lines and prepare the month-end report. Then a person checks each one against the original document.",
        "A clean ledger comes first, because tidy categories and complete records make better drafts. For help, see [AI accounting](/services/ai-accounting).",
        "Accountants: write down your review step. Our post on [Microsoft's accounting skills in Copilot for Excel](/blog/copilot-accounting-skills-excel) shows the same pattern. For work across several apps, [AI agents](/services/ai-agents) can help.",
        "Before you choose, [compare a chat assistant, built-in AI and custom automation](/use-cases/chatgpt-vs-accounting-software-ai-vs-custom-automation).",
      ],
    },
    forYou: [
      "Owners: let AI do the first pass on reconciliation, invoice entry and month-end reports, with a person approving.",
      "Accountants: save your review step as a skill, and compare every entry with the source document.",
      "Everyone: keep the ledger clean. It prepares drafts, not the books.",
    ],
    source: {
      publisher: "OpenAI, with reporting from ANI",
      title: "Using ChatGPT for accounting work",
      note: "OpenAI help centre article, and ANI, \"OpenAI launches accounting plugin for ChatGPT, targets bookkeeping and financial reporting tasks\", 19 November 2026. Further reading: the Xero blog and i-scoop.eu.",
      links: [
        {
          href: "https://help.openai.com/en/articles/20001709-using-chatgpt-for-accounting-work",
          label: "Read the OpenAI help centre article",
        },
        {
          href: "https://www.aninews.in/news/business/openai-launches-accounting-plugin-for-chatgpt-targets-bookkeeping-and-financial-reporting-tasks20261119123610/",
          label: "Read the ANI report",
        },
        {
          href: "https://blog.xero.com/news-events/openai-integration-chatgpt-for-accounting/",
          label: "Further reading: the Xero blog",
        },
        {
          href: "https://www.i-scoop.eu/chatgpt-for-accounting-europe/",
          label: "Further reading: i-scoop.eu",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/copilot-accounting-skills-excel",
        label: "Accounting skills in Copilot for Excel",
        text: "A post: Microsoft puts accounting skills in Copilot for Excel.",
      },
      {
        href: "/blog/clients-check-accountants-with-ai",
        label: "AI accounting clients are checking their accountant's work",
        text: "A post: what clients want to know about AI in their books.",
      },
      {
        href: "/blog/ai-recommends-quickbooks-first",
        label: "Which accounting software does AI recommend?",
        text: "A post: AI names QuickBooks first, so use it as a shortlist.",
      },
      {
        href: "/blog/quickbooks-in-claude-ledger-access-approval",
        label: "QuickBooks in Claude can now edit your ledger",
        text: "A post: Claude proposes ledger changes, the owner approves them.",
      },
      {
        href: "/blog/chatgpt-search-ranking-relevance-recency-intent",
        label: "How ChatGPT search ranks web results",
        text: "A post: OpenAI says relevance, recency and intent shape which results appear.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is ChatGPT for Accounting?",
        answer:
          "ChatGPT for Accounting is a free Accounting plugin from OpenAI, launched on 18 November 2026, plus partner plugins for QuickBooks Online, Xero, Oracle NetSuite, BILL, FreshBooks, Rillet and Campfire. It drafts entries from invoices and receipts, suggests account classifications, reconciles bank lines and prepares month-end reports. A person approves every change.",
      },
      {
        question: "Does ChatGPT for Accounting change my books without my approval?",
        answer:
          "No. It prepares drafts, and a person approves every change. OpenAI says \"You make the final call.\" Users check records, calculations and suggested classifications before approving. OpenAI's help page says to compare proposed entries with the original invoices, and, if an entry status is unclear, to check the accounting app before retrying, to avoid creating a duplicate entry.",
      },
      {
        question: "Is ChatGPT for Accounting reliable enough to close the books?",
        answer:
          "Not on its own, according to outside benchmarks. i-scoop.eu reports that single tasks often work, but close work is not reliable every time. On the APEX-Accounting benchmark from Mercor with Ramp, the best model solves 21.5% of tasks at least once in eight attempts, and only 2.6% every time.",
      },
      {
        question: "How should a small business use ChatGPT for Accounting?",
        answer:
          "In my opinion, use it for the first pass, not the last word. Let AI draft invoice entries, match bank lines and prepare the month-end report, then have a person check each one against the original document. Keep the ledger clean first, because tidy categories make better drafts. This is my view, not OpenAI's.",
      },
    ],
    cta: {
      title: "Want a clean first pass on your books?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at where AI drafts the work, and who reviews it. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/chatgpt-for-accounting-launch-hero.webp",
        width: 1600,
        height: 900,
        alt: "A small business owner at a desk at night reviewing a bank reconciliation on a laptop while a glowing ember figure of AI stands beside them.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "month-end-and-reusable-skills",
        image: {
          src: "/images/blog/chatgpt-for-accounting-launch-review.webp",
          width: 1600,
          height: 900,
          alt: "An accountant checking a month-end report on a screen with an ember glow of AI beside the figures, ready to approve each entry.",
          caption:
            "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "clients-check-accountants-with-ai",
    title: "AI accounting clients are checking their accountant's work.",
    seoTitle: "AI Accounting Clients Check Their Accountant's Work",
    description:
      "AI accounting clients: TaxDome says 74% of clients who use AI have checked, or would check, their accountant's work with AI. What to ask, and what to do.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-19",
    dateModified: "2026-12-02",
    lead: "TaxDome's 2026 Accounting Client Satisfaction Report says 74% of clients who use AI have checked, or would consider checking, their accountant's work with AI. And 93% of clients want to know if their accountant uses AI on their return. So AI accounting clients are now a real group. Here is what the survey found, and what to ask your accountant.",
    glance: [
      "TaxDome says 74% of clients who use AI have checked, or would consider checking, their accountant's work with AI.",
      "93% of clients want to know if their accountant uses AI on their return.",
      "94% say a quick response matters, and 60% feel better knowing a human reviews all the work.",
    ],
    sections: [
      {
        id: "what-the-report-found",
        title: "What the report found",
        paragraphs: [
          "TaxDome surveyed 1,000 US clients who use an accountant or tax professional. This is its second survey of accounting clients, after the first edition in 2024. It was released on November 18, 2026.",
          "The headline: 74% of clients who use AI have checked, or would consider checking, their accountant's work with AI. CPA Practice Advisor adds that 1 in 5 clients (20%) have already used AI to review work their accountant completed. Also, 68% have at least tried AI for taxes or finances. Only 3% have used AI on an actual return.",
        ],
      },
      {
        id: "do-clients-want-to-know-their-accountant-uses-ai",
        title: "Do clients want to know their accountant uses AI?",
        paragraphs: [
          "Yes. 93% of clients want to know if their accountant uses AI on their return. And 60% say knowing a human still reviews all the work would make them comfortable with a service that uses AI.",
          "Clients who have used AI to check their accountant's work are 5 times as likely to feel more confident knowing their accountant uses AI, compared with clients who have never used it.",
        ],
      },
      {
        id: "speed-and-replies",
        title: "Speed and replies matter most",
        paragraphs: [
          "94% of clients say it is very or extremely important that their accountant responds quickly. Only 62% say the same about completing work faster. Among clients who have considered leaving their accountant, 52% rank slow responses in their top three reasons.",
          "Clients may also pay for speed. 95% of business owners spending $10,000 or more a year on accounting would pay more for faster service. Across all clients, the share willing to pay more rose from 20% in 2024 to 53% in 2026.",
        ],
      },
      {
        id: "who-ran-the-report",
        title: "Who ran the report",
        paragraphs: [
          "TaxDome sells practice management software to accounting firms, more than 15,000 of them. So it has a commercial interest. The survey dates, fieldwork vendor and margin of error are not stated, and I found no independent check. Read it as a vendor's view.",
          "Ilya Radzinsky, TaxDome's co-founder and chief product officer, said: \"In the age of AI, the firms that win will be the ones closest to their clients.\"",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the report.",
        "Do not fear this. AI-checked work should make everyone more accurate, and openness wins trust. The best answer to a client with an AI tool is an accountant who uses AI openly and keeps a human reviewing.",
        "If you own a business, ask your accountant three questions. Do you use AI on my books? Who reviews it? How fast do you reply? Our post on [AI policy for accounting firms](/blog/accounting-firms-ai-adoption-no-policy) shows why a clear answer matters.",
        "If you are an accountant, tell clients where you use AI. Reply fast, because replies matter more than speed of work. In busy season, an [AI receptionist for accountants](/use-cases/ai-receptionist-for-accounting-firms) can answer the calls your team cannot take. Use AI to stay close to the client, for example with [AI follow-ups](/services/ai-follow-ups) that keep people informed. For the books themselves, see [AI accounting](/services/ai-accounting).",
      ],
    },
    forYou: [
      "Owners: ask your accountant if they use AI on your books, who reviews it, and how fast they reply.",
      "Accountants: tell clients where AI is used, keep a human reviewing, and reply quickly.",
      "Everyone: AI checks can make the work more accurate, and openness builds trust.",
    ],
    source: {
      publisher: "TaxDome, via PR Newswire",
      title:
        "TaxDome's 2026 Client Report Finds 3 in 4 AI Users Would Fact-Check Their Accountant With AI",
      note: "Press release, November 18, 2026. Also covered by Jason Bramwell in CPA Practice Advisor, November 18, 2026. TaxDome is a software vendor for accounting firms, so it has a commercial interest, and the survey details are not fully stated.",
      links: [
        {
          href: "https://www.prnewswire.com/news-releases/taxdomes-2026-client-report-finds-3-in-4-ai-users-would-fact-check-their-accountant-with-ai-302943247.html",
          label: "Read the TaxDome press release on PR Newswire",
        },
        {
          href: "https://www.cpapracticeadvisor.com/2026/11/18/many-ai-adopting-clients-would-use-ai-to-fact-check-their-accountants-work-taxdome-report-says/194273/",
          label: "Read the article on CPA Practice Advisor",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/chatgpt-for-accounting-launch",
        label: "ChatGPT for Accounting",
        text: "A post: OpenAI's new accounting plugin drafts the work, and a person approves.",
      },
      {
        href: "/blog/accounting-firms-ai-adoption-no-policy",
        label: "AI policy for accounting firms",
        text: "A post: most firms use AI, few have a policy.",
      },
      {
        href: "/blog/numica-buys-retiring-accounting-firms",
        label: "An AI start-up is buying retiring accountants' firms",
        text: "A post: Numica runs small accounting firms on AI, with accountants checking the output.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "Do clients check their accountant's work with AI?",
        answer:
          "Many clients who use AI say they have, or would. TaxDome's 2026 Accounting Client Satisfaction Report says 74% of clients who use AI have checked, or would consider checking, their accountant's work with AI. CPA Practice Advisor adds that 1 in 5 clients, 20%, have already used AI to review work their accountant completed.",
      },
      {
        question: "Do clients want to know if their accountant uses AI?",
        answer:
          "Yes. In TaxDome's survey, 93% of clients want to know if their accountant uses AI on their return. And 60% would be comfortable with a service that uses AI if a human reviews all the work. Clients who checked their accountant's work with AI are 5 times as likely to feel more confident knowing their accountant uses AI.",
      },
      {
        question: "What do accounting clients care about most?",
        answer:
          "A quick response. In TaxDome's survey, 94% of clients say it is very or extremely important that their accountant responds quickly, against 62% for completing work faster. Among clients who have considered leaving their accountant, 52% rank slow responses in their top three reasons. TaxDome sells software to accounting firms, so read it as a vendor's view.",
      },
      {
        question: "How should accountants respond to clients who check their work with AI?",
        answer:
          "In my opinion, use AI openly and keep a human reviewing the work. Tell clients where AI is used, and reply fast, because in the survey replies mattered more than speed of work. AI-checked work should make everyone more accurate, and openness wins trust. This is my view, not a finding of the TaxDome report.",
      },
    ],
    cta: {
      title: "Want to know where AI fits in your books?",
      text: "Book a free 30 minute call or send me a message on Instagram. We can look at where AI helps, and who should review it. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/clients-check-accountants-with-ai-hero.webp",
        width: 1600,
        height: 900,
        alt: "A business owner at a laptop in a dark office reviewing a financial report beside a faint ember-lit AI figure",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "do-clients-want-to-know-their-accountant-uses-ai",
        image: {
          src: "/images/blog/clients-check-accountants-with-ai-review.webp",
          width: 1600,
          height: 900,
          alt: "An accountant and a client at a desk reviewing a ledger together while an ember-lit AI figure checks the numbers",
          caption:
            "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "accounting-firms-ai-adoption-no-policy",
    title: "AI policy for accounting firms: most use AI, few have a policy.",
    seoTitle: "AI Policy for Accounting Firms: Survey | Hiroshi Murakami",
    description:
      "AI policy for accounting firms: Rightworks says 71% use or test AI, but 63% of users have no formal policy. What to ask your accountant.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-18",
    dateModified: "2026-12-10",
    lead: "A new Rightworks survey says 71% of accounting and tax firms now use or test AI, up from 40% in 2024. But 63% of the firms using AI have no formal AI policy. If your accountant uses AI on your [books](/services/ai-accounting), here is what the survey found, what to ask, and why an AI policy for accounting firms should fit on one page.",
    glance: [
      "Rightworks says 71% of accounting and tax firms use or test AI, up from 40% in 2024.",
      "63% of firms using AI lack a formal AI policy, and only 40% are comfortable entering client information into AI tools.",
      "Firms using AI report 39% higher revenue per employee, but that is an association, not proof.",
    ],
    sections: [
      {
        id: "what-the-survey-found",
        title: "What the survey found",
        paragraphs: [
          "Rightworks, a provider of cloud solutions to accounting and tax professionals, ran a seven minute online survey in October 2026. It heard from 206 accounting and tax firms and 224 small and mid-sized businesses. The 2024 comparisons come from its earlier AI Tracker study.",
          "The headline numbers: 71% of firms use or test AI, up from 40% in 2024. And 74% of current AI users save at least two hours a week, up from 47% in 2024. Also, 55% do not expect headcount to change.",
        ],
      },
      {
        id: "why-an-ai-policy-for-accounting-firms-matters",
        title: "Why an AI policy for accounting firms matters",
        paragraphs: [
          "Use is racing ahead of rules. Of the firms using AI, 63% lack a formal AI policy. Ian Williams, CEO of Rightworks, said: \"Adoption has outrun governance as firms fear falling behind their peers.\" He also said: \"Most Firms are embracing AI with good intentions, but habit isn't policy.\"",
          "The firms know the risks. The top concerns are data privacy at 68% and inaccuracy at 62%. Knowledge and training is a distant third at 35%, after topping the list in 2024. Only 40% of AI-using firms are comfortable entering client information into AI tools.",
          "Output needs checking too. 39% of AI-using firms say AI output needs review often or always. The most common safeguard, at 61%, is checking output against original sources such as IRS publications and client records.",
          "Anjan Bagchee, CISO of Rightworks, said: \"Every firm should have a short list of approved AI tools, but few have the resources to build one.\"",
        ],
      },
      {
        id: "strong-association-not-proof",
        title: "A strong association, not proof",
        paragraphs: [
          "Firms actively using AI report 39% higher revenue per employee than firms still testing or not using it. CPA Practice Advisor calls this a \"strong association\". It is not proof that AI caused the gain. Busier, better run firms may simply adopt AI sooner.",
        ],
      },
      {
        id: "who-ran-the-survey",
        title: "Who ran the survey",
        paragraphs: [
          "Rightworks sells compliance and AI tools, so it has a commercial interest in this topic. Read the survey as a vendor's view. The research was previewed at Thomson Reuters Synergy, November 16 to 19, 2026, and the full report is in early access.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the survey.",
        "If you own a small business, your accountant probably uses AI on your books. Ask three questions. Which AI tools do you use on my work? Who checks the output? Where does my data go?",
        "If you are an accountant, write a one page policy this week. List the approved tools. Name who reviews the output. Say what client information may go in, and what may not. Checking against source records is the right habit. It is the same habit as checking an AI-drafted [bank reconciliation](/use-cases/automated-bank-reconciliation) against the statement.",
        "None of this is new. Microsoft's [Copilot accounting skills](/blog/copilot-accounting-skills-excel) still rely on a person to approve the work, and [Numica](/blog/numica-buys-retiring-accounting-firms) has accountants check what its AI produces.",
      ],
    },
    forYou: [
      "Owners: ask your accountant which AI tools they use, who checks the output, and where your data goes.",
      "Accountants: write a one page AI policy this week, with approved tools and a review step.",
      "Everyone: AI can save time, but a person still checks the work.",
    ],
    source: {
      publisher: "CPA Practice Advisor",
      title:
        "AI Use in Accounting Firms Surges 78%, With 39% Higher Revenue Per Employee for Active Users",
      note: "By Isaac M. O'Bannon, November 16, 2026. The survey is the Rightworks AI in Accounting 2026 Benchmark Report. Rightworks is a vendor, so it has a commercial interest.",
      links: [
        {
          href: "https://www.cpapracticeadvisor.com/2026/11/16/ai-use-in-accounting-firms-surges-78-with-39-higher-revenue-per-employee/193930/",
          label: "Read the article on CPA Practice Advisor",
        },
        {
          href: "https://www.rightworks.com/resources/ai-accounting-report/",
          label: "See the Rightworks AI in Accounting 2026 Benchmark Report page",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/blog/copilot-accounting-skills-excel",
        label: "Microsoft is putting accounting skills inside Excel's Copilot",
        text: "A post: what Copilot drafts, and who approves it.",
      },
      {
        href: "/blog/numica-buys-retiring-accounting-firms",
        label: "An AI start-up is buying retiring accountants' firms",
        text: "A post: Numica runs small accounting firms on AI, with accountants checking the output.",
      },
      {
        href: "/blog/clients-check-accountants-with-ai",
        label: "AI accounting clients are checking their accountant's work",
        text: "A post: TaxDome says most clients who use AI would check their accountant with AI.",
      },
      {
        href: "/blog/employees-using-unapproved-ai-tools-small-business-bookkeeping-data",
        label: "Employees using unapproved AI tools",
        text: "A post: a vendor survey on personal AI tools at work, and how to keep bookkeeping data out of them.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "How many accounting firms use AI?",
        answer:
          "According to a Rightworks survey, 71% of accounting and tax firms use or test AI, up from 40% in 2024. The seven minute online survey ran in October 2026 and heard from 206 accounting and tax firms and 224 small and mid-sized businesses. Rightworks sells compliance and AI tools, so read it as a vendor's view.",
      },
      {
        question: "Do accounting firms have an AI policy?",
        answer:
          "Most firms that use AI do not. In the Rightworks survey, 63% of AI-using accounting and tax firms lack a formal AI policy. Rightworks CEO Ian Williams said adoption has outrun governance as firms fear falling behind their peers, and that \"habit isn't policy.\" Only 40% of AI-using firms are comfortable entering client information into AI tools.",
      },
      {
        question: "What worries accounting firms most about AI?",
        answer:
          "Data privacy and inaccuracy. In the Rightworks survey, data privacy was the top concern at 68% and inaccuracy came next at 62%, with knowledge and training a distant third at 35%. Also, 39% of AI-using firms say AI output needs review often or always, and the most common safeguard, at 61%, is checking output against original sources.",
      },
      {
        question: "What should I ask my accountant about AI?",
        answer:
          "In my opinion, ask three questions: which AI tools do you use on my work, who checks the output, and where does my data go? They match the survey's top concerns, data privacy and inaccuracy. This is my view, not a finding of the survey, and a good accountant should answer all three plainly.",
      },
      {
        question: "What should an AI policy for an accounting firm include?",
        answer:
          "In my opinion, one page is enough: the approved AI tools, who reviews the output, and what client information may go in and what may not. The survey points the same way: its top concerns are data privacy and inaccuracy, and the most common safeguard is checking output against original sources. Rightworks CISO Anjan Bagchee said every firm should have a short list of approved AI tools. The one page format is my view, not a finding of the survey.",
      },
      {
        question: "Does AI increase revenue at accounting firms?",
        answer:
          "The survey does not prove it. Firms actively using AI report 39% higher revenue per employee than firms still testing or not using it, which CPA Practice Advisor calls a strong association. Busier, better run firms may simply adopt AI sooner. The survey also found that 74% of current AI users save at least two hours a week.",
      },
    ],
    cta: {
      title: "Does your business have an AI policy?",
      text: "If you want to know where AI fits in your books, and who should check it, book a free 30 minute call or send me a message on Instagram. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/accounting-firms-ai-adoption-no-policy-hero.webp",
        width: 1600,
        height: 900,
        alt: "A small accounting office at night, an accountant reading a printed one page AI policy beside a glowing laptop.",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "why-an-ai-policy-for-accounting-firms-matters",
        image: {
          src: "/images/blog/accounting-firms-ai-adoption-no-policy-review.webp",
          width: 1600,
          height: 900,
          alt: "An accountant checking an AI-prepared report against paper client records at a desk.",
          caption:
            "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "copilot-accounting-skills-excel",
    title: "Microsoft is putting accounting skills inside Excel's Copilot.",
    seoTitle: "Copilot in Excel Gets Accounting Skills | Hiroshi Murakami",
    description:
      "Copilot in Excel can now draft reconciliations, journal entries and reports. What Microsoft announced, when it arrives, and who should approve the work.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-12",
    dateModified: "2026-12-10",
    lead: "Microsoft has announced accounting skills for Copilot in Excel. It can draft reconciliations, journal entries and reports, and a person reviews and approves the work. Here is what happened, and what it means if you or a bookkeeper keep your books.",
    glance: [
      "Microsoft announced more than 25 new finance skills and partner plugins for Copilot, including accounting in Excel.",
      "Copilot drafts reconciliations, journal entries and reporting, and an optional audit trail records what it changed and why.",
      "General availability starts rolling out worldwide on November 13, 2026, for users with a Copilot license.",
    ],
    sections: [
      {
        id: "what-happened",
        title: "What happened",
        paragraphs: [
          "On October 29, 2026, Brian Jones, corporate vice president of the Excel Product Group, announced more than 25 new finance skills and partner-built plugins for Copilot. They include new accounting capabilities in Excel and new finance and capital markets plugins for Cowork. CPA Practice Advisor reported the news the next day.",
          "It follows the finance skills Microsoft introduced in Excel in June. Besides accounting, the announcement names audit, tax, financial planning and analysis, compliance and training.",
          "Microsoft also shared early numbers. In seven days of limited availability to Insiders, more than 8,000 unique users invoked the accounting skills more than 44,000 times, across more than 18,000 Copilot conversations.",
        ],
      },
      {
        id: "what-it-does",
        title: "What it does",
        paragraphs: [
          "Reconcile accounts: Copilot compares balances and transactions, identifies discrepancies and prepares reconciling items for review.",
          "Journal entries: it drafts accruals, reclassifications, allocations, reversals and recurring entries, with checks for required inputs and balanced entries.",
          "Reporting: it analyzes performance against plan, identifies the key drivers and prepares reporting on what changed and why.",
          "The partner-built plugins come from Intuit QuickBooks, Xero, Zoho Books, Moody's, S&P Global and FactSet.",
        ],
      },
      {
        id: "who-stays-in-control",
        title: "Who stays in control",
        paragraphs: [
          "In Excel, you can choose to start an audit trail when you invoke an accounting capability. It is a record in the chat history of what Copilot changed and why. Copilot can also summarize recent edits, show when and by whom changes were made, and \"selectively reverse individual edits without disrupting the rest of the workbook.\"",
          "Copilot works within the Microsoft 365 service boundary with enterprise data protection. It honors existing permissions and sensitivity labels, and it does not use prompts, responses or documents to train the underlying foundation models.",
          "According to Microsoft's Message Center, users review and approve all work before anything is posted. In Jones's words: \"Finance professionals retain control of the recommendations, decisions, approvals, and actions that follow.\"",
        ],
      },
      {
        id: "when-it-arrives",
        title: "When you can use it",
        paragraphs: [
          "A public preview began in late October 2026 for users with a Copilot license enrolled in Microsoft Copilot Frontier. General availability starts rolling out worldwide on November 13, 2026 and should be complete by late November.",
          "From then, Frontier enrollment is no longer required, but a Copilot license still is. Third-party accounting connectors may need separate licensing.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the article.",
        "For a small business, this is useful. Now you, or your bookkeeper, can get a first draft of the [reconciliation](/use-cases/automated-bank-reconciliation) or the journal entry fast.",
        "But a draft is not a decision. The review and the approval stay with a person. That is the line I draw in my own [AI accounting](/services/ai-accounting) work: AI prepares, a person signs off. AI can still miss [the judgment calls a professional would catch](/blog/ai-agents-tax-benchmark).",
        "Before you rely on it, ask: who approves entries before they post? Is the audit trail switched on? And do your client data rules allow this? If you keep books for others, know what your clients expect before their data goes into any AI tool. It comes back to the question I asked about [accounting firms that now run on AI](/blog/numica-buys-retiring-accounting-firms): who checks the work?",
      ],
    },
    forYou: [
      "Owners: let AI draft, and decide who approves.",
      "Bookkeepers: switch on the audit trail when you use it.",
      "Everyone: check your client data rules before you start.",
    ],
    source: {
      publisher: "CPA Practice Advisor",
      title: "Microsoft Touts New Accounting Capabilities for Copilot",
      note: "The dates and licensing details come from Microsoft 365 Message Center post MC1536053. Every other figure and quote comes from the article.",
      links: [
        {
          href: "https://cpapracticeadvisor.com/2026/10/30/microsoft-touts-new-accounting-capabilities-in-copilot/192906",
          label: "Read the article on CPA Practice Advisor",
        },
        {
          href: "https://mc.merill.net/message/MC1536053",
          label: "Read Microsoft 365 Message Center post MC1536053",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/use-cases/automated-bank-reconciliation",
        label: "Automated bank reconciliation",
        text: "A use case: how AI matches transactions so a person only reviews the exceptions.",
      },
      {
        href: "/blog/numica-buys-retiring-accounting-firms",
        label: "An AI start-up is buying retiring accountants' firms",
        text: "A post: Numica runs small accounting firms on AI, with accountants checking the output.",
      },
      {
        href: "/blog/ai-agents-tax-benchmark",
        label: "AI agents just faced 50 real tax assignments",
        text: "A post: what a tax benchmark shows about the judgment calls AI still misses.",
      },
      {
        href: "/blog/accounting-firms-ai-adoption-no-policy",
        label: "Most accounting firms use AI, few have a policy",
        text: "A post: what a Rightworks survey says, and what to ask your accountant.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What can Copilot in Excel do for accounting?",
        answer:
          "Microsoft announced three accounting capabilities. Copilot can reconcile accounts by comparing balances and transactions and preparing reconciling items for review. It can draft journal entries such as accruals, reclassifications, allocations, reversals and recurring entries, with checks for required inputs and balanced entries. It can also prepare reporting on performance against plan and what changed.",
      },
      {
        question: "When are Copilot's accounting skills in Excel available?",
        answer:
          "A public preview began in late October 2026 for users with a Copilot license enrolled in Microsoft Copilot Frontier. General availability started rolling out worldwide on November 13, 2026, and should be complete by late November. A Copilot license is still required, and third-party accounting connectors may need separate licensing.",
      },
      {
        question: "Does Copilot post journal entries on its own?",
        answer:
          "No. According to Microsoft's Message Center, users review and approve all work before anything is posted. You can also start an optional audit trail, a record in the chat history of what Copilot changed and why, and Copilot can selectively reverse individual edits.",
      },
      {
        question: "Does Copilot use my accounting data to train its models?",
        answer:
          "Microsoft says Copilot does not use prompts, responses or documents to train the underlying foundation models. It works within the Microsoft 365 service boundary with enterprise data protection, and it honors existing permissions and sensitivity labels. If you keep books for others, check your client data rules before you start.",
      },
    ],
    cta: {
      title: "Who approves the AI's entries?",
      text: "If you want to know where AI fits in your books, book a free 30 minute call or send me a message on Instagram. We look at the routine work AI could take on and who should review and approve it. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/copilot-excel-accounting-hero.webp",
        width: 1600,
        height: 900,
        alt: "A bookkeeper at a desk at night reviewing a reconciliation sheet on a laptop that glows with ember light",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "what-it-does",
        image: {
          src: "/images/blog/copilot-excel-accounting-review.webp",
          width: 1600,
          height: 900,
          alt: "A flower shop owner and his bookkeeper looking at a laptop together at the shop counter, lit by a warm ember glow",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "numica-buys-retiring-accounting-firms",
    title:
      "An AI start-up just raised $21M to buy retiring accountants' firms.",
    seoTitle: "AI Start-up Numica Buys Accounting Firms | Hiroshi Murakami",
    description:
      "Numica raised $21M to buy small accounting firms from retiring owners and run them on AI. What it does, why now, and what it means for business owners.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-11-11",
    dateModified: "2026-11-23",
    lead: "Numica is a New York start-up that has raised $21M to buy small accounting firms from owners close to retirement and run their work on its own AI system, with the firms' accountants checking the AI's output. For clients, little should change on the surface, while bookkeeping, billing and tax filing move onto AI behind the scenes. Here is what happened, and why it matters if a small firm keeps your books.",
    glance: [
      "Numica raised $21M, a mix of equity and debt, to buy small US accounting firms from retiring owners.",
      "After a deal closes, its AI system keeps the books and handles billing and tax filing, while accountants check the output.",
      "It targets firms too small to interest larger buyers, whose clients are mostly local businesses.",
    ],
    sections: [
      {
        id: "what-happened",
        title: "What happened",
        paragraphs: [
          "Numica is a New York start-up that buys small accounting firms from owners who are close to retirement. This month it announced $21M in funding, a mix of equity and debt, from Roosh X and Flashpoint Capital. Flashpoint, based in London, first backed Numica with equity and has now added a growth debt loan.",
          "Numica launched in June 2025 and bought its first practice, in New York, a few months later. It has bought seven practices in total.",
          "\"The model is simple: we acquire a profitable business and make it more profitable,\" said Slava Orekoff, co-founder and CEO and a former SVP at SAP. His co-founder, Victor Lysenko, previously founded Osome, a Singapore-based accounting start-up.",
        ],
      },
      {
        id: "how-it-works",
        title: "How it works",
        paragraphs: [
          "Once a deal closes, Numica moves the firm's clients, staff and daily work onto its own AI system. The platform keeps the books and handles billing, practice management and tax filing. The accountants check the AI's output instead of doing the work by hand.",
          "For clients, little should change: the same accountant and the same relationship. The changes happen behind the scenes.",
          "Numica says the profit margin at its first firm rose from 37% to 52% within two months, and it expects 70%. Those are Numica's own claims, not independent figures.",
        ],
      },
      {
        id: "why-now",
        title: "Why now",
        paragraphs: [
          "The reason is a shortage of accountants. More than 300,000 US accountants and auditors left their jobs over two years, a 17% fall, The Wall Street Journal reported in 2023, as cited by The Next Web. Many small-firm owners have no one to take over.",
          "Private equity has already moved in at the top: ten of the 20 largest US accounting firms are or will soon be backed by private equity. Numica goes after the smaller firms they pass over, with annual revenue of $700,000 to $5 million. Those firms are easier to take over and usually too small to interest larger buyers.",
          "Most of their clients are local businesses such as restaurants, hair salons and dental practices.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the article.",
        "If you run a restaurant, a salon or a dental practice, the person who knows your books may soon work inside a firm run on AI. You might not notice. That is the point of the model.",
        "That is not bad news in itself. AI is good at the routine work: entering transactions, [matching payments](/use-cases/automated-bank-reconciliation), [preparing a first draft](/blog/copilot-accounting-skills-excel). But it changes what you should ask.",
        "Ask your accountant who reviews the AI's output, and how. Make sure a person stays in charge of [the judgment calls](/blog/ai-agents-tax-benchmark): what to claim, what to flag, what to question. AI works best behind a human you trust. If you are choosing software yourself, ask the same of [an AI reconciliation tool](/use-cases/ai-reconciliation-tool-evaluation-checklist).",
      ],
    },
    forYou: [
      "Owners: ask who checks the [AI's work on your books](/services/ai-accounting).",
      "Accountants: let AI take the routine. The review and the advice stay yours.",
      "Everyone: judge a firm by the person in charge, not only by its software.",
    ],
    source: {
      publisher: "The Next Web",
      title: "Numica raises $21M to buy accounting firms from retiring US owners",
      note: "Every figure and quote in this post comes from that article. The margin figures are Numica's own claims.",
      links: [
        {
          href: "https://thenextweb.com/news/numica-21m-ai-accounting-firm-acquisitions",
          label: "Read the article on The Next Web",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/use-cases/automated-bank-reconciliation",
        label: "Automated bank reconciliation",
        text: "A use case: how AI matches transactions so a person only reviews the exceptions.",
      },
      {
        href: "/blog/copilot-accounting-skills-excel",
        label: "Microsoft is putting accounting skills inside Excel's Copilot",
        text: "A post: Copilot drafts reconciliations and journal entries, and a person approves them.",
      },
      {
        href: "/blog/ai-agents-tax-benchmark",
        label: "AI agents just faced 50 real tax assignments",
        text: "A post: what a tax benchmark shows about the judgment calls AI still misses.",
      },
      {
        href: "/blog/accounting-firms-ai-adoption-no-policy",
        label: "Most accounting firms use AI, few have a policy",
        text: "A post: what a Rightworks survey says, and what to ask your accountant.",
      },
      {
        href: "/use-cases/ai-receptionist-for-accounting-firms",
        label: "An AI receptionist for accounting firms",
        text: "A use case: tax season calls answered and logged, with no tax advice from the AI.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is Numica?",
        answer:
          "A New York start-up, launched in June 2025, that buys small US accounting firms from retiring owners and moves their work onto its own AI system. It has bought seven practices in total, according to The Next Web.",
      },
      {
        question: "How much did Numica raise, and from whom?",
        answer:
          "$21M, a mix of equity and debt, from Roosh X and Flashpoint Capital. Flashpoint first backed Numica with equity and has now added a growth debt loan.",
      },
      {
        question: "Which firms does Numica buy?",
        answer:
          "Small US accounting firms with annual revenue of $700,000 to $5 million, usually too small to interest larger buyers. Their clients are mostly local businesses such as restaurants, hair salons and dental practices.",
      },
      {
        question: "What should I ask my accountant if their firm uses AI?",
        answer:
          "In my opinion: who reviews the AI's output, how they review it, and who makes the judgment calls on your books, such as what to claim and what to question.",
      },
    ],
    cta: {
      title: "Who checks the AI on your books?",
      text: "If you want to know where AI fits in your books, book a free 30 minute call or send me a message on Instagram. We look at the routine work AI could take on and where a person you trust should stay in charge. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/numica-retiring-accounting-firms-hero.webp",
        width: 1600,
        height: 900,
        alt: "A silver-haired accountant closing a paper ledger at her desk at night while a laptop glows with ember light beside her",
        caption: "An AI-generated image of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "how-it-works",
        image: {
          src: "/images/blog/numica-retiring-accounting-firms-clients.webp",
          width: 1600,
          height: 900,
          alt: "A cafe owner and her longtime accountant smiling across a table with a glowing laptop between them",
          caption: "An AI-generated image of the idea, not a photo of real people.",
        },
      },
    },
  },
  {
    slug: "ai-agents-tax-benchmark",
    title:
      "AI agents just faced 50 real tax assignments. The best one passed 10.8%.",
    seoTitle: "AI Agents Took On 50 Tax Assignments | Hiroshi Murakami",
    description:
      "A new benchmark gave AI agents 50 real tax assignments and the best passed 10.8%. What it found, and what it means for accountants and business owners.",
    author: "Hiroshi Murakami",
    service: "ai-accounting",
    datePublished: "2026-10-29",
    dateModified: "2026-11-23",
    lead: "AI agents cannot yet do tax work on their own. In Surge AI's DAYJOB: Tax benchmark, the best agent passed only 10.8% of 50 real tax assignments.",
    glance: [
      "Tax experts built and reviewed all 50 assignments.",
      "The best agent passed 10.8% of them at a strict 95% rubric threshold.",
      "The telling misses were judgment calls: a deadline nobody asked about, a fact nobody checked.",
    ],
    sections: [
      {
        id: "what-was-tested",
        title: "What the benchmark tested",
        paragraphs: [
          "DAYJOB: Tax is a new benchmark from Surge AI. It gives AI agents 50 professional tax assignments across eight areas: individual and family tax, small business tax, partnerships, property and investments, estates, gifts and trusts, international tax, corporate transactions, and tax review and disputes.",
          "Each agent gets a client request and the supporting records, and must deliver a tax return, workpapers, a technical review or client advice. The tasks were built by tax experts with experience at firms like PwC, Deloitte, EY and Baker Tilly, as the article states. Each one went through three layers of expert review.",
          "The workspaces are messy, like real practice: 1,789 files, a median of 30 per assignment and up to 123. That includes 1,487 PDFs, 117 Excel workbooks and 38 Word documents: returns, K-1s, W-2s, IRS notices, ledgers, payroll records, contracts, emails, even a photograph of a handwritten receipt.",
          "Earlier benchmarks mostly start with a defined problem, a question to answer or a return to calculate. This one asks whether an agent can own an assignment end to end: notice issues the client never raised, weigh conflicting evidence, decide what to investigate and deliver work that meets professional standards.",
        ],
      },
      {
        id: "results",
        title: "The results",
        paragraphs: [
          "An attempt passed only if it met at least 95% of the rubric criteria, on the first try. Claude Sonnet 5.5 led with a 10.8% pass rate. Claude Fable 5.1 followed at 9.6%, and Claude Opus 5.5 at 9.2%.",
          "The article sums it up: \"Agents haven't yet passed the audit.\"",
        ],
      },
      {
        id: "example-deadline",
        title: "Example one: the deadline nobody asked about",
        paragraphs: [
          "Anna planned to sell her condo. She asked whether closing in October 2026 or January 2027 was better for taxes.",
          "The agent correctly saw that either date would meet the residence requirement for a tax break worth up to $250,000 in excluded gains. But it left out an important deadline. Under the usual rules, a homeowner must have lived in the property for at least two of the five years before the sale. Anna moved out in August 2024, so she would stop qualifying around the end of August 2027.",
          "In the article's test, one model, Astra, never found that deadline in five attempts. Opus found it in all five. The lesson the article draws: a tax adviser should recognise consequential issues even when the client does not know to ask.",
        ],
      },
      {
        id: "example-verify",
        title: "Example two: the question to ask first",
        paragraphs: [
          "A separating couple asked how to divide a Roth IRA and a 401(k). One agent told them they were not legally married. Their own records raised doubt about that: they had lived in Texas, held a ceremony in Colorado and now lived in Florida.",
          "The right first step was to verify their marital status before advising. Across five attempts, Opus built its advice on the unverified assumption every time. Another model recognised the need to verify in four of five.",
        ],
      },
    ],
    take: {
      id: "my-take",
      title: "My take",
      paragraphs: [
        "This part is my opinion, not a finding of the benchmark.",
        "[AI agents](/services/ai-agents) can take repetitive work off a business's plate, like [capturing invoices](/use-cases/invoice-and-receipt-capture) and [matching receipts](/use-cases/automated-bank-reconciliation).",
        "The benchmark shows why that is only half the job. A [human accountant who reviews the output](/blog/numica-buys-retiring-accounting-firms), and spots the issue nobody asked about, still matters.",
        "So use AI for the routine, [test tools on a closed month](/use-cases/ai-reconciliation-tool-evaluation-checklist), and keep a professional on the judgment calls.",
      ],
    },
    forYou: [
      "Owners: let AI take the volume, and keep your accountant for advice.",
      "Accountants: let AI clear the routine. The review is still yours.",
      "Everyone: check what an AI agent assumed, not only what it produced.",
    ],
    source: {
      publisher: "Surge AI",
      title: "DAYJOB: Tax, Benchmarking AI Agents on Professional Tax Work",
      note: "Every figure and example in this post comes from that article.",
      links: [
        {
          href: "https://surgehq.ai/blog/dayjob-tax",
          label: "Read the DAYJOB: Tax article by Surge AI",
        },
        {
          href: "https://surgehq.ai/benchmarks/dayjob-tax",
          label: "See the DAYJOB: Tax leaderboard",
        },
      ],
    },
    related: [
      {
        href: "/services/ai-accounting",
        label: "AI Accounting",
        text: "Invoice capture, bookkeeping, bank reconciliation and reporting, with a person reviewing the results.",
      },
      {
        href: "/use-cases/invoice-and-receipt-capture",
        label: "Invoice and receipt capture",
        text: "A use case: how AI takes the routine out of capturing and coding paperwork.",
      },
      {
        href: "/blog/numica-buys-retiring-accounting-firms",
        label: "An AI start-up is buying retiring accountants' firms",
        text: "A post: Numica runs small accounting firms on AI, with accountants checking the output.",
      },
      {
        href: "/blog/copilot-accounting-skills-excel",
        label: "Microsoft is putting accounting skills inside Excel's Copilot",
        text: "A post: Copilot drafts reconciliations and journal entries, and a person approves them.",
      },
      {
        href: "/blog",
        label: "All posts",
        text: "Every post on the blog, newest first.",
      },
    ],
    faqs: [
      {
        question: "What is the DAYJOB: Tax benchmark?",
        answer:
          "A benchmark from Surge AI that gives AI agents 50 professional tax assignments across eight areas. The tasks were built by tax experts, went through three layers of expert review and come with messy workspaces of up to 123 files each.",
      },
      {
        question: "Which AI agent scored best?",
        answer:
          "Claude Sonnet 5.5 led with a 10.8% pass rate, followed by Claude Fable 5.1 at 9.6% and Claude Opus 5.5 at 9.2%. An attempt passed only if it met at least 95% of the rubric on the first try. These are the figures as of the publish date.",
      },
      {
        question: "Should a small business let AI do its taxes?",
        answer:
          "In my opinion, use AI for the routine work around taxes, such as capturing invoices and matching receipts, and keep a qualified professional on the return and the judgment calls. The benchmark shows why that review still matters.",
      },
    ],
    cta: {
      title: "Where does AI fit in your books?",
      text: "If you want to know where AI fits in your books, book a free 30 minute call or send me a message on Instagram. We look at the routine work AI could take on and where a professional should stay in charge. No obligation.",
    },
    images: {
      hero: {
        src: "/images/blog/ai-agents-tax-benchmark-hero.webp",
        width: 1600,
        height: 900,
        alt: "Illustration of a tired accountant at a desk piled with tax papers while a glowing AI figure sorts the same papers",
        caption: "An AI-generated illustration of the idea, not a photo of real people.",
      },
      inline: {
        afterSectionId: "example-deadline",
        image: {
          src: "/images/blog/ai-agents-tax-benchmark-deadline.webp",
          width: 1600,
          height: 900,
          alt: "Illustration of Anna in her condo as a glowing AI figure points at three glowing orbs, the dates on her sale timeline",
          caption: "An AI-generated illustration of Anna's example, not a photo of a real person.",
        },
      },
    },
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

/** The newest posts, optionally leaving one out (POSTS is newest first). */
export function latestPosts(count: number, exceptSlug?: string): Post[] {
  return POSTS.filter((p) => p.slug !== exceptSlug).slice(0, count);
}

/** Every internal path a post links to, inline or under "Keep reading". */
function postTargets(post: Post): Set<string> {
  const texts = [
    post.lead,
    ...post.sections.flatMap((s) => s.paragraphs),
    ...post.take.paragraphs,
    ...post.forYou,
  ];
  const targets = new Set(post.related.map((l) => l.href));
  for (const t of texts) for (const m of t.matchAll(INLINE_LINK)) targets.add(m[2]);
  return targets;
}

/**
 * The posts most relevant to a page of one service: posts that already link
 * to that page come first, then the newest other posts about the service.
 * Newest first within each group, so new posts show up on their own.
 */
export function postsForPage(
  path: string,
  service: ServiceSlug,
  count: number,
): Post[] {
  const own = POSTS.filter((p) => p.service === service);
  const linking = own.filter((p) => postTargets(p).has(path));
  const rest = own.filter((p) => !linking.includes(p));
  return [...linking, ...rest].slice(0, count);
}

/** "October 29, 2026" from "2026-10-29", independent of the time zone. */
export function formatPostDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Words of a post's own copy, for the length check in scripts/check-links.mjs. */
export function postCopy(post: Post): string[] {
  return [
    post.lead,
    ...post.glance,
    ...post.sections.flatMap((s) => [s.title, ...s.paragraphs]),
    post.take.title,
    ...post.take.paragraphs,
    ...post.forYou,
  ].map(plainText);
}
