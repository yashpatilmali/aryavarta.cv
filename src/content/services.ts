/**
 * The eight services. Each one gets a row in the home page index, an entry in the
 * header's Services menu, and its own page at /services/<slug>.
 */

export interface Faq {
  q: string;
  a: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface Service {
  slug: string;
  name: string;
  /** One line for the Services menu and the home page index. */
  summary: string;
  /** The page's search description, about 150 characters. */
  metaDescription: string;
  /** "What it is": one paragraph per item. */
  intro: string[];
  /** "Who it's for". */
  forWhom: string[];
  /** "What you get". */
  deliverables: TitledText[];
  /** "How a project runs". */
  process: TitledText[];
  technologies: string[];
  faqs: Faq[];
}

export const services: Service[] = [
  {
    slug: "custom-software-development",
    name: "Custom software development",
    summary: "Software built around how your business already works.",
    metaDescription:
      "Custom software, internal tools, portals and integrations built around how your business works. Written quote first, weekly demos, and you own the code.",
    intro: [
      "Off-the-shelf tools fit most businesses most of the way. The rest is where your team loses hours to spreadsheets, copy-paste and workarounds. We build software for that gap: internal tools, customer portals, booking and order systems, integrations between the tools you already pay for, and complete platforms when nothing else fits.",
      "We start from your process, not from a feature list. You see working screens early and every week after that, so the software grows in the direction your team actually works.",
    ],
    forWhom: [
      "Businesses running key work on spreadsheets, WhatsApp groups and paper",
      "Teams whose off-the-shelf tools don't talk to each other",
      "Founders who need the first version of a software product",
      "Companies replacing an old system nobody wants to touch",
    ],
    deliverables: [
      {
        title: "A written scope",
        text: "What we will build, what we won't, the price and the dates, agreed before work starts.",
      },
      {
        title: "Clickable designs",
        text: "Screens you can try on your phone or laptop before we write production code.",
      },
      {
        title: "Working software every week",
        text: "A demo link you can open yourself, with a short note on what changed.",
      },
      {
        title: "Code and accounts in your name",
        text: "Your repository, your cloud account, your domain, from the first day.",
      },
      {
        title: "Documentation",
        text: "How to run, deploy and change the system, written for the next developer.",
      },
      {
        title: "Training for your team",
        text: "A walkthrough session and short how-to guides for the people using it.",
      },
    ],
    process: [
      {
        title: "Map the work",
        text: "We sit with the people who will use the software and map how work moves today, workarounds included.",
      },
      {
        title: "Agree the first version",
        text: "We pick the smallest version that removes the biggest pain, and quote it in writing.",
      },
      {
        title: "Build in weekly steps",
        text: "You get a demo every week and can change priorities between demos.",
      },
      {
        title: "Move over carefully",
        text: "We import your existing data, run old and new side by side if needed, and train your team.",
      },
      {
        title: "Keep improving",
        text: "After launch we fix issues quickly and plan the next round with you.",
      },
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "Django",
      "PostgreSQL",
      "Redis",
      "Docker",
      "AWS",
    ],
    faqs: [
      {
        q: "How do you price custom software?",
        a: "After a short discovery call we send a written quote for a fixed scope. If the scope is still unclear, we suggest a paid discovery phase of one to two weeks that ends with a detailed plan and a fixed price for the build.",
      },
      {
        q: "Can you work with our existing systems?",
        a: "Yes. Most custom projects connect to something: accounting software, a payment gateway, a CRM or an old database. We check what those systems allow during discovery, before we quote.",
      },
      {
        q: "What if our requirements change halfway?",
        a: "They usually do. Small changes fit into the weekly plan. Bigger ones get a short written change note with the cost and time impact, and nothing changes until you approve it.",
      },
      {
        q: "Who owns the software?",
        a: "You do. The code, the designs and the accounts are yours from day one, and you can take them to another team at any time.",
      },
    ],
  },
  {
    slug: "websites-and-web-apps",
    name: "Websites and web apps",
    summary: "Fast, accessible websites and web apps that turn visitors into enquiries.",
    metaDescription:
      "Fast, accessible websites and web apps that load quickly on any phone, show up in search and make it easy for customers to call, message or buy.",
    intro: [
      "Your website is often the first conversation a customer has with your business. We build sites that load quickly on an ordinary phone connection, read clearly, show up in search, and make it easy to call, message or buy.",
      "For web apps, from dashboards to booking systems and customer portals, we bring the same care to the parts people use every day: forms that don't lose what you typed, pages that stay quick as your data grows, and screens that work for everyone, including people using screen readers.",
    ],
    forWhom: [
      "Businesses whose current site is slow, dated or hard to update",
      "New companies that need a credible site quickly",
      "Teams that need a portal or dashboard for customers or staff",
      "Marketing teams that want to edit pages without a developer",
    ],
    deliverables: [
      {
        title: "A page plan",
        text: "A site map and a clear job for every page, with help on the words if you need it.",
      },
      {
        title: "Designs for phone and desktop",
        text: "Designed for small screens first, then scaled up.",
      },
      {
        title: "A fast, accessible build",
        text: "Checked against Core Web Vitals and WCAG 2.2 AA before launch.",
      },
      {
        title: "Search basics done properly",
        text: "Titles, descriptions, structured data, a sitemap and clean addresses.",
      },
      {
        title: "Editing you can do yourself",
        text: "A simple content editor where it makes sense, for pages you change often.",
      },
      {
        title: "Enquiry tracking",
        text: "Privacy-friendly analytics, so you can see which pages bring calls and messages.",
      },
    ],
    process: [
      {
        title: "Plan the pages",
        text: "We agree who the site is for, what each page should get people to do, and what content exists.",
      },
      {
        title: "Design the key screens",
        text: "Home, a typical inner page and the contact flow, on phone and desktop, for your feedback.",
      },
      {
        title: "Build and fill",
        text: "We build the full site, add your content and set up forms, analytics and search basics.",
      },
      {
        title: "Test and launch",
        text: "Speed, accessibility, links and forms are checked on real devices before the domain switches over.",
      },
    ],
    technologies: [
      "React",
      "Next.js",
      "React Router",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Vercel",
      "Netlify",
      "Cloudflare",
    ],
    faqs: [
      {
        q: "How long does a website take?",
        a: "A small business site of five to ten pages usually takes three to six weeks, depending mostly on how ready the content is. Web apps vary more, so we give you a dated plan with the quote.",
      },
      {
        q: "Will I be able to update the site myself?",
        a: "Yes, if you want to. We can add a simple content editor for pages you change often, such as news, jobs or products, and show your team how to use it.",
      },
      {
        q: "Do you write the content?",
        a: "We help. We can structure each page, write first drafts from a call with you, and edit what you send. You approve every word before it goes live.",
      },
      {
        q: "Can you redesign our site without losing search rankings?",
        a: "Yes. We keep or redirect every existing address, carry over titles and descriptions, and watch Google Search Console after launch.",
      },
    ],
  },
  {
    slug: "mobile-apps",
    name: "Mobile apps",
    summary: "Android, iOS and cross-platform apps people keep on their phones.",
    metaDescription:
      "Android, iOS and cross-platform mobile apps built with Flutter, React Native, Kotlin and Swift. Weekly test builds, store release handled, code in your name.",
    intro: [
      "A good app earns its place on the home screen by doing one job better than a website could: working offline, sending timely reminders, using the camera or location, or simply opening in one tap.",
      "We build native Android and iOS apps, and cross-platform apps from one codebase with Flutter or React Native. We recommend the simplest option that fits your users and budget, and we'll tell you when a fast web app would serve you better.",
    ],
    forWhom: [
      "Businesses whose customers book, order or pay again and again",
      "Field teams that need forms, photos and location on the go",
      "Startups launching a mobile-first product",
      "Companies with an app that crashes, lags or gets poor reviews",
    ],
    deliverables: [
      {
        title: "A platform recommendation",
        text: "Native, cross-platform or web, with the trade-offs in plain words.",
      },
      {
        title: "Designs for both platforms",
        text: "Following Android and iOS conventions, so the app feels at home on each.",
      },
      {
        title: "Test builds on your phone",
        text: "Installable builds every week through TestFlight and Google Play testing.",
      },
      {
        title: "Store listings and release",
        text: "Screenshots, descriptions, privacy details and the submission itself, handled.",
      },
      {
        title: "Crash and usage reports",
        text: "So problems are caught before reviews mention them.",
      },
      {
        title: "Admin panel and backend",
        text: "Where the app needs one, to manage users, content and orders.",
      },
    ],
    process: [
      {
        title: "Define the core journey",
        text: "We find the one or two things users must be able to do in the first version.",
      },
      {
        title: "Prototype",
        text: "A clickable prototype you can hold in your hand before any code is written.",
      },
      {
        title: "Build and test weekly",
        text: "Installable test builds every week, checked on real Android and iOS devices.",
      },
      {
        title: "Release",
        text: "We prepare the store listings and handle review feedback from Apple and Google.",
      },
      {
        title: "Measure and improve",
        text: "Crash reports, reviews and usage data guide the next update.",
      },
    ],
    technologies: [
      "Flutter",
      "React Native",
      "Expo",
      "Kotlin",
      "Swift",
      "Firebase",
      "Node.js",
      "PostgreSQL",
    ],
    faqs: [
      {
        q: "Should we build native or cross-platform?",
        a: "Most business apps work well cross-platform, which means one codebase and a lower cost. We recommend native when an app leans heavily on device features, complex animation or the newest platform features.",
      },
      {
        q: "Do you publish the app to the stores?",
        a: "Yes. We prepare the listings and submit under your own developer accounts, so the app belongs to you. We also handle the back-and-forth if a reviewer asks for changes.",
      },
      {
        q: "What does an app cost to run after launch?",
        a: "The usual costs are the Apple and Google developer account fees, hosting for the backend, and any paid services such as SMS. We list them in the quote so there are no surprises.",
      },
      {
        q: "Can you take over an app another team built?",
        a: "Yes. We start with a short code review, tell you honestly what state it is in, and then propose fixes or a plan to rebuild parts of it.",
      },
    ],
  },
  {
    slug: "ai-and-automation",
    name: "AI and automation",
    summary: "Chatbots, LLM integrations and workflow automation that take repetitive work off your team.",
    metaDescription:
      "AI chatbots that answer from your own content, LLM features in your software, and workflow automation that removes repetitive work. Tested on your real data.",
    intro: [
      "Most businesses have work that follows the same pattern every day: answering the same customer questions, copying data between systems, reading documents to pull out a few details, sending reminders. Large language models and simple automation can now handle much of this reliably, if they are set up with care.",
      "We build AI assistants that answer from your own documents, automations that connect your tools, and LLM features inside your existing software. Each one is tested against real examples from your business, with clear limits and a person in the loop where it matters.",
    ],
    forWhom: [
      "Support teams answering the same questions on WhatsApp, email and calls",
      "Operations teams copying data between forms, sheets and systems",
      "Businesses that process invoices, forms or documents by hand",
      "Product teams adding AI features to an existing app",
    ],
    deliverables: [
      {
        title: "An automation audit",
        text: "A short list of tasks worth automating, ranked by time saved and risk.",
      },
      {
        title: "Assistants that answer from your content",
        text: "Grounded in your documents and data, with sources shown.",
      },
      {
        title: "Workflow automations",
        text: "Connecting your forms, sheets, CRM, email and WhatsApp.",
      },
      {
        title: "Testing on real examples",
        text: "A test set built from your own data, so accuracy is measured, not guessed.",
      },
      {
        title: "Guardrails and handover",
        text: "Clear rules for what the AI won't do, and a smooth handover to a person.",
      },
      {
        title: "Cost and usage monitoring",
        text: "So model costs stay predictable as usage grows.",
      },
    ],
    process: [
      {
        title: "Find the right task",
        text: "We look for repetitive, high-volume work where a mistake is easy to spot and fix.",
      },
      {
        title: "Test with your data",
        text: "A small prototype runs on real examples so you can judge the quality yourself.",
      },
      {
        title: "Build it properly",
        text: "Connected to your systems, with guardrails, logging and a review step where needed.",
      },
      {
        title: "Roll out in stages",
        text: "First to your team, then to some customers, checking quality at each stage.",
      },
      {
        title: "Monitor and tune",
        text: "We review conversations and errors regularly and improve prompts, data and rules.",
      },
    ],
    technologies: [
      "OpenAI API",
      "Claude API",
      "Gemini API",
      "Open-source LLMs",
      "LangChain",
      "LlamaIndex",
      "Python",
      "n8n",
      "pgvector",
      "WhatsApp Business Platform",
    ],
    faqs: [
      {
        q: "Will an AI chatbot give our customers wrong answers?",
        a: "It can, which is why we ground it in your own content, test it on real questions before launch, limit what it is allowed to answer, and hand over to your team when it isn't sure.",
      },
      {
        q: "Is our data safe with AI services?",
        a: "We use the business versions of AI services, which by default don't train on what you send, and we send only what a task needs. For sensitive data we can run models inside your own cloud account.",
      },
      {
        q: "Do we need a lot of data to start?",
        a: "Usually not. Most assistants and automations work from documents, FAQs and processes you already have. The audit tells you if something important is missing.",
      },
      {
        q: "Can it work in Hindi and other Indian languages?",
        a: "Yes. Current models handle Hindi, Marathi, Tamil, Bengali and other Indian languages, including mixed Hindi and English. We test in the languages your customers actually write in.",
      },
      {
        q: "What does it cost to run?",
        a: "It depends on volume and the model used. We estimate the monthly cost from your expected usage before you commit, and set up alerts so the bill never surprises you.",
      },
    ],
  },
  {
    slug: "cloud-and-devops",
    name: "Cloud and DevOps",
    summary: "Reliable hosting, automated deployments and monitoring, with costs you can predict.",
    metaDescription:
      "Cloud hosting, automated deployments, monitoring, backups and cost reviews on AWS, Google Cloud and Azure. Simple, documented setups that stay up.",
    intro: [
      "Software is only useful when it stays up. We set up and look after the infrastructure behind your product: hosting, databases, backups, deployments, monitoring and security basics, so releases become routine and outages are rare and short.",
      "We prefer simple, well-understood setups to clever ones, and we size them to your real traffic. A review of an existing setup often turns up savings on the monthly bill.",
    ],
    forWhom: [
      "Startups moving from a single server to something more reliable",
      "Teams whose deployments are manual, slow or nerve-racking",
      "Businesses with a cloud bill that keeps growing",
      "Companies that need backups, monitoring and an on-call plan",
    ],
    deliverables: [
      {
        title: "An infrastructure review",
        text: "What you run today, what it costs, and where the risks are.",
      },
      {
        title: "Infrastructure as code",
        text: "Your setup written down in Terraform or similar, so it can be rebuilt from scratch.",
      },
      {
        title: "Automated deployments",
        text: "Push to release, with tests on the way and an easy rollback.",
      },
      {
        title: "Monitoring and alerts",
        text: "Uptime, errors and performance, with alerts that reach the right person.",
      },
      {
        title: "Backups you have tested",
        text: "Automatic backups and a restore drill, not just a setting someone switched on.",
      },
      {
        title: "A monthly cost report",
        text: "Spend by service, with recommendations.",
      },
    ],
    process: [
      {
        title: "Review",
        text: "We look at your current setup, costs, deployment process and past incidents.",
      },
      {
        title: "Plan",
        text: "A written plan with priorities, risks and estimated savings.",
      },
      {
        title: "Migrate or improve",
        text: "Changes in small steps, each with a rollback plan.",
      },
      {
        title: "Hand over or look after",
        text: "Documentation and training for your team, or ongoing care from us.",
      },
    ],
    technologies: [
      "AWS",
      "Google Cloud",
      "Azure",
      "DigitalOcean",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Cloudflare",
      "Grafana",
    ],
    faqs: [
      {
        q: "Which cloud provider should we use?",
        a: "Usually the one your team already knows, unless there is a strong reason to switch. For most small and mid-size products, AWS, Google Cloud, Azure and simpler hosts like DigitalOcean all work well. We compare cost and fit for your case.",
      },
      {
        q: "Can you reduce our cloud bill?",
        a: "Often, yes. Common savings come from right-sizing servers, removing unused resources, reserved pricing and caching. A review shows the likely savings before you commit to any work.",
      },
      {
        q: "Do you offer support outside office hours?",
        a: "Yes, as part of a support plan with agreed response times. It is set out in writing, so you know who responds and how fast.",
      },
      {
        q: "Can you work alongside our own developers?",
        a: "Yes. Your team can keep building features while we handle infrastructure, deployments and reliability, and we document everything so they can take it over later.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX and product design",
    summary: "Research, user flows and interfaces that make your product easy to use.",
    metaDescription:
      "UI/UX and product design: user research, flows, prototypes, final screens and a design system your developers can build from. Accessible by default.",
    intro: [
      "Good design is mostly invisible. People find what they need, finish what they started, and don't call support to ask how. We design products that work that way, from early research and user flows to detailed screens and a design system your developers can build from.",
      "We design for the real conditions your users face: small Android phones, patchy connections, people using the product in their second language, and people using screen readers or larger text.",
    ],
    forWhom: [
      "Founders who need a product designed before it is built",
      "Teams whose product works but is hard to use",
      "Companies with an inconsistent look across web and app",
      "Developers who need clear designs to build from",
    ],
    deliverables: [
      {
        title: "User research",
        text: "Short interviews and usability tests with people like your customers.",
      },
      {
        title: "User flows",
        text: "How people move through the product, step by step, before any screens.",
      },
      {
        title: "Wireframes and prototypes",
        text: "Clickable prototypes to test ideas while they are still cheap to change.",
      },
      {
        title: "Final screens",
        text: "Detailed designs for phone, tablet and desktop.",
      },
      {
        title: "A design system",
        text: "Colours, type, components and rules, documented in Figma and in code.",
      },
      {
        title: "Accessibility checks",
        text: "Contrast, focus order, labels and touch targets checked against WCAG 2.2 AA.",
      },
    ],
    process: [
      {
        title: "Understand",
        text: "Interviews with your team and a few users, plus a review of what exists today.",
      },
      {
        title: "Map the flows",
        text: "We agree the key journeys and the order of screens.",
      },
      {
        title: "Prototype and test",
        text: "Clickable prototypes tested with real users, then revised.",
      },
      {
        title: "Detail and hand off",
        text: "Final screens and a design system, with time set aside for developers' questions.",
      },
    ],
    technologies: ["Figma", "FigJam", "Maze", "Storybook", "Tailwind CSS", "Design tokens"],
    faqs: [
      {
        q: "Do you only design, or also build?",
        a: "Both. You can hire us for design alone and we hand over files your developers can build from, or we can design and build together, which is usually faster.",
      },
      {
        q: "How many rounds of revisions are included?",
        a: "We don't count rounds. We agree the screens in scope and keep refining them until they work, testing with users where it helps.",
      },
      {
        q: "Can you improve our product without starting over?",
        a: "Yes. A usability review lists the biggest problems and the quickest fixes, and we work through them in order of impact.",
      },
    ],
  },
  {
    slug: "e-commerce",
    name: "E-commerce",
    summary: "Online stores with UPI and card payments, inventory and shipping built in.",
    metaDescription:
      "Online stores with UPI, card and cash-on-delivery payments, GST invoices, inventory and courier tracking. Shopify, WooCommerce or fully custom.",
    intro: [
      "Selling online in India means UPI, cards, wallets and cash on delivery, GST invoices, pin-code checks and courier tracking, all working on a mid-range phone. We build stores that handle all of it, whether you sell ten products or ten thousand.",
      "We use platforms like Shopify when they fit, and build custom stores when your catalogue, pricing or checkout needs something they can't do. Either way, your orders, stock and accounts stay in step.",
    ],
    forWhom: [
      "Brands moving from Instagram or WhatsApp orders to a proper store",
      "Retailers adding online sales to their shops",
      "Businesses selling to other businesses with their own price lists",
      "Stores that have outgrown their current platform",
    ],
    deliverables: [
      {
        title: "A store designed for phones",
        text: "Product pages and checkout designed for small screens first.",
      },
      {
        title: "Payments",
        text: "UPI, cards, net banking and wallets through Razorpay, Cashfree, PayU or Stripe, plus cash on delivery.",
      },
      {
        title: "GST invoices",
        text: "The right tax on every order, with invoices sent automatically.",
      },
      {
        title: "Inventory and orders",
        text: "Stock that updates across your store, marketplaces and shop counter.",
      },
      {
        title: "Shipping",
        text: "Courier integration, pin-code checks and tracking updates by SMS, email or WhatsApp.",
      },
      {
        title: "Sales reports",
        text: "Sales, margins, returns and best sellers at a glance.",
      },
    ],
    process: [
      {
        title: "Choose the platform",
        text: "Shopify, WooCommerce or custom, based on your catalogue and plans.",
      },
      {
        title: "Design the store",
        text: "Home, category, product, cart and checkout, phone first.",
      },
      {
        title: "Build and connect",
        text: "Payments, shipping, invoices and inventory set up and tested end to end.",
      },
      {
        title: "Launch",
        text: "Test orders with real payments and refunds before the store goes live.",
      },
      {
        title: "Grow",
        text: "Speed, search and checkout improvements based on real sales data.",
      },
    ],
    technologies: [
      "Shopify",
      "WooCommerce",
      "Medusa",
      "Next.js",
      "Razorpay",
      "Cashfree",
      "PayU",
      "Stripe",
      "Shiprocket",
      "PostgreSQL",
    ],
    faqs: [
      {
        q: "Shopify or a custom store?",
        a: "Shopify is quicker and cheaper to start for most stores. Custom makes sense when you need unusual pricing, ordering for business customers, deep links to your own systems, or want to avoid per-order platform fees as you grow.",
      },
      {
        q: "Which payment gateways do you work with?",
        a: "Usually Razorpay, Cashfree, PayU or Stripe. We help you compare fees and settlement times, and the gateway account is opened in your business's name.",
      },
      {
        q: "Can you connect the store to Amazon or Flipkart?",
        a: "Yes, through each marketplace's seller APIs or a connector service, so stock and orders stay in sync across channels.",
      },
      {
        q: "Do you handle GST on invoices?",
        a: "Yes. We set up tax rates, HSN codes and invoice formats with your accountant, so every order produces a correct GST invoice.",
      },
    ],
  },
  {
    slug: "data-and-analytics",
    name: "Data and analytics",
    summary: "Dashboards and reports that show what is happening in your business.",
    metaDescription:
      "Dashboards and automatic reports that bring your sales, costs and operations data into one trusted view. Pipelines, data checks and training included.",
    intro: [
      "Most businesses already have the data they need. It's just spread across a billing system, a few spreadsheets, a CRM and an ad account, and pulling it together takes someone a day every month. We connect those sources, clean the data and build dashboards that update on their own.",
      "The goal is decisions, not charts: a small set of numbers your team trusts, looks at every week and acts on.",
    ],
    forWhom: [
      "Owners who want one view of sales, costs and cash",
      "Teams spending days on monthly reports in spreadsheets",
      "Businesses whose numbers don't match across systems",
      "Startups that need clear metrics for investors",
    ],
    deliverables: [
      {
        title: "Metric definitions",
        text: "A short, agreed list of what each number means and where it comes from.",
      },
      {
        title: "Data pipelines",
        text: "Scheduled imports from your tools into one database.",
      },
      {
        title: "Dashboards",
        text: "Clear views for owners, managers and teams, on desktop and phone.",
      },
      {
        title: "Scheduled reports",
        text: "Weekly and monthly summaries by email or WhatsApp.",
      },
      {
        title: "Data checks",
        text: "Alerts when a number looks wrong or a source stops updating.",
      },
      {
        title: "Training",
        text: "So your team can answer new questions without waiting for us.",
      },
    ],
    process: [
      {
        title: "Agree the questions",
        text: "Which decisions should the data support, and who makes them?",
      },
      {
        title: "Connect the sources",
        text: "We pull data from your tools into one place and clean it.",
      },
      {
        title: "Build the first dashboard",
        text: "One focused dashboard, reviewed with the people who will use it.",
      },
      {
        title: "Extend and automate",
        text: "More views, scheduled reports and alerts, added in order of value.",
      },
    ],
    technologies: [
      "PostgreSQL",
      "BigQuery",
      "dbt",
      "Airbyte",
      "Metabase",
      "Looker Studio",
      "Power BI",
      "Python",
      "Google Sheets",
    ],
    faqs: [
      {
        q: "Which tools can you pull data from?",
        a: "Most business tools with an API or an export: Tally, Zoho, accounting software, CRMs, Shopify, payment gateways, ad platforms, Google Sheets and your own databases.",
      },
      {
        q: "Do we need a data warehouse?",
        a: "Not always. Small setups can run straight from your database or a spreadsheet. We recommend a warehouse when data comes from many sources or reports start to slow down.",
      },
      {
        q: "Can we see dashboards on our phones?",
        a: "Yes. We design the key views to work on a phone, and can send daily or weekly summaries on WhatsApp or email.",
      },
    ],
  },
];

export function getService(slug: string | undefined): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** Ways to work with us, shown on every service page. */
export const engagementModels: (TitledText & { bestFor: string })[] = [
  {
    title: "Fixed-scope project",
    text: "You know what you need. We agree the scope, price and dates in writing before work starts, and deliver against them.",
    bestFor: "A website, an app's first version, a specific integration.",
  },
  {
    title: "Dedicated team",
    text: "An engineer or a small team works on your product full-time, month to month. You set the priorities each week.",
    bestFor: "Ongoing product development without hiring in-house yet.",
  },
  {
    title: "Ongoing support",
    text: "Bug fixes, updates, monitoring and small improvements for a fixed monthly fee, for software we built or someone else did.",
    bestFor: "Keeping live software healthy and up to date.",
  },
];
