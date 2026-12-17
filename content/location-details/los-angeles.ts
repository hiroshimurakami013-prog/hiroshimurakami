import type { LocationDetail } from "../locations.ts";

// The broad hub: every kind of business, every language, long distances.
// The angle is variety and scale, so the page is about choosing where to
// start rather than about one industry.

export const LOS_ANGELES: LocationDetail = {
  seoTitle: "AI Automation in Los Angeles | Hiroshi Murakami",
  seoDescription:
    "AI receptionists, follow-ups, custom workflows and AI accounting for small and mid-size businesses in Los Angeles. Remote-first, with a person in charge.",
  headline: "AI automation for Los Angeles businesses, whatever you sell",
  lead: "AI automation for a small business in Los Angeles means handing the repetitive work, answering calls, replying to leads, chasing follow-ups and keeping the books matched, to AI workflows that a person on your team still checks. I set these up for Los Angeles businesses remote-first, most often starting with an AI receptionist for missed calls or AI accounting for books that are always behind. Los Angeles is not one market, though. A restaurant group in one neighbourhood, a garment wholesaler downtown, a law practice on the Westside and a contractor in the Valley all lose time in very different places, so this page is about finding your place on that map first.",
  keyFacts: [
    "AI automation for a small business in Los Angeles can take on answering calls, replying to leads, chasing follow-ups and matching the books.",
    "An AI receptionist for a Los Angeles business can keep the phone number the business already has.",
    "AI voice and chat systems can often serve Los Angeles customers in more than one language.",
    "Hiroshi Murakami sets up AI automation for Los Angeles businesses over video calls and messages.",
  ],
  angle:
    "The broad hub: every industry, many languages and a lot of driving. Where to start when your business could be anything.",
  sections: [
    {
      kind: "prose",
      heading: "One city, many kinds of busy",
      paragraphs: [
        "Most Los Angeles small businesses share three pressures, whatever they do. Customers expect a fast answer at any hour. Staff are expensive to hire and hard to keep, so the people you have are stretched across the phone, the inbox and the actual work. And the software stack has grown one subscription at a time, so the same customer lives in four places and nobody is sure which one is right.",
        "The city adds its own twist. Customers and suppliers are spread across a huge area, which means more calls, more messages and more time in the car instead of at a desk. Many businesses serve customers in more than one language. And demand swings with the seasons, with production schedules, with events and with tourism, so the workload is rarely flat.",
        "None of this needs a giant software project. It usually needs one well chosen system that removes the most expensive bottleneck, then a second one once the first is trusted.",
      ],
    },
    {
      kind: "points",
      heading: "Where Los Angeles businesses usually start",
      intro:
        "In a free AI audit we look for the one problem that costs the most, then pick the smallest system that fixes it. These are the starting points that come up most often across the city.",
      points: [
        {
          title: "Calls that nobody picks up",
          text: "Service businesses, clinics and trades lose callers to voicemail during lunch, on busy afternoons and after closing. An AI receptionist answers, books or takes a proper message, and hands anything urgent to a person.",
          links: [
            {
              href: "/use-cases/ai-receptionist-buyer-checklist",
              label: "How to choose an AI receptionist",
            },
            {
              href: "/use-cases/ai-receptionist-vs-answering-service-vs-voicemail",
              label: "AI receptionist, answering service or voicemail",
            },
            {
              href: "/use-cases/ai-receptionist-for-accounting-firms",
              label: "AI receptionist for accountants",
            },
          ],
        },
        {
          title: "Leads that wait until tomorrow",
          text: "In a market with this much competition, the business that replies first often wins the job. AI lead qualification replies to web forms and DMs within minutes and books the good ones straight into a calendar.",
          links: [
            {
              href: "/use-cases/unanswered-quote-follow-ups",
              label: "Follow-ups for quotes sent and never answered",
            },
          ],
        },
        {
          title: "Tools that do not talk",
          text: "A booking app, a spreadsheet, an accounting package and a group chat. Custom workflows connect them so a job moves from enquiry to invoice without anyone retyping it.",
          links: [
            {
              href: "/use-cases/first-ai-automation-projects-small-business-los-angeles",
              label: "Five first AI automation projects, ranked by effort",
            },
            {
              href: "/use-cases/questions-to-ask-before-hiring-an-ai-consultant",
              label: "Questions to ask before hiring an AI consultant",
            },
          ],
        },
        {
          title: "Books that are always behind",
          text: "Owners who do their own bookkeeping at night, or wait weeks for an accountant to catch up, start with AI accounting: receipts and invoices captured as they arrive, coded and ready for review.",
          links: [
            {
              href: "/use-cases/ai-year-end-bookkeeping-cleanup-checklist",
              label: "Year-end bookkeeping cleanup checklist",
            },
            {
              href: "/use-cases/ai-payment-processor-payout-reconciliation",
              label: "Why card deposits never match the sales report",
            },
            {
              href: "/use-cases/ai-vs-ocr-vs-manual-invoice-entry",
              label: "AI vs OCR vs manual invoice entry",
            },
            {
              href: "/use-cases/chatgpt-vs-accounting-software-ai-vs-custom-automation",
              label: "ChatGPT vs accounting software AI vs custom automation",
            },
            {
              href: "/use-cases/why-bank-reconciliation-does-not-balance",
              label: "Why your bank reconciliation does not balance",
            },
          ],
        },
      ],
    },
    {
      kind: "points",
      heading: "Pick your first AI automation in three questions",
      intro:
        "You can answer these on your own, in an afternoon, before talking to anyone. Whichever question gets the most uncomfortable answer is usually where the first system belongs.",
      points: [
        {
          title: "Where do customers wait longest for a reply?",
          text: "Check your missed call log, your voicemail and the time stamps on last week's web enquiries. If callers from across the city end up in voicemail while your team is out on jobs or stuck on the freeway, start with the phone. If form leads sit until the next morning, start with the first reply.",
          links: [
            {
              href: "/use-cases/missed-calls-at-the-front-desk",
              label: "Missed calls at the front desk",
            },
            {
              href: "/use-cases/instant-callback-for-web-leads",
              label: "Instant callback for web leads",
            },
          ],
        },
        {
          title: "Which task gets retyped from one tool into another?",
          text: "Watch for the moment someone copies a name, an order or an invoice total from one screen into a second one. Booking app to spreadsheet, inbox to accounting package, supplier invoice to the books. A task retyped every day is a strong candidate, because the rules are already known and the result is easy to check.",
          links: [
            {
              href: "/use-cases/data-entry-across-tools",
              label: "Data entry across tools",
            },
            {
              href: "/use-cases/ai-accounts-payable-invoice-capture",
              label: "AI accounts payable invoice capture",
            },
          ],
        },
        {
          title: "Which task happens at night or at the weekend?",
          text: "If you answer customer messages from the couch, or catch up on receipts on a Sunday, write down how often. Work that only gets done outside business hours is the work a system can take first, with a person reading the summary the next morning.",
          links: [
            {
              href: "/use-cases/after-hours-customer-support",
              label: "After-hours customer support",
            },
            {
              href: "/use-cases/ai-expense-categorization",
              label: "AI expense categorization",
            },
          ],
        },
      ],
    },
    {
      kind: "split",
      heading: "Many languages, one front desk",
      paragraphs: [
        "Los Angeles is one of the most linguistically diverse places in the country, and plenty of small businesses here already switch between English and Spanish, or Korean, Armenian, Tagalog, Mandarin and others, several times a day. That is a strength, but it is hard to staff for, especially after hours.",
        "Modern AI voice and chat systems can answer in several languages and pass the conversation to a person with a written summary in English. Every language you switch on is tested with real phrases from your customers before it goes live, and a person reviews the first conversations.",
      ],
      asideHeading: "What stays with your team",
      aside: [
        "Anything involving money, health, legal advice or a complaint is handed to a person.",
        "You decide which languages are offered and how the AI introduces itself.",
        "Every conversation is logged, so you can read exactly what was said.",
      ],
    },
  ],
  serviceOrder: [
    "ai-receptionist",
    "ai-lead-qualification",
    "custom-crm-and-workflows",
    "ai-accounting",
    "ai-customer-support",
    "ai-follow-ups",
    "custom-voice-agents",
    "ai-agents",
  ],
  serviceNotes: {
    "ai-receptionist":
      "For the front desks that cannot cover every call across a long day and a wide service area.",
    "ai-lead-qualification":
      "For crowded categories where the fastest reply tends to win the job.",
    "custom-crm-and-workflows":
      "For businesses that grew one app at a time and now retype the same customer into several of them.",
    "ai-customer-support":
      "For shops and service businesses answering the same questions in more than one language.",
  },
  useCases: [
    {
      slug: "after-hours-calls",
      note: "Across a city this size, plenty of customers call after work, on their commute or at the weekend. This scenario shows how those calls stop going to voicemail.",
    },
    {
      slug: "web-form-lead-response",
      note: "When several competitors are a search away, a reply within minutes matters. A good fit for contractors, studios and professional services across the city.",
    },
    {
      slug: "connecting-disconnected-tools",
      note: "Common in Los Angeles businesses that added a new app for every new problem and now copy data between them every day.",
    },
    {
      slug: "repetitive-support-questions",
      note: "Hours, prices, parking, delivery areas: the same questions, often in more than one language, across phone, chat and social messages.",
    },
    {
      slug: "invoice-and-receipt-capture",
      note: "For wholesalers, restaurants and trades that handle stacks of supplier invoices and receipts every week.",
    },
  ],
  faqs: [
    {
      question: "Do you work with businesses anywhere in the City of Los Angeles?",
      answer:
        "Yes. The work is remote-first, so it makes no difference whether you are downtown, on the Westside, in the Valley, in South Los Angeles or near the harbor. Audits, setup and check-ins happen over video calls and messages, which also saves you the drive.",
    },
    {
      question: "My customers speak different languages. Can the AI handle that?",
      answer:
        "Often, yes. Current AI voice and chat systems can work in several languages. Each language is tested with your own phrases before launch, and anything the AI is unsure about goes to a person with a summary in English.",
    },
    {
      question: "We are a small team. Is this only for bigger companies?",
      answer:
        "No. Most of the businesses this is designed for have somewhere between one and a few dozen people. Small teams usually feel the benefit sooner, because one missed call or one late invoice matters more to them.",
    },
    {
      question: "Which service should a Los Angeles business start with?",
      answer:
        "Whichever problem costs you the most today. For many service businesses that is missed calls, for others it is slow lead replies or books that are always behind. The free AI audit exists to find that answer with you, with no obligation.",
    },
    {
      question: "How do I know if my business is ready for AI automation?",
      answer:
        "You are ready if three things are true. There is a task your team repeats every week in roughly the same way. One person owns that task and can explain how it should be done. And someone has time to review what the AI does, at least for the first few weeks. Software and budget questions come after that.",
    },
    {
      question: "Do you set up AI receptionists for Los Angeles businesses?",
      answer:
        "Yes. An AI receptionist is one of the most common starting points in the city, often as overflow when the front desk is busy and as cover in the evening. It keeps your existing number, books into your calendar where possible and sends a written summary of each call to your team.",
    },
    {
      question: "How does an AI receptionist work for a Los Angeles business?",
      answer:
        "It answers your business calls remotely, so nothing is installed at your premises. You keep your existing number and forward calls to it, always, when nobody picks up, when the line is busy or only outside hours. It can take calls at any hour, books into your calendar where your system allows it and sends a written summary of each call. Anything urgent, sensitive or unclear goes to a named person on your team, using the rules you set. It is a phone system, not a lobby kiosk or screen.",
    },
    {
      question: "How much time could AI automation save my business?",
      answer:
        "There is no honest single number, because it depends on your volume and how much review you keep. For the books, the free accounting automation savings calculator on this site gives a rough range from four numbers. For calls and leads, the free audit looks at your real volumes before anything is promised.",
    },
  ],
  neighbours: [
    "santa-monica",
    "beverly-hills",
    "culver-city",
    "inglewood",
    "glendale",
    "burbank",
    "pasadena",
    "long-beach",
    "torrance",
  ],
  ctaTitle: "Find the first fix for your Los Angeles business",
};
