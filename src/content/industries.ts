/**
 * Industries we work with. Each one appears on the home page and as a section on
 * /industries, pairing the problems we hear most often with what we build.
 */

import type { ProductSlug } from "./products";

export interface Industry {
  /** Used as the section's anchor, for example /industries#healthcare. */
  slug: string;
  name: string;
  /** One line for the home page. */
  summary: string;
  intro: string;
  problems: string[];
  solutions: string[];
  services: string[];
  products: ProductSlug[];
  note?: string;
}

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    summary: "Appointments, patient records and reminders for clinics, labs and hospitals.",
    intro:
      "Clinics, diagnostic labs and hospitals run on schedules, records and follow-ups. When those live on paper, phone calls and separate systems, patients wait longer and staff spend the day chasing information.",
    problems: [
      "Phones ring all day with questions about timings, prices and reports",
      "Appointments live in registers or spreadsheets, and no-shows are common",
      "Patient records are split between paper files and different systems",
      "Reports reach patients late, often by hand",
    ],
    solutions: [
      "Online booking with reminders on WhatsApp and SMS",
      "Patient portals for reports, prescriptions and bills",
      "AI assistants that answer common questions and book appointments",
      "Dashboards for appointments, revenue and follow-ups",
      "Connections to lab equipment, billing and existing hospital software",
    ],
    services: ["custom-software-development", "ai-and-automation", "mobile-apps"],
    products: ["ai-assist", "people"],
    note: "Patient data is handled with access controls, encryption and audit logs, designed with India's Digital Personal Data Protection Act, 2023 in mind.",
  },
  {
    slug: "education",
    name: "Education",
    summary: "Admissions, classes, tests and fees for schools, coaching institutes and teachers.",
    intro:
      "Schools and coaching institutes juggle admissions, timetables, classes, tests and fees, often across WhatsApp groups, spreadsheets and a patchwork of apps that don't talk to each other.",
    problems: [
      "Admission enquiries get lost between calls, walk-ins and WhatsApp",
      "Collecting fees and sending reminders takes hours every month",
      "Online classes, recordings and tests live in different tools",
      "Parents have no easy way to see attendance and progress",
    ],
    solutions: [
      "Learning platforms with live classes, recorded courses and tests",
      "Fee collection with UPI, instalments and automatic reminders",
      "Admission CRMs that track every enquiry through to enrolment",
      "Parent apps and WhatsApp updates for attendance and results",
      "Result analysis and dashboards for teachers and management",
    ],
    services: ["mobile-apps", "websites-and-web-apps", "ai-and-automation"],
    products: ["learn", "crm"],
  },
  {
    slug: "retail-and-ecommerce",
    name: "Retail and e-commerce",
    summary: "Online stores, inventory and billing that keep the shop and the website in step.",
    intro:
      "Retailers now sell in the shop, on their own website, on marketplaces and over WhatsApp. Keeping stock, prices and orders consistent across all of them is where most of the effort goes.",
    problems: [
      "Stock counts differ between the shop, the website and marketplaces",
      "Orders arrive on WhatsApp and Instagram with no proper record",
      "Checkout loses customers who want to pay by UPI or cash on delivery",
      "GST billing and reconciliation take too long",
    ],
    solutions: [
      "Online stores built for phones, with UPI, cards and cash on delivery",
      "Inventory synced across shop, website and marketplaces",
      "GST billing at the counter and online",
      "WhatsApp ordering and order-status updates",
      "Sales and stock dashboards",
    ],
    services: ["e-commerce", "data-and-analytics", "mobile-apps"],
    products: ["books", "ai-assist"],
  },
  {
    slug: "finance",
    name: "Finance",
    summary: "Secure portals, onboarding and reporting for lenders, insurers and accounting firms.",
    intro:
      "Financial services firms, from lenders and insurance agencies to accounting practices, need software that is secure, auditable and simple for customers who may not be comfortable online.",
    problems: [
      "Customer onboarding means paper forms and repeated visits",
      "Loan, policy or client status lives in spreadsheets and email",
      "Compliance reports are put together by hand",
      "Customers call to ask for statements and updates",
    ],
    solutions: [
      "Digital onboarding with document upload and verification through approved providers",
      "Customer portals for statements, payments and requests",
      "Internal tools for applications, approvals and collections",
      "Automated reports with full audit trails",
      "Assistants that answer routine account questions",
    ],
    services: ["custom-software-development", "data-and-analytics", "ai-and-automation"],
    products: ["crm", "books"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    summary: "Production tracking, inventory and dealer portals for factories and suppliers.",
    intro:
      "Manufacturers and suppliers manage raw material, production plans, quality checks, dispatch and dealer orders, and much of it is still tracked on paper and spreadsheets on the factory floor.",
    problems: [
      "Production status is only known by walking the floor or calling a supervisor",
      "Raw material shortages show up too late",
      "Dealer orders come by phone and WhatsApp, with mistakes",
      "Quality and maintenance records are kept on paper",
    ],
    solutions: [
      "Production tracking apps for the shop floor",
      "Inventory and purchase planning for raw material",
      "Ordering portals for dealers and distributors",
      "Quality check and maintenance logs on tablets",
      "Dashboards for output, rejects and dispatch",
    ],
    services: ["custom-software-development", "mobile-apps", "data-and-analytics"],
    products: ["books", "people"],
  },
  {
    slug: "startups",
    name: "Startups",
    summary: "First versions, MVPs and the engineering team you haven't hired yet.",
    intro:
      "Early-stage founders need to ship a first version quickly, learn from real users, and not spend their runway on code they will throw away. We work as your product and engineering team until you build your own.",
    problems: [
      "No technical co-founder or in-house team yet",
      "MVP quotes that are too big, too slow or too vague",
      "A first version built in a hurry that is hard to extend",
      "Investors asking for metrics you can't easily produce",
    ],
    solutions: [
      "MVPs scoped to test your riskiest assumption first",
      "Web and mobile apps on a stack you can hire for later",
      "A clean handover when you hire your own engineers",
      "Analytics and investor-ready metrics from day one",
      "A dedicated team, month to month, while you grow",
    ],
    services: ["custom-software-development", "ui-ux-design", "mobile-apps", "cloud-and-devops"],
    products: ["crm", "ai-assist"],
  },
];
