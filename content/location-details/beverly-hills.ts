import type { LocationDetail } from "../locations.ts";

// Beverly Hills: professional services (law, wealth management,
// accounting), high-end retail and medical, dental and aesthetic practices.
// The angle is discretion and a high standard of service: the AI has to
// sound like the business, protect privacy and know when to step aside.

export const BEVERLY_HILLS: LocationDetail = {
  seoTitle: "Discreet AI for Beverly Hills Practices | Hiroshi Murakami",
  seoDescription:
    "Discreet AI for Beverly Hills medical and aesthetic practices, law and wealth firms and boutiques: call screening, confirmations and polished handovers.",
  headline: "Discreet AI for Beverly Hills practices, firms and boutiques",
  lead: "AI automation for a Beverly Hills business means discreet call answering, appointment confirmations, polite screening and handoffs to a named person, set up and run remotely, with client details kept private and anything sensitive left to your team. Medical, dental and aesthetic practices, law and wealth management firms, accountants and high-end boutiques here are judged on the details, and their clients notice a missed call, a clumsy hold message or a question asked twice. So the AI described on this page is discreet by design and steps aside gracefully when a person should take over.",
  angle:
    "Medical and aesthetic practices, law and wealth firms and luxury retail. Discretion, polish and a seamless step to a person.",
  sections: [
    {
      kind: "points",
      heading: "What a high standard of service means for AI",
      intro:
        "Before anything is switched on for a Beverly Hills business, we agree on how the AI behaves. These four principles shape every setup.",
      points: [
        {
          title: "It sounds like your business",
          text: "Greetings, phrasing and tone are written with you and tested on real calls. No robotic menus, no pushy upselling, no over-familiar small talk.",
        },
        {
          title: "It says less, not more",
          text: "The AI confirms identity before discussing an appointment, never reads out sensitive details and keeps summaries to what your team needs.",
        },
        {
          title: "It knows when to step aside",
          text: "Existing clients, VIPs you name, complaints and anything delicate go straight to a person, with a summary so the client never repeats themselves.",
        },
        {
          title: "It is open about what it is",
          text: "It introduces itself as an AI assistant for your business. Clients appreciate the honesty, and anyone can ask for a person.",
        },
      ],
    },
    {
      kind: "prose",
      heading: "Medical, dental and aesthetic practices",
      paragraphs: [
        "Practices here often book long, high-value appointments, so a no-show or a missed new patient enquiry is costly. An AI receptionist covers the calls the coordinator cannot take, books consultations into your system and answers practical questions about location, parking and preparation. Confirmation calls a day or two before each visit let patients confirm or move the appointment in a short, courteous conversation, which tends to work better than a text that is easy to ignore.",
        "The AI never gives medical opinions, discusses results or quotes treatment prices you have not approved. Those conversations belong to your team.",
      ],
    },
    {
      kind: "split",
      heading: "Law, wealth and accounting firms",
      paragraphs: [
        "Professional firms receive a steady flow of calls from people who are not a fit: the wrong practice area, a matter below your minimum or a sales pitch. Each one takes a senior person's attention. AI screening asks a few polite questions, routes promising enquiries to the right person with a summary and handles the rest courteously, so nobody feels brushed off.",
        "For firms that manage books for clients, AI reconciliation prepares the monthly matching and flags exceptions for review, which keeps client reporting on schedule without adding staff.",
      ],
      asideHeading: "Privacy, plainly",
      aside: [
        "Calls and messages are only recorded with notice.",
        "Data is kept only as long as you need it and is not used to train public AI models.",
        "Access is limited to the people you name.",
      ],
    },
    {
      kind: "split",
      heading: "Three calls AI should never take, and the discreet handoff",
      paragraphs: [
        "Some calls carry too much weight for a script, however polished. Before launch we agree three of them with you in writing, and the AI passes each one to a person as soon as it recognises it.",
        "First, a client in distress: a patient worried after a procedure, or a client whose matter has suddenly become urgent. Second, anything about fees, a dispute or a complaint, where one careless word can cost a long relationship. Third, a caller asking about someone else, such as a journalist, opposing counsel or a stranger asking whether a particular person is your client. The AI never confirms or denies who your clients are.",
        "The handoff goes to a named person, not a shared inbox. The AI tells the caller who will call back, within the hours you set, then sends that person a short private note: who rang, the reason in one line and the words that triggered the handoff. If that person is away, a second name you choose receives it. The AI promises nothing your team has not agreed to.",
      ],
      asideHeading: "What to log for privacy",
      aside: [
        "The time, the caller's number and which of the three rules sent the call to a person.",
        "Who received the handoff and when they replied.",
        "No medical, legal or account details in the log itself, only a pointer to your own system.",
        "A monthly look at the log with the owner, deleting entries you no longer need.",
      ],
    },
  ],
  serviceOrder: [
    "ai-receptionist",
    "custom-voice-agents",
    "ai-lead-qualification",
    "ai-customer-support",
    "ai-accounting",
    "ai-follow-ups",
    "custom-crm-and-workflows",
    "ai-agents",
  ],
  serviceNotes: {
    "ai-receptionist":
      "Courteous overflow cover and consultation booking for practices and firms.",
    "custom-voice-agents":
      "Confirmation calls before long, high-value appointments.",
    "ai-lead-qualification":
      "Polite screening so senior people only take the calls that fit.",
    "ai-customer-support":
      "Handovers that pass the full context to a person, so clients never repeat themselves.",
    "ai-accounting":
      "Monthly reconciliation prepared for review, for firms that keep books for clients.",
  },
  useCases: [
    {
      slug: "missed-calls-at-the-front-desk",
      note: "For practices where the coordinator is with a patient and a new enquiry would otherwise reach voicemail.",
    },
    {
      slug: "appointment-confirmation-calls",
      note: "For practices booking long appointments, where an empty chair is expensive and a personal confirmation call fits the experience.",
    },
    {
      slug: "screening-unqualified-sales-calls",
      note: "For law, wealth and accounting firms where senior people field calls that were never a fit.",
    },
    {
      slug: "human-handover-with-context",
      note: "For businesses where the step from AI to a person has to feel seamless to a demanding client.",
    },
    {
      slug: "automated-bank-reconciliation",
      note: "For accounting and wealth firms that keep monthly books for clients.",
    },
  ],
  faqs: [
    {
      question: "Our clients expect a person. Will AI feel impersonal?",
      answer:
        "It is set up as overflow and after-hours cover, not a replacement for your team. Existing clients and anyone you name can be routed straight to a person, and every caller can ask for one. The goal is that nobody reaches voicemail.",
    },
    {
      question: "How is patient and client privacy protected?",
      answer:
        "The AI confirms identity before discussing appointments, keeps sensitive details out of summaries, records only with notice and stores data only as long as you need it. Your data is not used to train public AI models.",
    },
    {
      question: "Can the AI handle VIP clients differently?",
      answer:
        "Yes. Numbers or names you choose can skip the AI entirely, or be greeted by name and passed to a specific person straight away.",
    },
    {
      question: "Can AI confirm appointments for an aesthetic or dental practice?",
      answer:
        "Yes. A voice agent or text message confirms the next day's appointments in your practice's tone, offers to move a visit if plans have changed and frees the slot for someone on your waiting list. Anything clinical is passed to your staff.",
    },
    {
      question: "What if a caller asks whether someone is our client?",
      answer:
        "The AI neither confirms nor denies it. It takes a name, a number and the reason for the call, says someone from the team will respond if appropriate, and sends the note to the person you named. Your team decides whether and how to reply.",
    },
    {
      question: "Do you meet clients in Beverly Hills in person?",
      answer:
        "No. The work is remote-first: audits, setup and reviews happen over video calls and messages. That keeps meetings short and lets your team join from wherever they are, without a visitor in the practice.",
    },
  ],
  neighbours: ["los-angeles", "santa-monica", "culver-city"],
  ctaTitle: "Raise the standard of service at your Beverly Hills business",
};
