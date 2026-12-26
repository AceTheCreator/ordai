/**
 * Single source of truth for Ordai's website copy and config.
 * Copy is taken from "Ordai: Positioning & Messaging (Draft v1)".
 *
 * Rules from the positioning doc that this site follows:
 *  - Broad on the website, specific in the conversation.
 *  - No SaaS-style pricing tiers, no tool names, no "voice" in tagline.
 *  - Never claim clients, markets or results we don't have yet.
 */

/* ------------------------------------------------------------------ */
/* Config: fill these in before launch                                  */
/* ------------------------------------------------------------------ */

export const config = {
  name: "Ordai",
  /** Production URL, used for canonical URLs, sitemap and OG images. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ordai.ai",
  /** Where "Book a strategy call" goes (Cal.com / Calendly link). */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "mailto:hello@ordai.ai?subject=Strategy%20call",
  /** "Hear our AI agent live": tel: link to the demo agent, or a recorded demo URL. */
  demoUrl: process.env.NEXT_PUBLIC_DEMO_URL ?? "#frontdesk",
  email: "hello@ordai.ai",
  /**
   * Open decision: final homepage headline (A / B / C).
   * Words inside *asterisks* render in the muted accent tone.
   */
  headline: "B" as "A" | "B" | "C",
  /** Open decision: flagship offer name. */
  flagshipName: "Ordai Frontdesk",
  /**
   * Trust strip under the hero. Leave EMPTY until true: never list markets
   * or industries without at least one real client or pilot.
   * e.g. { markets: ["Nigeria", "US", "UK"], industries: ["real estate", "healthcare"] }
   */
  trust: { markets: [] as string[], industries: [] as string[] },
  socials: [] as { label: string; href: string }[],
};

/* ------------------------------------------------------------------ */
/* Copy                                                                 */
/* ------------------------------------------------------------------ */

export const headlines = {
  A: "AI agents that *work* for your business.",
  B: "We build the AI your business *runs on.*",
  C: "Custom AI agents, *built and run* for you.",
} as const;

export const hero = {
  eyebrow: "AI agency · Design · Build · Run",
  ticker: ["Ordai is an AI agency", "Design · Build · Run", "Phone · WhatsApp · Web chat", "Agents that work 24/7"],
  subheadline:
    "Ordai designs, builds and manages AI agents and automation: from agents that answer every customer call and message, to systems that run your marketing and operations in the background.",
  primaryCta: "Book a strategy call",
  secondaryCta: "Hear our AI agent live",
};

export const description =
  "Ordai is an AI agency that designs, builds and runs custom AI agents and automation for growing businesses, starting with agents that answer every customer call and message.";

export const problem = {
  eyebrow: "The problem",
  meta: "Why it matters",
  title: "Every missed call is a customer who *called someone else.*",
  body: "Growing businesses lose time and revenue to two things: manual work that eats the team's hours, and customer conversations that never get answered. After hours, on weekends, mid-job, in the middle of a busy day.",
  points: [
    { k: "Calls go to voicemail", v: "Inquiries from your ads land when nobody's free to pick up." },
    { k: "Messages wait for hours", v: "WhatsApp and web chats sit unanswered while interest cools." },
    { k: "Your team does robot work", v: "Follow-ups, data entry and reports take hours that should go to customers." },
  ],
};

export const services = {
  eyebrow: "Services",
  meta: "Our expertise",
  title: "AI agents for the *front* and the *back* of your business.",
  intro:
    "We start with the agents that talk to your customers, then the ones that run your operations.",
  items: [
    {
      n: "01",
      name: "AI Customer Agents",
      kind: "Voice + chat",
      flagship: true,
      body: "Voice and chat agents that answer calls, WhatsApp messages and web chats 24/7. They qualify leads, book appointments, answer FAQs and hand off to your team when it matters.",
      outcome: "Never miss another customer.",
      tags: ["Phone", "WhatsApp", "Web chat", "Booking", "Hand-off"],
    },
    {
      n: "02",
      name: "AI Marketing & Creative",
      kind: "Creative",
      body: "AI-assisted ad creative, copy and content production, plus testing workflows that tell you which ads actually convert.",
      outcome: "More creative, tested faster, for less.",
      tags: ["Ad creative", "Copy", "Content", "Testing"],
    },
    {
      n: "03",
      name: "Workflow Automation & Internal Agents",
      kind: "Automation",
      body: "Agents that handle the repetitive work behind the scenes: lead routing, follow-ups, reporting, document processing, CRM updates.",
      outcome: "Give your team their hours back.",
      tags: ["Lead routing", "Follow-ups", "Reporting", "Documents", "CRM"],
    },
    {
      n: "04",
      name: "Custom AI Solutions",
      kind: "Custom builds",
      body: "Have something specific in mind? We scope, prototype and build custom AI systems: internal assistants, knowledge bases, data tools and integrations.",
      outcome: "If it can be done with AI, we'll build it.",
      tags: ["Assistants", "Knowledge bases", "Data tools", "Integrations"],
    },
  ],
};

export const flagship = {
  eyebrow: "Flagship",
  meta: "Packaged offer",
  title: "An AI front desk that *never* misses a customer.",
  body: "An AI agent that answers every call and message, qualifies the customer, books them in and logs everything to your CRM or sheet.",
  flow: [
    { k: "Answer", v: "Every call, WhatsApp message and web chat, in seconds, 24/7." },
    { k: "Qualify", v: "Asks the right questions, so your team only talks to real buyers." },
    { k: "Book", v: "Puts the appointment, viewing or consultation straight in the calendar." },
    { k: "Log", v: "Writes everything to your CRM or sheet and hands off when it matters." },
  ],
};

export const useCases = {
  eyebrow: "Industries",
  meta: "Where it works",
  title: "Built around how *your* customers reach you.",
  items: [
    { k: "Real estate", v: "Every buyer and tenant inquiry answered in seconds, qualified and booked for a viewing, 24/7." },
    { k: "Clinics & dental", v: "An AI front desk that books, reschedules and answers patient questions after hours." },
    { k: "Home services", v: "Your phone gets answered on every job, every evening and every weekend." },
    { k: "Schools, hospitals & logistics", v: "Automate the questions your team answers 100 times a day, on WhatsApp, phone and web." },
    { k: "Banks, fintech & larger firms", v: "Custom AI agents and automation for customer service and internal operations, designed for your systems and your customers." },
    { k: "Property developers", v: "Every inquiry from your ads gets a reply in seconds, is qualified, and is booked for an inspection." },
  ],
};

export const howWeWork = {
  eyebrow: "Process",
  meta: "Delivery framework",
  title: "Discovery. Build. *Run.*",
  intro: "We don't hand you a tool and walk away. We own the build, the integration and the ongoing results.",
  steps: [
    {
      n: "01",
      k: "Discovery",
      meta: "Free · 30 min",
      v: "We map your calls, messages, missed-call rate and booking flow, and find where an agent pays off first.",
    },
    {
      n: "02",
      k: "Build",
      meta: "1–2 weeks",
      v: "We write the scripts, connect your phone line, WhatsApp, calendar and CRM, and test until it sounds like you.",
    },
    {
      n: "03",
      k: "Run",
      meta: "Monthly",
      v: "We monitor every conversation, tune the agent and report on calls answered, bookings made and hours saved.",
    },
  ],
};

export const difference = {
  eyebrow: "Why Ordai",
  meta: "Tools vs. a team",
  title: "Not another tool to set up. *A team that runs it.*",
  rows: [
    { k: "Setup", them: "You configure it yourself", us: "We design and build it for you" },
    { k: "Integration", them: "Figure out the connections", us: "Plugged into the systems you already use" },
    { k: "After launch", them: "You're on your own", us: "Monitored, tuned and reported on monthly" },
    { k: "Scope", them: "One feature, one tool", us: "Customer agents first, then the rest of your operations" },
  ],
};

export const faqs = [
  {
    q: "What does Ordai do?",
    a: "We're an AI agency. We build custom AI agents for businesses. Most clients start with an agent that handles their customer calls and messages, then we automate the rest.",
  },
  {
    q: "Do you only build voice agents?",
    a: "No. Customer agents (voice and chat) are where most clients start, but we also build AI marketing and creative workflows, internal automation, and custom AI systems like assistants, knowledge bases and data tools.",
  },
  {
    q: "How does an engagement work?",
    a: "Discovery, Build, Run. It starts with a free 30-minute strategy call where we map your calls and workflows. We then build and test your agent, typically in 1–2 weeks for a customer agent. After launch we run it on a monthly retainer: monitoring, tuning and reporting.",
  },
  {
    q: "What happens when the agent can't handle a conversation?",
    a: "It hands off to your team. We design the hand-off rules with you, so the agent covers the routine and your people step in when it matters.",
  },
  {
    q: "Will it work with the tools we already use?",
    a: "Yes. We plug into how your business already works: your phone line, WhatsApp, website chat, calendar and CRM, or even a simple spreadsheet.",
  },
  {
    q: "How much does it cost?",
    a: "Every engagement is scoped to your business, typically as a one-off setup plus a monthly retainer for running the agent. We'll give you a clear proposal after the strategy call.",
  },
  {
    q: "Do we need a technical team?",
    a: "No. We own the build, the integration and the ongoing results. You tell us how your business works; we handle the rest.",
  },
];

export const finalCta = {
  title: "Stop losing customers to *voicemail.*",
  body: "Book a free 30-minute strategy call. We'll map where your calls, messages and manual work are leaking time and revenue, and show you what an AI agent would do about it.",
};

/** Section links are "/#id" so they work from every route (Lenis glides when already on "/"). */
export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Frontdesk", href: "/#frontdesk" },
  { label: "How we work", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/#faq" },
];

/* ------------------------------------------------------------------ */
/* About page (derived from the positioning doc; no unproven claims)    */
/* ------------------------------------------------------------------ */

export const about = {
  metaDescription:
    "The story behind Ordai: why we started an AI agency, what we're building towards, and the values we work by.",
  hero: {
    eyebrow: "About Ordai",
    title: "AI is easy to buy. *We make it work.*",
    body: "Ordai is an AI agency started by two friends who kept seeing the same gap: businesses could buy AI, but nobody was there to make it actually work for them. So we decided to be that team.",
  },
  story: {
    eyebrow: "Our story",
    meta: "Where Ordai comes from",
    title: "We kept seeing *the same gap.*",
    lead: "The tools were everywhere. The results weren't.",
    paragraphs: [
      "Every growing business we talked to had the same two problems: manual work eating their team's hours, and customer calls and messages that went unanswered after hours, on weekends, or in the middle of a busy day.",
      "The technology to fix that already existed. What was missing was the work in between: designing the agent, connecting it to the phone line, WhatsApp, calendar and CRM, testing it until it sounds right, and tuning it once real customers start talking to it. Most businesses don't have someone to do that, and they shouldn't need to.",
      "That's why we started Ordai. Not to sell another piece of software you have to set up yourself, but to be the team that designs it, builds it, runs it, and is accountable for the result.",
    ],
  },
  mission: {
    eyebrow: "Mission & vision",
    meta: "What we're building towards",
    title: "Why we do *this work.*",
    items: [
      {
        k: "Mission",
        v: "Help growing businesses never miss a customer and give their teams their hours back, with AI agents we design, build and run for them.",
      },
      {
        k: "Vision",
        v: "A world where every growing business has an AI team working in the background, the same way the biggest companies do, without needing to hire one.",
      },
    ],
  },
  values: {
    eyebrow: "Values",
    meta: "How we operate",
    title: "Four rules we *work by.*",
    items: [
      {
        k: "Outcomes, not tools",
        v: "We talk in calls answered, bookings made and hours saved. Which model or platform sits underneath is our problem, not yours.",
      },
      {
        k: "Prove it first",
        v: "We start where results are easiest to see, usually your customer conversations, and expand once it's working.",
      },
      {
        k: "Own the result",
        v: "We don't hand over a tool and walk away. We monitor, tune and report on it every month.",
      },
      {
        k: "Honest by default",
        v: "We only publish clients, numbers and results that are real. If we haven't done something yet, we'll tell you.",
      },
    ],
  },
  today: {
    eyebrow: "Where we are",
    meta: "Early, on purpose",
    title: "A young agency. *That's the point.*",
    points: [
      { k: "Founder-led", v: "You work directly with the people building your agents. No account managers in between." },
      { k: "Focused", v: "We start with customer agents for phone, WhatsApp and web chat, the place AI pays off fastest." },
      { k: "Building in the open", v: "As our first projects go live, we'll share what we learned here. Real results only." },
    ],
  },
  closing: {
    title: "Want to hear the *rest of the story?*",
    body: "The best way to get to know us is a 30-minute call about your business.",
  },
};
