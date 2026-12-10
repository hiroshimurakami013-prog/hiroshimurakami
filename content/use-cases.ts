import type { LocationSlug } from "./locations";
import type { ServiceSlug } from "./services";
import { AI_ACCOUNTING_DETAILS } from "./use-case-details/ai-accounting.ts";
import { AI_AGENTS_DETAILS } from "./use-case-details/ai-agents.ts";
import { AI_CUSTOMER_SUPPORT_DETAILS } from "./use-case-details/ai-customer-support.ts";
import { AI_FOLLOW_UPS_DETAILS } from "./use-case-details/ai-follow-ups.ts";
import { AI_LEAD_QUALIFICATION_DETAILS } from "./use-case-details/ai-lead-qualification.ts";
import { AI_RECEPTIONIST_DETAILS } from "./use-case-details/ai-receptionist.ts";
import { CUSTOM_CRM_AND_WORKFLOWS_DETAILS } from "./use-case-details/custom-crm-and-workflows.ts";
import { CUSTOM_VOICE_AGENTS_DETAILS } from "./use-case-details/custom-voice-agents.ts";

// Use cases are illustrative scenarios, never client case studies. Each one
// is labelled "Use case" wherever it appears, with no client names and no
// client results. A worked example may show figures, but only as labelled
// assumptions.
//
// At least three per service (docs/BUILD-PLAN.md section 6), plus long-tail
// pages added in the growth batch (docs/GROWTH-LOG.md), each rendered at
// /use-cases/<slug> by app/use-cases/[slug]/page.tsx. The cards below hold
// what the hub, the service pages and the home page show. The long-form
// page copy lives in content/use-case-details/, one file per service.

export type UseCaseStep = { title: string; text: string };
export type UseCaseFaq = { question: string; answer: string };

/**
 * A worked example with figures. Every figure is an assumption made for the
 * example and is labelled as such on the page: never a client result.
 */
export type WorkedExample = {
  title: string;
  intro: string;
  /** The assumed starting point, as label and value. */
  assumptions: { label: string; value: string }[];
  /** What happens, in order. */
  steps: string[];
  /** The arithmetic of the outcome, in plain words. */
  result: string;
};

/** The long-form page content. */
export type UseCaseDetail = {
  /** Page title, 60 characters or fewer. */
  seoTitle: string;
  /** Meta description, 155 characters or fewer. */
  seoDescription: string;
  /** The lead paragraph under the H1. */
  lead: string;
  /**
   * Optional "what it can and cannot handle" list, shown straight after the
   * lead so the first block answers the page's question with its limits.
   * `canLabel` and `cannotLabel` replace "It can" and "It cannot" where the
   * two lists are not about a system, such as good signs and red flags.
   */
  scope?: {
    heading: string;
    can: string[];
    cannot: string[];
    canLabel?: string;
    cannotLabel?: string;
  };
  /**
   * Optional prominent notice under the lead, for example that the page is
   * general information and not tax or accounting advice.
   */
  notice?: string;
  /**
   * Optional short link under the lead to a closely related use case,
   * rendered as "<text> <label>." with the label linked.
   */
  leadLink?: { text: string; slug: string; label: string };
  /** Optional "The short version": three or four self-contained sentences. */
  keyFacts?: string[];
  /** Optional heading for the steps, when they are not how the AI works. */
  stepsHeading?: string;
  /**
   * Optional unordered list shown after the steps, each item a title and a
   * short text, such as common causes and how to spot each one.
   */
  causes?: { heading: string; intro?: string; items: UseCaseStep[] };
  /**
   * Optional reading guide on a pillar page: its sibling use cases, each with
   * one plain "Read this if ..." sentence taken from what that page says.
   * Rendered as its own section after the hero. Every slug must exist.
   */
  guides?: { heading: string; items: { slug: string; readIf: string }[] };
  /** The problem in plain business terms. */
  problem: string[];
  /** Why the usual tools and workarounds fall short. */
  usualTools: string[];
  /** How the AI solution works, step by step. */
  steps: UseCaseStep[];
  /** What changes, described qualitatively. No invented numbers. */
  outcomes: string[];
  /** What is needed to start. */
  requirements: string[];
  /** Where a person stays in the loop. */
  humanInTheLoop: string;
  /** How data is handled. */
  privacy: string;
  /** Optional worked example with assumed, clearly labelled figures. */
  example?: WorkedExample;
  /** Optional visible FAQ, also emitted as FAQPage JSON-LD. */
  faqs?: UseCaseFaq[];
  /**
   * Optional extra "Keep reading" links, after the related use cases: blog
   * posts, the savings calculator or other pages. Internal paths only;
   * npm run check fails on any that do not resolve.
   */
  readNext?: { href: string; label: string; text: string }[];
  /**
   * Optional: end the page with the full contact block (booking, email when
   * set, Instagram, Facebook and LinkedIn) instead of the default buttons.
   */
  contactBlock?: boolean;
};

export type UseCase = {
  slug: string;
  /** The parent service. */
  service: ServiceSlug;
  title: string;
  /** Two sentences at most, shown on cards and service pages. */
  summary: string;
  /** One more service worth reading about, linked from the page. */
  relatedService: ServiceSlug;
  /** Cities whose business mix makes this scenario especially common. */
  locations: LocationSlug[];
  /** Shown on the home page, one per service. */
  highlight?: boolean;
  /** Closely related use cases, linked under "Keep reading". */
  seeAlso?: string[];
  detail: UseCaseDetail;
};

const DETAILS: Record<string, UseCaseDetail> = {
  ...AI_ACCOUNTING_DETAILS,
  ...AI_RECEPTIONIST_DETAILS,
  ...CUSTOM_VOICE_AGENTS_DETAILS,
  ...AI_AGENTS_DETAILS,
  ...AI_FOLLOW_UPS_DETAILS,
  ...AI_LEAD_QUALIFICATION_DETAILS,
  ...CUSTOM_CRM_AND_WORKFLOWS_DETAILS,
  ...AI_CUSTOMER_SUPPORT_DETAILS,
};

const CARDS: Omit<UseCase, "detail">[] = [
  // AI Accounting
  {
    slug: "invoice-and-receipt-capture",
    service: "ai-accounting",
    title: "Invoices and receipts typed in by hand",
    summary:
      "Supplier invoices and receipts are collected from email and phone photos, read by AI and coded from your past entries, ready for a person to approve.",
    relatedService: "ai-agents",
    locations: ["los-angeles", "torrance", "long-beach", "glendale"],
    seeAlso: ["ai-accounts-payable-invoice-capture", "ai-expense-categorization"],
  },
  {
    slug: "automated-bank-reconciliation",
    service: "ai-accounting",
    title: "AI bank reconciliation, without days of matching each month",
    summary:
      "AI matches bank and card lines to invoices, receipts and payouts every day, leaving a short list of exceptions for a person to approve.",
    relatedService: "ai-follow-ups",
    locations: ["los-angeles", "pasadena", "beverly-hills", "torrance"],
    highlight: true,
    seeAlso: [
      "bank-reconciliation-for-a-10-person-firm",
      "ai-transaction-matching-for-quickbooks",
      "ai-reconciliation-tool-evaluation-checklist",
      "ai-vs-rules-vs-manual-bank-reconciliation",
      "ai-year-end-bookkeeping-cleanup-checklist",
      "ai-payment-processor-payout-reconciliation",
      "why-bank-reconciliation-does-not-balance",
    ],
  },
  {
    slug: "faster-month-end-reporting",
    service: "ai-accounting",
    title: "Month-end reports held up by messy books",
    summary:
      "With books coded and reconciled through the month, a close checklist and the core reports are ready for review soon after month end.",
    relatedService: "custom-crm-and-workflows",
    locations: ["los-angeles", "pasadena", "culver-city", "santa-monica"],
    seeAlso: ["ai-month-end-close-checklist"],
  },
  {
    slug: "bank-reconciliation-for-a-10-person-firm",
    service: "ai-accounting",
    title: "Automating bank reconciliation in a 10 person firm",
    summary:
      "No full-time bookkeeper, a few accounts and cards, and matching done in the evenings. A worked example of daily AI matching with one person approving the exceptions.",
    relatedService: "custom-crm-and-workflows",
    locations: ["los-angeles", "culver-city", "santa-monica", "burbank"],
    seeAlso: ["automated-bank-reconciliation", "ai-month-end-close-checklist"],
  },
  {
    slug: "ai-transaction-matching-for-quickbooks",
    service: "ai-accounting",
    title: "AI transaction matching for QuickBooks",
    summary:
      "Bank feed lines that QuickBooks rules cannot place, such as bundled payouts and combined payments, matched by AI with a reason for each, ready for review.",
    relatedService: "ai-agents",
    locations: ["los-angeles", "long-beach", "torrance", "glendale"],
    seeAlso: [
      "ai-reconciliation-tool-evaluation-checklist",
      "ai-vs-rules-vs-manual-bank-reconciliation",
      "automated-bank-reconciliation",
      "ai-expense-categorization",
      "chatgpt-vs-accounting-software-ai-vs-custom-automation",
    ],
  },
  {
    slug: "ai-reconciliation-tool-evaluation-checklist",
    service: "ai-accounting",
    title: "How to evaluate an AI reconciliation tool",
    summary:
      "A buyer checklist for owners and bookkeepers: what to ask about matching, approvals and data, and how to run a one-month trial on a month you already closed.",
    relatedService: "custom-crm-and-workflows",
    locations: ["pasadena", "los-angeles", "glendale", "burbank"],
    seeAlso: [
      "automated-bank-reconciliation",
      "ai-transaction-matching-for-quickbooks",
      "bank-reconciliation-for-a-10-person-firm",
      "ai-vs-rules-vs-manual-bank-reconciliation",
    ],
  },
  {
    slug: "ai-vs-rules-vs-manual-bank-reconciliation",
    service: "ai-accounting",
    title: "AI, rules or manual: which bank reconciliation approach fits?",
    summary:
      "A fair comparison of spreadsheet matching, accounting software rules and AI matching with human review, with a guide to when each fits and when not to use AI.",
    relatedService: "custom-crm-and-workflows",
    locations: ["los-angeles", "pasadena", "torrance", "beverly-hills"],
    seeAlso: [
      "automated-bank-reconciliation",
      "ai-reconciliation-tool-evaluation-checklist",
      "ai-transaction-matching-for-quickbooks",
      "ai-payment-processor-payout-reconciliation",
    ],
  },
  {
    slug: "ai-accounts-payable-invoice-capture",
    service: "ai-accounting",
    title: "Accounts payable invoices captured and ready to approve",
    summary:
      "Supplier invoices become draft bills with due dates, checked for duplicates and routed for approval. Paying stays a person's decision.",
    relatedService: "ai-follow-ups",
    locations: ["long-beach", "torrance", "los-angeles", "inglewood"],
    seeAlso: [
      "invoice-and-receipt-capture",
      "ai-transaction-matching-for-quickbooks",
      "ai-vs-ocr-vs-manual-invoice-entry",
    ],
  },
  {
    slug: "ai-month-end-close-checklist",
    service: "ai-accounting",
    title: "A month-end close checklist that AI works through",
    summary:
      "On the first working day, AI checks every item on the close list, sends each open question to the right person and drafts the notes for review.",
    relatedService: "custom-crm-and-workflows",
    locations: ["pasadena", "culver-city", "santa-monica", "los-angeles"],
    seeAlso: [
      "faster-month-end-reporting",
      "bank-reconciliation-for-a-10-person-firm",
      "ai-year-end-bookkeeping-cleanup-checklist",
      "ai-payment-processor-payout-reconciliation",
      "ai-vs-ocr-vs-manual-invoice-entry",
      "chatgpt-vs-accounting-software-ai-vs-custom-automation",
    ],
  },
  {
    slug: "ai-year-end-bookkeeping-cleanup-checklist",
    service: "ai-accounting",
    title: "AI year-end bookkeeping cleanup checklist for small business",
    summary:
      "What to clean up in December and January before the books go to the tax preparer, where AI helps and where a person decides. General information, not tax advice.",
    relatedService: "ai-follow-ups",
    locations: ["los-angeles", "pasadena", "glendale", "long-beach"],
    seeAlso: [
      "ai-month-end-close-checklist",
      "automated-bank-reconciliation",
      "ai-expense-categorization",
      "invoice-and-receipt-capture",
    ],
  },
  {
    slug: "ai-payment-processor-payout-reconciliation",
    service: "ai-accounting",
    title: "Reconcile card processor payouts with AI",
    summary:
      "Why the bank deposit from your card processor never equals the sales report, how to reconcile each payout step by step, and where AI helps and a person decides.",
    relatedService: "custom-crm-and-workflows",
    locations: ["los-angeles", "pasadena", "santa-monica", "long-beach"],
    seeAlso: [
      "automated-bank-reconciliation",
      "ai-vs-rules-vs-manual-bank-reconciliation",
      "ai-transaction-matching-for-quickbooks",
      "ai-month-end-close-checklist",
      "why-bank-reconciliation-does-not-balance",
    ],
  },
  {
    slug: "why-bank-reconciliation-does-not-balance",
    service: "ai-accounting",
    title: "Why your bank reconciliation does not balance",
    summary:
      "A troubleshooting guide for owners and bookkeepers: how to find the difference step by step, the common causes and how to spot each, and where AI helps and a person decides.",
    relatedService: "custom-crm-and-workflows",
    locations: ["los-angeles", "santa-monica", "pasadena", "glendale"],
    seeAlso: [
      "automated-bank-reconciliation",
      "ai-payment-processor-payout-reconciliation",
      "ai-vs-rules-vs-manual-bank-reconciliation",
      "ai-reconciliation-tool-evaluation-checklist",
      "bank-reconciliation-for-a-10-person-firm",
    ],
  },
  {
    slug: "ai-expense-categorization",
    service: "ai-accounting",
    title: "Card and bank expenses categorised by AI",
    summary:
      "Each expense gets a suggested account, tax code and job from your own coding history, so categories stay consistent without coding every line by hand.",
    relatedService: "ai-agents",
    locations: ["torrance", "long-beach", "inglewood", "glendale"],
    seeAlso: [
      "invoice-and-receipt-capture",
      "ai-transaction-matching-for-quickbooks",
      "ai-vs-ocr-vs-manual-invoice-entry",
      "chatgpt-vs-accounting-software-ai-vs-custom-automation",
    ],
  },
  {
    slug: "ai-vs-ocr-vs-manual-invoice-entry",
    service: "ai-accounting",
    title: "AI vs OCR vs manual invoice entry: which fits?",
    summary:
      "A fair comparison of manual keying, template OCR and AI invoice capture on setup, new layouts, messy scans, cost and review, with when each fits and where a person decides.",
    relatedService: "custom-crm-and-workflows",
    locations: ["los-angeles", "long-beach", "torrance", "glendale"],
    seeAlso: [
      "ai-accounts-payable-invoice-capture",
      "invoice-and-receipt-capture",
      "ai-expense-categorization",
      "ai-vs-rules-vs-manual-bank-reconciliation",
      "chatgpt-vs-accounting-software-ai-vs-custom-automation",
    ],
  },
  {
    slug: "chatgpt-vs-accounting-software-ai-vs-custom-automation",
    service: "ai-accounting",
    title: "ChatGPT vs accounting software AI vs custom automation",
    summary:
      "A fair comparison of a general AI chat assistant used by hand, AI built into accounting software and custom AI automation connected to your books, with when each fits and where a person decides.",
    relatedService: "custom-crm-and-workflows",
    locations: ["los-angeles", "pasadena", "glendale", "santa-monica"],
    seeAlso: [
      "ai-vs-ocr-vs-manual-invoice-entry",
      "ai-vs-rules-vs-manual-bank-reconciliation",
      "ai-transaction-matching-for-quickbooks",
      "ai-month-end-close-checklist",
    ],
  },

  // AI Receptionist
  {
    slug: "missed-calls-at-the-front-desk",
    service: "ai-receptionist",
    title: "Calls missed while the front desk is busy",
    summary:
      "Lunch breaks, sick days and two calls at once. An AI receptionist picks up, answers and books, then passes the details on.",
    relatedService: "ai-customer-support",
    locations: ["beverly-hills", "glendale", "pasadena", "los-angeles"],
    highlight: true,
    seeAlso: [
      "ai-receptionist-for-accounting-firms",
      "ai-receptionist-buyer-checklist",
    ],
  },
  {
    slug: "after-hours-calls",
    service: "ai-receptionist",
    title: "After-hours calls that go to voicemail",
    summary:
      "Evening and weekend callers get a helpful answer and a booking or a message, instead of a recording that sends them to the next business.",
    relatedService: "ai-lead-qualification",
    locations: ["los-angeles", "long-beach", "torrance", "inglewood"],
  },
  {
    slug: "appointment-booking-and-rescheduling",
    service: "ai-receptionist",
    title: "Booking and rescheduling that fills the front desk's day",
    summary:
      "Callers book, move or cancel appointments in one conversation, straight into your calendar, while your team looks after the people in the room.",
    relatedService: "custom-voice-agents",
    locations: ["beverly-hills", "santa-monica", "glendale", "pasadena"],
  },
  {
    slug: "ai-receptionist-for-accounting-firms",
    service: "ai-receptionist",
    title: "An AI receptionist for accountants and accounting firms",
    summary:
      "For accountants and CPA firms: document drop-offs, appointment requests and \"did you get my forms?\" calls answered and logged, while accountants stay in their meetings. No tax advice from the AI.",
    relatedService: "ai-accounting",
    locations: ["pasadena", "beverly-hills", "glendale", "los-angeles"],
    seeAlso: [
      "missed-calls-at-the-front-desk",
      "after-hours-calls",
      "ai-receptionist-buyer-checklist",
      "ai-receptionist-vs-answering-service-vs-voicemail",
    ],
  },
  {
    slug: "ai-receptionist-buyer-checklist",
    service: "ai-receptionist",
    title: "How to choose an AI receptionist",
    summary:
      "A buyer checklist for owners: what to ask about handover, disclosure, access and call data, and how to test an AI receptionist on 20 of your own past calls.",
    relatedService: "custom-voice-agents",
    locations: ["los-angeles", "culver-city", "burbank", "long-beach"],
    seeAlso: [
      "missed-calls-at-the-front-desk",
      "after-hours-calls",
      "appointment-booking-and-rescheduling",
      "ai-receptionist-for-accounting-firms",
      "ai-receptionist-vs-answering-service-vs-voicemail",
      "questions-to-ask-before-hiring-an-ai-consultant",
    ],
  },
  {
    slug: "ai-receptionist-vs-answering-service-vs-voicemail",
    service: "ai-receptionist",
    title: "AI receptionist, answering service or voicemail: what fits a small business?",
    summary:
      "Voicemail, a live answering service, an in-house person and an AI receptionist compared on coverage, booking, personal touch and cost drivers, including when AI is a poor fit.",
    relatedService: "custom-voice-agents",
    locations: ["los-angeles", "inglewood", "santa-monica", "glendale"],
    seeAlso: ["ai-receptionist-buyer-checklist", "after-hours-calls"],
  },

  // Custom Voice Agents
  {
    slug: "appointment-confirmation-calls",
    service: "custom-voice-agents",
    title: "No-shows that a reminder text did not prevent",
    summary:
      "A voice agent calls the day before to confirm, and lets the customer reschedule or cancel on the spot, so the slot can go to someone else.",
    relatedService: "ai-receptionist",
    locations: ["beverly-hills", "pasadena", "glendale", "santa-monica"],
  },
  {
    slug: "pricing-and-faq-calls",
    service: "custom-voice-agents",
    title: "Pricing and FAQ calls that interrupt the team",
    summary:
      "The same questions about prices, service areas and availability are answered on the phone with your approved wording, and real enquiries are passed on.",
    relatedService: "ai-customer-support",
    locations: ["los-angeles", "burbank", "torrance", "long-beach"],
  },
  {
    slug: "instant-callback-for-web-leads",
    service: "custom-voice-agents",
    title: "New web leads waiting hours for a callback",
    summary:
      "A voice agent calls the lead back right after the form arrives, while they still remember why they asked.",
    relatedService: "ai-lead-qualification",
    locations: ["los-angeles", "santa-monica", "culver-city", "long-beach"],
    highlight: true,
  },

  // AI Agents
  {
    slug: "data-entry-across-tools",
    service: "ai-agents",
    title: "Copying the same data between tools",
    summary:
      "An AI agent moves orders, contacts and notes between systems that do not talk to each other, and flags anything odd.",
    relatedService: "custom-crm-and-workflows",
    locations: ["long-beach", "torrance", "los-angeles", "inglewood"],
    highlight: true,
  },
  {
    slug: "automated-research-and-reporting",
    service: "ai-agents",
    title: "Research and weekly reports built by hand",
    summary:
      "An agent checks prices, listings or competitor pages on a schedule and writes a short weekly summary with links to its sources.",
    relatedService: "ai-accounting",
    locations: ["santa-monica", "culver-city", "burbank", "los-angeles"],
  },
  {
    slug: "internal-knowledge-assistant",
    service: "ai-agents",
    title: "Team questions answered by the one person who knows",
    summary:
      "An internal assistant answers staff questions from your own policies, price lists and guides, and links to the source so people can check.",
    relatedService: "ai-customer-support",
    locations: ["pasadena", "glendale", "burbank", "culver-city"],
  },

  // AI Follow-Ups
  {
    slug: "unanswered-quote-follow-ups",
    service: "ai-follow-ups",
    title: "Quotes sent and never answered",
    summary:
      "Friendly follow-ups go out on a schedule you set, and every reply lands with the right person.",
    relatedService: "ai-lead-qualification",
    locations: ["los-angeles", "torrance", "long-beach", "glendale"],
    highlight: true,
    seeAlso: ["first-ai-automation-projects-small-business-los-angeles"],
  },
  {
    slug: "overdue-invoice-reminders",
    service: "ai-follow-ups",
    title: "Overdue invoices that feel awkward to chase",
    summary:
      "Courteous reminders go out before and after the due date and stop the moment the customer pays, while disputes go straight to a person.",
    relatedService: "ai-accounting",
    locations: ["los-angeles", "burbank", "culver-city", "torrance"],
  },
  {
    slug: "review-requests-and-rebooking",
    service: "ai-follow-ups",
    title: "No review request and no rebooking after the job",
    summary:
      "After each completed job, customers get a thank-you, a review link and, where it fits, a reminder to book the next visit.",
    relatedService: "custom-voice-agents",
    locations: ["santa-monica", "beverly-hills", "pasadena", "inglewood"],
  },

  // AI Lead Qualification
  {
    slug: "web-form-lead-response",
    service: "ai-lead-qualification",
    title: "Web form leads that go cold",
    summary:
      "Each lead gets a helpful reply and a few qualifying questions, so the best ones reach your sales team first.",
    relatedService: "custom-voice-agents",
    locations: ["los-angeles", "santa-monica", "pasadena", "long-beach"],
    highlight: true,
  },
  {
    slug: "screening-unqualified-sales-calls",
    service: "ai-lead-qualification",
    title: "Sales calls with people who were never a fit",
    summary:
      "A few questions up front about need, location, timing and budget mean your salespeople spend their calls on the leads most likely to buy.",
    relatedService: "custom-crm-and-workflows",
    locations: ["beverly-hills", "culver-city", "torrance", "los-angeles"],
  },
  {
    slug: "inbound-lead-triage",
    service: "ai-lead-qualification",
    title: "Enquiries scattered across email, DMs and forms",
    summary:
      "Messages from every channel are gathered in one place, sorted and routed to the right person, with nothing left unanswered.",
    relatedService: "ai-customer-support",
    locations: ["santa-monica", "burbank", "inglewood", "glendale"],
  },

  // Custom CRM and Workflow Automation
  {
    slug: "when-salesforce-does-not-fit",
    service: "custom-crm-and-workflows",
    title: "A big CRM that does not fit your business",
    summary:
      "Salesforce is a powerful CRM, but it is built for generic workflows. A custom CRM follows your process instead.",
    relatedService: "ai-agents",
    locations: ["culver-city", "burbank", "santa-monica", "los-angeles"],
    highlight: true,
  },
  {
    slug: "connecting-disconnected-tools",
    service: "custom-crm-and-workflows",
    title: "Five tools that do not talk to each other",
    summary:
      "Forms, calendar, CRM, invoicing and messaging are connected, so a customer is entered once and every tool stays up to date.",
    relatedService: "ai-agents",
    locations: ["long-beach", "torrance", "glendale", "los-angeles"],
    seeAlso: ["first-ai-automation-projects-small-business-los-angeles"],
  },
  {
    slug: "automated-handoffs",
    service: "custom-crm-and-workflows",
    title: "Manual handoffs where leads and jobs get lost",
    summary:
      "When a lead is won or a job is finished, the next step starts on its own: scheduling, invoicing or a follow-up, with the right person notified.",
    relatedService: "ai-follow-ups",
    locations: ["burbank", "pasadena", "inglewood", "long-beach"],
  },
  {
    slug: "first-ai-automation-projects-small-business-los-angeles",
    service: "custom-crm-and-workflows",
    title: "AI automation for a small business in Los Angeles: five first projects ranked by effort",
    summary:
      "Follow-ups, lead replies, an AI receptionist, receipt capture and connected tools, ranked from least to most setup effort, with assumed ranges and when to wait.",
    relatedService: "ai-follow-ups",
    locations: ["los-angeles", "pasadena", "glendale", "burbank"],
    seeAlso: [
      "connecting-disconnected-tools",
      "unanswered-quote-follow-ups",
      "ai-receptionist-vs-answering-service-vs-voicemail",
      "questions-to-ask-before-hiring-an-ai-consultant",
    ],
  },
  {
    slug: "questions-to-ask-before-hiring-an-ai-consultant",
    service: "custom-crm-and-workflows",
    title: "Questions to ask before hiring an AI consultant",
    summary:
      "A ten question checklist to use with any AI consultant, including me: scope, ownership, data, mistakes, review, running costs and the exit, with red flags and a scoping example.",
    relatedService: "ai-agents",
    locations: ["pasadena", "los-angeles", "santa-monica", "culver-city"],
    seeAlso: [
      "first-ai-automation-projects-small-business-los-angeles",
      "ai-receptionist-buyer-checklist",
      "connecting-disconnected-tools",
    ],
  },

  // AI Customer Support Assistants
  {
    slug: "repetitive-support-questions",
    service: "ai-customer-support",
    title: "The same questions on every channel, all day",
    summary:
      "An AI assistant answers the common ones on chat, email and WhatsApp, and hands the rest to a person with full context.",
    relatedService: "ai-agents",
    locations: ["los-angeles", "santa-monica", "long-beach", "inglewood"],
    highlight: true,
  },
  {
    slug: "after-hours-customer-support",
    service: "ai-customer-support",
    title: "Customer support that stops at closing time",
    summary:
      "Customers who write in the evening or at the weekend get a useful answer straight away, and anything that needs a person is ready for the morning.",
    relatedService: "ai-receptionist",
    locations: ["santa-monica", "culver-city", "glendale", "los-angeles"],
  },
  {
    slug: "human-handover-with-context",
    service: "ai-customer-support",
    title: "Handovers where the customer has to start again",
    summary:
      "When a conversation needs a person, the assistant passes it over with a short summary and the details already collected.",
    relatedService: "custom-crm-and-workflows",
    locations: ["beverly-hills", "pasadena", "burbank", "torrance"],
  },
];

// A missing detail fails the build rather than shipping a thin page.
export const USE_CASES: UseCase[] = CARDS.map((card) => {
  const detail = DETAILS[card.slug];
  if (!detail) throw new Error(`No page copy for use case "${card.slug}"`);
  return { ...card, detail };
});

export function getUseCase(slug: string): UseCase | undefined {
  return USE_CASES.find((u) => u.slug === slug);
}

export function casesForService(service: ServiceSlug): UseCase[] {
  return USE_CASES.filter((u) => u.service === service);
}

/** The next use case of the same service, linked as a sibling. */
export function siblingUseCase(useCase: UseCase): UseCase {
  const own = casesForService(useCase.service);
  return own[(own.indexOf(useCase) + 1) % own.length];
}

/** One headline use case per service, for the home page. */
export const USE_CASE_HIGHLIGHTS: UseCase[] = USE_CASES.filter(
  (u) => u.highlight,
);
