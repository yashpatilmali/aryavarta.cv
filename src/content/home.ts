/**
 * Copy for the home page sections that aren't services, products or industries.
 */

import type { Faq, TitledText } from "./services";

export const hero = {
  headline: "We build the software your business runs on.",
  subline:
    "Websites, mobile apps, AI tools and custom software for startups and growing businesses, in India and around the world.",
};

export const sections = {
  services: {
    title: "What we build",
    lead: "Eight services from one team. Use one, or combine them.",
  },
  products: {
    title: "Our own products",
    lead: "Software we build and run ourselves. All five are in early access, and you can try them before anyone else.",
  },
  process: {
    title: "How a project runs",
    lead: "The same five steps every time, so you always know what happens next.",
  },
  industries: {
    title: "Industries we work with",
    lead: "Different sectors, similar problems: work stuck in spreadsheets, enquiries lost on WhatsApp, reports put together by hand.",
  },
  commitments: {
    title: "What you can count on",
  },
  technologies: {
    title: "Technologies we use",
    lead: "Proven tools with large communities, so your software is easy to hire for and maintain.",
  },
  faq: {
    title: "Questions people ask before they call",
  },
};

export interface ProcessStep {
  name: string;
  text: string;
  youGet: string;
}

export const processSteps: ProcessStep[] = [
  {
    name: "Discover",
    text: "We learn how your business works, who the software is for and what success looks like. Usually one or two calls.",
    youGet: "A written scope, a fixed quote and a timeline.",
  },
  {
    name: "Design",
    text: "We map the flows and design the key screens. You click through a prototype before we write production code.",
    youGet: "A clickable prototype you approve.",
  },
  {
    name: "Build",
    text: "We build in one-week steps and show you working software every week. Priorities can change between demos.",
    youGet: "A demo and a short progress note every week.",
  },
  {
    name: "Launch",
    text: "We test on real devices, move your data, train your team and go live with a rollback plan ready.",
    youGet: "Live software, documentation and every account in your name.",
  },
  {
    name: "Support",
    text: "We stay on after launch to fix issues, keep things up to date and plan the next improvements with you.",
    youGet: "Agreed response times and a monthly update.",
  },
];

export const commitments: TitledText[] = [
  {
    title: "You talk directly to the engineers.",
    text: "The people building your software join your calls and answer your messages. Nothing gets lost between layers of account managers.",
  },
  {
    title: "A clear written quote before work starts.",
    text: "Scope, price, payment schedule and dates, in writing. If something needs to change, you get a written change note first.",
  },
  {
    title: "A demo every week.",
    text: "Working software you can click through, not a status report. You can change priorities before the next one.",
  },
  {
    title: "You own the code.",
    text: "Code, designs, domains and cloud accounts are in your name from day one. You can take them to another team at any time.",
  },
  {
    title: "Support after launch.",
    text: "Every project includes a support period after launch for fixes, and you can continue on a monthly plan with clear response times.",
  },
];

export interface TechGroup {
  name: string;
  items: string[];
}

export const technologyGroups: TechGroup[] = [
  {
    name: "Web",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue"],
  },
  {
    name: "Mobile",
    items: ["Flutter", "React Native", "Kotlin", "Swift"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Python", "Django", "FastAPI", "Go"],
  },
  {
    name: "Data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "BigQuery"],
  },
  {
    name: "Cloud",
    items: ["AWS", "Google Cloud", "Azure", "Docker", "Terraform"],
  },
  {
    name: "AI",
    items: ["OpenAI API", "Claude API", "Gemini API", "LangChain", "pgvector"],
  },
  {
    name: "Payments and messaging",
    items: ["Razorpay", "Cashfree", "Stripe", "UPI", "WhatsApp Business Platform"],
  },
];

export const homeFaqs: Faq[] = [
  {
    q: "How much does a project cost?",
    a: "It depends on the scope, so we don't publish a price list. After a free first call we send a written quote with a fixed price for a defined scope. Larger platforms can be split into phases so you can start small.",
  },
  {
    q: "How long does a project take?",
    a: "A website usually takes three to six weeks. The first version of an app or a custom system often takes two to four months. You get a dated plan with the quote and a demo every week, so you always know where things stand.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work remotely with clients anywhere, schedule calls inside your working hours, and agree the currency and payment terms in the quote.",
  },
  {
    q: "Who owns the code and the designs?",
    a: "You do, from day one. Code, designs, domains and cloud accounts are set up in your name.",
  },
  {
    q: "Will you sign an NDA?",
    a: "Yes. We are happy to sign a mutual NDA before you share the details of your idea or business.",
  },
  {
    q: "Can you take over a project someone else started?",
    a: "Yes. We begin with a short code review, tell you plainly what state it is in, and recommend whether to continue, fix or rebuild parts of it.",
  },
  {
    q: "How do payments work?",
    a: "Projects are usually paid in milestones: an advance to start, payments tied to delivered work, and the final payment at launch. Dedicated teams and support plans are billed monthly.",
  },
  {
    q: "What happens after launch?",
    a: "Every project includes a support period for fixes. After that you can choose a monthly support plan, ask for help as needed, or take everything in-house with our documentation.",
  },
];
