/**
 * Aryavarta's own products. All are in early access, with no public pricing yet.
 * Each one appears in the home page showcase and gets a page at /products/<slug>.
 * The UI previews are components in src/components/products/previews, matched by slug.
 */

import type { Faq, TitledText } from "./services";

export type ProductSlug = "ai-assist" | "books" | "crm" | "people" | "learn";

export interface Product {
  slug: ProductSlug;
  /** Full name, for example "Aryavarta Books". */
  name: string;
  /** Short name used in tabs and menus, for example "Books". */
  short: string;
  status: "Early access";
  /** One sentence describing what it does. */
  summary: string;
  metaDescription: string;
  description: string[];
  /** Three short points for the home page showcase. */
  highlights: string[];
  features: TitledText[];
  forWhom: TitledText[];
  faqs: Faq[];
  /** Describes the UI preview for people using screen readers. */
  previewLabel: string;
}

function earlyAccessFaq(short: string): Faq {
  return {
    q: "What does early access mean?",
    a: `We are opening ${short} to a small group of businesses first. You get hands-on setup help from the team that builds it, and your feedback shapes what comes next. There is no public pricing yet; any terms are agreed with you in writing before you pay anything.`,
  };
}

export const products: Product[] = [
  {
    slug: "ai-assist",
    name: "Aryavarta AI Assist",
    short: "AI Assist",
    status: "Early access",
    summary:
      "An AI assistant for your website and WhatsApp that answers customers in English, Hindi and other Indian languages, and hands over to your team.",
    metaDescription:
      "Aryavarta AI Assist answers your customers on your website and WhatsApp in English, Hindi and other Indian languages, and hands over to your team. Early access.",
    description: [
      "Customers ask the same questions all day: timings, prices, availability, order status, how to book. AI Assist answers them straight away on your website and on WhatsApp, in the language the customer writes in, using only the information you give it.",
      "When a question needs a person, or a customer asks for one, it hands the conversation to your team with the full history, so nobody has to repeat themselves.",
    ],
    highlights: [
      "Answers from your own documents, prices and policies",
      "English, Hindi, Hinglish and other Indian languages",
      "Hands over to your team with the full conversation",
    ],
    features: [
      {
        title: "Learns from your content",
        text: "Add documents, FAQs, price lists and web pages. Answers stay within what you have provided.",
      },
      {
        title: "Speaks your customers' language",
        text: "English, Hindi, mixed Hindi and English, and other Indian languages, matched to how each customer writes.",
      },
      {
        title: "Website and WhatsApp",
        text: "One assistant on your website chat and your WhatsApp Business number.",
      },
      {
        title: "Smooth handover",
        text: "Passes conversations to the right person with full context, during the hours you set.",
      },
      {
        title: "Bookings and enquiries",
        text: "Collects names, numbers and requirements, and can book appointments into your calendar.",
      },
      {
        title: "Conversation review",
        text: "See what customers ask and where the assistant was unsure, and improve answers in minutes.",
      },
    ],
    forWhom: [
      {
        title: "Clinics and diagnostic centres",
        text: "Timings, doctor availability, test prices and appointment booking.",
      },
      {
        title: "Schools and coaching institutes",
        text: "Admission questions, fee details, batch timings and demo classes.",
      },
      {
        title: "Shops and online stores",
        text: "Product questions, order status, returns and delivery times.",
      },
      {
        title: "Service businesses",
        text: "Quotes, availability and bookings for salons, repair services, travel agents and more.",
      },
    ],
    faqs: [
      earlyAccessFaq("AI Assist"),
      {
        q: "Will it make up answers?",
        a: "It is designed to answer only from the content you provide. When it isn't sure, it says so and offers to connect the customer to your team, and you can review every conversation.",
      },
      {
        q: "Do I need the WhatsApp Business Platform?",
        a: "For WhatsApp, yes. We help you get access through Meta or an approved provider as part of setup. The website chat works without it.",
      },
      {
        q: "Which languages does it support?",
        a: "English, Hindi and mixed Hindi and English, plus other major Indian languages such as Marathi, Gujarati, Tamil, Telugu, Kannada and Bengali. We test your use case in the languages your customers use before you go live.",
      },
    ],
    previewLabel:
      "Preview of AI Assist: a customer asks in Hinglish whether a clinic is open on Sunday, the assistant replies in Hinglish with timings, books an appointment, and offers to connect the front desk.",
  },
  {
    slug: "books",
    name: "Aryavarta Books",
    short: "Books",
    status: "Early access",
    summary: "GST billing, invoicing, inventory and accounting for small businesses.",
    metaDescription:
      "Aryavarta Books: GST invoices, payment reminders, inventory, purchases and accounting reports for small businesses in India. Early access.",
    description: [
      "Books brings the everyday money work of a small business into one place: GST invoices, purchase bills, stock, payments received and owed, and the reports your accountant asks for.",
      "It is built for owners and staff who aren't accountants. A GST invoice takes a few taps, stock updates itself as you buy and sell, and month-end reports are ready when you need them.",
    ],
    highlights: [
      "GST invoices with CGST, SGST and IGST worked out for you",
      "Stock that updates with every sale and purchase",
      "Reports your accountant can use directly",
    ],
    features: [
      {
        title: "GST invoices in a few taps",
        text: "CGST, SGST and IGST worked out for you, with HSN codes, your logo and a UPI QR code for payment.",
      },
      {
        title: "Payment reminders",
        text: "Send invoices and polite reminders on WhatsApp or email, and see who owes what.",
      },
      {
        title: "Inventory",
        text: "Stock levels update with every sale and purchase, with low-stock alerts and batch tracking.",
      },
      {
        title: "Purchases and expenses",
        text: "Record bills and expenses, track what you owe suppliers, and attach receipts.",
      },
      {
        title: "Accounts and reports",
        text: "Ledgers, profit and loss, balance sheet, and GST summaries for GSTR-1 and GSTR-3B.",
      },
      {
        title: "Access for your team and accountant",
        text: "Give staff and your accountant their own logins with the right permissions.",
      },
    ],
    forWhom: [
      {
        title: "Shops and distributors",
        text: "Quick billing at the counter and stock that stays accurate.",
      },
      {
        title: "Service businesses",
        text: "Professional GST invoices and simple tracking of payments due.",
      },
      {
        title: "Small manufacturers",
        text: "Purchases, stock and sales in one place.",
      },
      {
        title: "Accountants",
        text: "Clean records from clients, ready for filing.",
      },
    ],
    faqs: [
      earlyAccessFaq("Books"),
      {
        q: "Do invoices meet GST rules?",
        a: "Invoices include the details GST rules ask for, including GSTIN, HSN or SAC codes, place of supply and the tax breakup. We keep the product updated as the rules change.",
      },
      {
        q: "Can I move from Tally or spreadsheets?",
        a: "Yes. During setup we help you import customers, suppliers, items and opening balances.",
      },
      {
        q: "Can my accountant use it?",
        a: "Yes. Invite your accountant with their own login, and export reports in the formats they work with.",
      },
    ],
    previewLabel:
      "Preview of Books: a GST invoice for ₹23,600 with two line items, CGST and SGST at 9 percent each, a Paid status, and a side menu with Sales, Purchases, Inventory and Reports.",
  },
  {
    slug: "crm",
    name: "Aryavarta CRM",
    short: "CRM",
    status: "Early access",
    summary: "Leads, pipeline, follow-up reminders, WhatsApp and email in one place.",
    metaDescription:
      "Aryavarta CRM keeps every lead from your website, WhatsApp and calls in one list, with a pipeline, follow-up reminders and conversations. Early access.",
    description: [
      "Leads arrive from your website, WhatsApp, calls, Instagram and walk-ins, and too many go cold because nobody followed up. CRM puts every lead in one list, shows where each deal stands, and reminds your team when it's time to call.",
      "WhatsApp and email conversations sit right next to each lead, so anyone on your team can pick up where someone else left off.",
    ],
    highlights: [
      "Every lead from every channel in one list",
      "Follow-up reminders so no lead goes cold",
      "WhatsApp and email conversations beside each lead",
    ],
    features: [
      {
        title: "Lead capture",
        text: "Leads from your website forms, WhatsApp, calls and ads, added automatically.",
      },
      {
        title: "A visual pipeline",
        text: "Move deals through stages you define, from new enquiry to won.",
      },
      {
        title: "Follow-up reminders",
        text: "A daily list of who to call, with reminders on your phone.",
      },
      {
        title: "WhatsApp and email in one place",
        text: "Send and receive messages from the lead's page, with templates for common replies.",
      },
      {
        title: "Team assignment",
        text: "Assign leads by area, product or turn, and see each person's pipeline.",
      },
      {
        title: "Reports",
        text: "Where leads come from, how fast your team responds, and which sources turn into sales.",
      },
    ],
    forWhom: [
      {
        title: "Real estate",
        text: "Site visits, follow-ups and buyer preferences in one place.",
      },
      {
        title: "Education and coaching",
        text: "Admission enquiries, counselling calls and demo classes.",
      },
      {
        title: "Sales teams selling to businesses",
        text: "Quotes, follow-ups and long sales cycles.",
      },
      {
        title: "Service businesses",
        text: "Enquiries from every channel, answered quickly.",
      },
    ],
    faqs: [
      earlyAccessFaq("CRM"),
      {
        q: "Can it capture leads from our website and WhatsApp automatically?",
        a: "Yes. Website forms connect directly, and WhatsApp messages arrive through the WhatsApp Business Platform. We set up both during onboarding.",
      },
      {
        q: "Does it work on phones?",
        a: "Yes. Your team can see today's follow-ups, call leads and update deals from their phones.",
      },
      {
        q: "Can we import our existing leads?",
        a: "Yes, from spreadsheets or most other CRMs. We help with the import during onboarding.",
      },
    ],
    previewLabel:
      "Preview of CRM: a pipeline with columns for New, Contacted, Proposal and Won, lead cards showing the source and a follow-up reminder due today.",
  },
  {
    slug: "people",
    name: "Aryavarta People",
    short: "People",
    status: "Early access",
    summary: "Attendance, leave, payroll and employee self-service.",
    metaDescription:
      "Aryavarta People handles attendance, leave, payroll with PF and ESI, payslips and employee records for growing businesses in India. Early access.",
    description: [
      "People takes the monthly HR scramble off your desk. Staff mark attendance from their phones, apply for leave in a couple of taps and download their own payslips.",
      "You approve requests, run payroll with statutory deductions like PF, ESI and professional tax worked out, and keep every employee record in one place.",
    ],
    highlights: [
      "Attendance from a phone, with optional location check-in",
      "Leave requests and approvals in a few taps",
      "Payroll with PF, ESI and payslips for every employee",
    ],
    features: [
      {
        title: "Attendance",
        text: "Check in from a phone with optional location, or import from a biometric device, with shift and overtime rules.",
      },
      {
        title: "Leave",
        text: "Leave policies, balances, requests and approvals, with a shared team calendar.",
      },
      {
        title: "Payroll",
        text: "Salaries calculated from attendance and leave, with PF, ESI, professional tax and TDS.",
      },
      {
        title: "Payslips and letters",
        text: "Employees download payslips and letters themselves, whenever they need them.",
      },
      {
        title: "Employee records",
        text: "Personal details, documents, assets and history for every employee, in one place.",
      },
      {
        title: "Approvals on the go",
        text: "Managers approve leave, attendance corrections and expenses from their phones.",
      },
    ],
    forWhom: [
      {
        title: "Growing businesses",
        text: "When spreadsheets for attendance and salary stop keeping up.",
      },
      {
        title: "Retail chains and clinics",
        text: "Shifts across locations, with attendance from each site.",
      },
      {
        title: "Field teams",
        text: "Check-ins from wherever the work happens.",
      },
      {
        title: "HR and accounts teams",
        text: "Payroll in hours instead of days.",
      },
    ],
    faqs: [
      earlyAccessFaq("People"),
      {
        q: "Does it handle Indian statutory rules?",
        a: "Payroll is designed around Indian rules, including PF, ESI, professional tax and TDS, with the reports needed for filing. Some rules vary by state, so we confirm your setup during onboarding.",
      },
      {
        q: "Can employees use it on their phones?",
        a: "Yes. Attendance, leave, payslips and requests all work from a phone, and managers can approve on the go.",
      },
      {
        q: "Can it work with our biometric devices?",
        a: "Many common devices can export attendance data for People to import. We check your device model during onboarding.",
      },
    ],
    previewLabel:
      "Preview of People: a monthly attendance grid for one employee, a pending leave request with approve and decline buttons, and a payslip summary with net pay.",
  },
  {
    slug: "learn",
    name: "Aryavarta Learn",
    short: "Learn",
    status: "Early access",
    summary: "Courses, live classes, tests and fee collection for schools and coaching institutes.",
    metaDescription:
      "Aryavarta Learn runs courses, live classes, tests and UPI fee collection for schools, coaching institutes and teachers, under your own name. Early access.",
    description: [
      "Learn gives schools, coaching institutes and independent teachers one place to run teaching online: recorded courses, live classes, tests with instant results, and fee collection with UPI.",
      "Students and parents get a simple experience on their phones. Teachers and administrators see attendance, scores and fees due at a glance.",
    ],
    highlights: [
      "Live classes and recorded lessons in one place",
      "Tests with instant results and progress reports",
      "Fee collection with UPI and automatic reminders",
    ],
    features: [
      {
        title: "Courses",
        text: "Organise videos, notes and assignments by batch, subject and chapter.",
      },
      {
        title: "Live classes",
        text: "Schedule classes, send reminders, take attendance and share recordings afterwards.",
      },
      {
        title: "Tests",
        text: "Objective and written tests, with instant results, rankings and question-by-question analysis.",
      },
      {
        title: "Fee collection",
        text: "Fee plans, instalments, UPI and card payments, receipts and reminders.",
      },
      {
        title: "Updates for parents",
        text: "Attendance, scores and fee reminders sent to parents on WhatsApp or SMS.",
      },
      {
        title: "Your own brand",
        text: "Your institute's name, logo and colours, on your own web address.",
      },
    ],
    forWhom: [
      {
        title: "Coaching institutes",
        text: "Batches, tests and fees for competitive exams and school tuition.",
      },
      {
        title: "Schools",
        text: "Homework, online classes, results and fee collection.",
      },
      {
        title: "Independent teachers",
        text: "Sell courses and run live classes without stitching tools together.",
      },
      {
        title: "Training companies",
        text: "Courses and assessments for professional skills.",
      },
    ],
    faqs: [
      earlyAccessFaq("Learn"),
      {
        q: "Will it work on low-cost phones?",
        a: "It is designed for mid-range Android phones and slower connections, with video quality that adjusts to the connection.",
      },
      {
        q: "How can parents pay fees?",
        a: "By UPI, card, net banking or wallet, through a payment gateway account in your institute's name.",
      },
      {
        q: "Can we use our own name and logo?",
        a: "Yes. Learn can run under your institute's name, logo and web address.",
      },
    ],
    previewLabel:
      "Preview of Learn: a student's home screen with a live physics class starting at 6 PM, a test score of 42 out of 50, course progress, and a fee instalment due.",
  },
];

export function getProduct(slug: string | undefined): Product | undefined {
  return products.find((p) => p.slug === slug);
}
