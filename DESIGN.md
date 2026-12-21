# Aryavarta: design system and page plan

This file records the design decisions for the Aryavarta Technologies website: the
tokens, the type scale, the layout grid, wireframes for the shared parts and the
home page, and a review of the first draft against the brief.

## 1. Concept

**Indigo and turmeric on a cool white.** Neel (indigo) and haldi (turmeric) are two
Indian dyes that coloured cloth around the world. The site uses them as a disciplined
two-colour system on a cool white, the way a dyer works with a small set of vats.
Heritage shows up in materials, craft and the name, not in motifs.

One bold moment carries the identity: the hero's ridge line, which reads as the
Himalaya and as a growth curve at the same time, with a turmeric sun rising behind
the highest peak. Everything else stays calm, precise and fast.

### What we take from the ten reference sites (principle only, never the look)

| Reference | Principle | Where it shows up here |
| --- | --- | --- |
| Apple | One idea per section, lots of space | Every home section has one heading and one job. Section padding is 96 to 144 px on desktop. |
| Stripe | Explain complex offerings with clear visuals and precise copy | Each product has a working UI preview built in HTML and CSS, not a screenshot. Service pages list concrete deliverables. |
| Linear | Polish in small interactions | 150 ms hover and focus states, a mega menu that opens without lag, tab switches and form steps animated with Motion. |
| Vercel | Speed is a feature | Every page is pre-rendered HTML. One variable font file covers headings and body. No images above the fold on most pages. |
| Microsoft | A calm mega menu | Services menu lists all eight services with one-line descriptions, plus a quiet "not sure?" column with the phone number. |
| Google | Plain language, accessibility first | Sentence case, active voice, buttons that say what happens. WCAG 2.2 AA: contrast, focus, landmarks, labelled fields. |
| NVIDIA | One confident brand colour used with discipline | Neel carries the brand. Haldi appears only in the sun, focus rings on dark, and a few status marks. |
| IBM | Rigorous grid and type scale | A 12-column grid, a 1200 px measure and Bringhurst's classical scale, nothing in between. |
| Accenture | Organise services around industries and outcomes | The industries page pairs each sector's common problems with what we build for it. |
| Zoho | An India-born suite presented clearly | Five products with one naming pattern ("Aryavarta Books"), one showcase, one page template. |

## 2. Tokens

### Colour

Only these colours, plus tints of Neel (Neel mixed with white). No default Tailwind
colours: the theme resets `--color-*` before defining these.

| Token | Hex | Role |
| --- | --- | --- |
| `neel` | `#1C2B6B` | Primary ink, links, hero and products section |
| `neel-deep` | `#0F1A4A` | Closing contact band and footer |
| `haldi` | `#F2B33D` | Accent: logo sun, hero sun, focus rings on dark, status marks |
| `akash` | `#F5F7FC` | Page background |
| `slate` | `#48507A` | Body text on light backgrounds |
| `rule` | `#D8DDEE` | Lines and borders (decorative) |
| `white` | `#FFFFFF` | Raised surfaces on Akash (form, menus, previews) |
| `neel-90` | `#33407A` | Hover surface and rules on Neel |
| `neel-80` | `#495589` | Stronger rules on Neel |
| `neel-60` | `#7780A6` | Form field borders on light (3.6:1, meets the 3:1 rule for UI parts) |
| `neel-40` | `#A4AAC4` | Ridge line, meta text on Neel |
| `neel-20` | `#D2D5E1` | Secondary text on Neel |
| `neel-10` | `#E8EAF0` | Hover rows and quiet fills on light |

Contrast, measured with the WCAG formula:

| Pair | Ratio | Use |
| --- | --- | --- |
| Neel on Akash | 12.2:1 | Headings, links, buttons |
| Slate on Akash | 7.3:1 | Body text |
| Akash on Neel | 12.2:1 | Hero and products text |
| Neel-20 on Neel | 8.9:1 | Secondary text on Neel |
| Neel-40 on Neel | 5.7:1 | Small meta text on Neel |
| Haldi on Neel | 7.0:1 | Focus rings and accents on dark |
| Haldi on Neel Deep | 8.9:1 | Focus rings in the contact band and footer |
| White on Neel Deep | 16.6:1 | Contact band and footer |
| Haldi on Akash | 1.7:1 | **Never text or a needed indicator on light.** Neel is used there instead. |

The palette has no red. Form errors are signalled by text, an icon, a 2 px Neel
border and `aria-invalid`, never by colour alone, so they stay clear without adding
a colour outside the system.

### Typography

One family across two scripts: **Anek** by Ek Type (Mumbai), self-hosted from
Fontsource variable packages with the width axis.

| Role | Face | Width | Weight | Tracking | Line height |
| --- | --- | --- | --- | --- | --- |
| Display and headings | Anek Latin | 120 (`font-stretch: 120%`) | 600 to 650 | -0.015em | 1.04 to 1.15 |
| Body and UI | Anek Latin | 100 | 400 (500 for UI labels) | 0 | 1.6 body, 1.4 UI |
| आर्यावर्त only | Anek Devanagari | 112 | 600 | 0 | 1.2 |

Body text is 18 px on desktop and 17 px on phones, with paragraphs capped at about
65 characters (`max-width: 36rem` at 18 px). Anek Latin was checked at body size on
real pages before Mukta was considered; see section 6.

Anek Devanagari is used only for the name, so it is cut down to the glyphs of
आर्यावर्त (a few kilobytes) instead of shipping the whole script on every page.

**Type scale (Bringhurst):** 12, 14, 16, 18, 21, 24, 36, 48, 60, 72. On small
screens the large sizes are fluid with `clamp()` and land on the next step down.

| Token | Desktop | Phone (320 px) | Use |
| --- | --- | --- | --- |
| `text-72` | 72 | 40 | Hero headline |
| `text-60` | 60 | 36 | Page headline on inner pages |
| `text-48` | 48 | 32 | Section headings |
| `text-36` | 36 | 26 | Services index names, contact band line |
| `text-24` | 24 | 21 | Sub-headings, product names |
| `text-21` | 21 | 19 | Lead paragraphs |
| `text-18` | 18 | 17 | Body |
| `text-16` | 16 | 16 | UI: nav, buttons, inputs |
| `text-14` | 14 | 14 | Labels, captions, meta |
| `text-12` | 12 | 12 | Fine print, badges |

The contact band's phone number is the one exception: it is sized to the viewport so
it fills the measure, from about 30 px at 320 px wide up to 120 px.

### Grid and spacing

- 12 columns, 24 px gutters (16 px below 768 px).
- Content measure 1200 px. Side padding 20 px on phones, 32 px on tablets, 40 px on
  desktop.
- Spacing on a 4 px base. Section padding `clamp(64px, 10vw, 144px)` top and bottom.
- Everything is left-aligned, including the hero.

### Shape, depth, motion

| Token | Value | Used for |
| --- | --- | --- |
| Radius `sm` | 4 px | Buttons, inputs, tabs |
| Radius `lg` | 12 px | Product UI preview windows, the mega menu panel |
| Radius `full` | 9999 px | The floating WhatsApp button, status dots |
| Shadow `lift` | `0 24px 48px -16px rgb(15 26 74 / 0.35)` | Mega menu panel and product previews only |
| Border `hairline` | 1 px `rule` | Section dividers, scrolled header |
| Ease `out` | `cubic-bezier(0.2, 0, 0, 1)` | Things arriving |
| Ease `in` | `cubic-bezier(0.4, 0, 1, 1)` | Things leaving |
| Duration | 150 ms hover, 200 ms menus, 250 ms accordion, 300 ms tabs and steps | |

Cards are not the default container. Sections use rules, columns and type size to
create hierarchy; radius and shadow appear only where something floats (a menu, an
app window).

## 3. The signature moment: hero ridge

```
 Neel                                                                     ( Haldi sun )
                                                                       ___/\___
                                                     /\    /\/\     __/        \
                                     /\/\    /\/\_  /  \__/    \/\_/            \__
                  _/\_    /\/\__/\__/    \/\/     \/
 ____/\____/\/\__/    \__/
```

- One continuous stroked path in `neel-40`. Its peaks rise from left to right like a
  growth curve, with the highest peak at about 78 % of the width.
- The mountain below the line is filled with Neel so the sun can rise **behind** the
  peak (the fill hides the lower part of the disc).
- Sequence, all on page load, once: line draws 0 to 1.2 s; headline settles
  (12 px upward, no fade, so it is painted at first paint and does not delay LCP)
  0.1 to 0.8 s; sun rises 0.55 to 1.45 s. Total under 1.5 s.
- `prefers-reduced-motion: reduce`: a CSS rule forces the final state before any
  JavaScript runs, so there is no jump.
- Phones get a simpler path with five peaks and a smaller sun.
- Pure SVG and Motion. No canvas, WebGL or video.

## 4. Wireframes

### Header, desktop, at the top of the home page (on Neel)

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ [mark] ΛRYΛVΛRTΛ   Services ⌄  Products  Industries  About  Careers                  │
│                                                  +91 88306 51820   [ Start a project ] │
└──────────────────────────────────────────────────────────────────────────────────────┘
  transparent, white logo and links            on scroll: Akash fill, 1 px rule, Neel ink
```

### Services mega menu

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ Custom software development        Websites and web apps          │ Not sure what     │
│ Software shaped around how …       Fast, accessible sites …       │ you need?         │
│                                                                   │                   │
│ Mobile apps                        AI and automation              │ Tell us the       │
│ Android, iOS and cross-platform …  Chatbots, LLM integrations …   │ problem. We will  │
│                                                                   │ suggest the       │
│ Cloud and DevOps                   UI/UX and product design       │ simplest fix.     │
│ Hosting, deployments …             Research, flows and …          │                   │
│                                                                   │ +91 88306 51820   │
│ E-commerce                         Data and analytics             │ All services      │
│ Stores with UPI and card …         Dashboards and reports …       │                   │
└──────────────────────────────────────────────────────────────────────────────────────┘
  white panel, 12 px radius, lift shadow; the only shadowed element in the header
```

### Header and menu, phone

```
┌──────────────────────────────┐      ┌──────────────────────────────┐
│ ΛRYΛVΛRTΛ       [☏]  [Menu]  │      │ ΛRYΛVΛRTΛ           [Close]  │
└──────────────────────────────┘      │                              │
                                      │ Services                  ⌄  │
                                      │ Products                  ⌄  │
                                      │ Industries                   │
                                      │ About                        │
                                      │ Careers                      │
                                      │ Contact                      │
                                      │ ──────────────────────────── │
                                      │ +91 88306 51820              │
                                      │ technologiesaryavarta@…      │
                                      │ Chat on WhatsApp             │
                                      │ [     Start a project      ] │
                                      └──────────────────────────────┘
```

### Hero, desktop and phone

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ header                                                                               │
│                                                                                      │
│ We build the software                                                                │
│ your business runs on.                    72 px, Anek width 120, Akash on Neel       │
│                                                                                      │
│ Websites, mobile apps, AI tools and custom software for startups and                 │
│ growing businesses, in India and around the world.          21 px, neel-20           │
│                                                                                      │
│ [ Start a project ]  [ ☏ Call +91 88306 51820 ]                                       │
│                                                                         ◯            │
│                                                         /\/\        __/\__           │
│                                    /\/\__/\/\    /\/\__/    \/\__/      \__          │
│ ____/\____/\/\___/\__/\/\/\___/\__/          \/\/                                    │
└──────────────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────┐
│ header                       │
│ We build the                 │
│ software your                │
│ business runs                │
│ on.                          │
│ Websites, mobile apps …      │
│ [     Start a project      ] │
│ [ ☏ Call +91 88306 51820   ] │
│                     ◯        │
│        /\    /\/\__/\        │
│ __/\__/  \__/        \__     │
└──────────────────────────────┘
```

### Home, below the hero

```
SERVICES (Akash) — a large-type index, not cards
──────────────────────────────────────────────────────────────────────────────────────
What we build                                          48 px
Eight services from one team. Use one, or combine them.
──────────────────────────────────────────────────────────────────────────────────────
Custom software development                      Software shaped around how your
                                                 business already works.
──────────────────────────────────────────────────────────────────────────────────────
Websites and web apps                            Fast, accessible sites that turn
                                                 visitors into enquiries.
──────────────────────────────────────────────────────────────────────────────────────
… eight rows: name 36 px in columns 1 to 7, line in columns 8 to 12, whole row is
the link, hover tints the row and moves the name 4 px
```

```
PRODUCTS (Neel) — the one tabbed showcase
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ Our own products                                                                     │
│ Software we build and run ourselves. All five are in early access.                   │
│                                                                                      │
│ [AI Assist] [Books] [CRM] [People] [Learn]       ← Radix tabs, arrow-key navigation  │
│ ──────────────────────────────────────────────────────────────────────────────────── │
│ Aryavarta Books   ● Early access   │  ┌──────────────────────────────────────────┐   │
│ GST billing, invoicing, inventory  │  │ ● ● ●                                     │   │
│ and accounting for small …         │  │ Invoice INV-0142        CGST 9 %  SGST 9 %│   │
│                                    │  │ ……………………………………………   ₹ 23,600.00           │   │
│ • GST-ready invoices in a minute   │  │            HTML/CSS preview, not an image │   │
│ • Stock that updates itself        │  └──────────────────────────────────────────┘   │
│ • Reports your CA can use          │                                                 │
│ [ Join early access ]  See Books   │                                                 │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

```
HOW WE WORK (Akash) — real steps, so numbers are allowed here
1 ──────────── 2 ──────────── 3 ──────────── 4 ──────────── 5
Discover       Design         Build          Launch         Support
What happens   What happens   What happens   What happens   What happens
You get: …     You get: …     You get: …     You get: …     You get: …
(stacked vertically on phones with the rule running down the left)
```

```
INDUSTRIES (white band) — a ruled grid of text, no cards, no icons
┌───────────────────────────┬───────────────────────────┬───────────────────────────┐
│ Healthcare                │ Education                 │ Retail and e-commerce     │
│ Appointments, records …   │ Fees, classes, results …  │ Stores, stock, payments … │
├───────────────────────────┼───────────────────────────┼───────────────────────────┤
│ Finance                   │ Manufacturing             │ Startups                  │
└───────────────────────────┴───────────────────────────┴───────────────────────────┘
```

```
COMMITMENTS (Akash) — plain text columns
What you can count on
You talk to the      A written quote       A demo every         You own the          Support after
engineers.           before work starts.   week.                code.                launch.
Two lines of         Two lines of          Two lines of         Two lines of         Two lines of
plain text.          plain text.           plain text.          plain text.          plain text.
```

```
TECHNOLOGIES (Akash) — a plain grid of names, grouped
Frontend     Mobile          Backend      Data          Cloud          AI
React        Flutter         Node.js      PostgreSQL    AWS            OpenAI API
TypeScript   React Native    Python       MySQL         Google Cloud   Claude API
…
```

```
FAQ (Akash)
Questions people ask         │ How much does a project cost?                     +
before they call             │ ─────────────────────────────────────────────────
                             │ How long does a typical project take?             +
(columns 1 to 4)             │ ───────────────────────── (columns 5 to 12)
```

### Contact band (Neel Deep) and footer

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ Tell us what you want to build.                                                      │
│                                                                                      │
│ +91 88306 51820                       ← tel link, sized to fill the measure          │
│ technologiesaryavarta@gmail.com       ← mailto link                                  │
│                                                                                      │
│ [ Start a project ]  [ Chat on WhatsApp ]                                            │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ [logo, white]              Services          Products       Company      Contact     │
│ Rooted in wisdom.          Custom software   AI Assist      About        +91 …       │
│ Engineered for tomorrow.   Websites …        Books          Industries   Email       │
│                            …                 …              Careers      WhatsApp    │
│ आर्यावर्त                                                                             │
│ ──────────────────────────────────────────────────────────────────────────────────── │
│ © 2026 Aryavarta Technologies             Privacy policy   Terms   (socials if set)   │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

At 320 px the phone number shrinks to fit one line (about 30 px) and the email drops
to 16 px, both without overflow. The buttons stack.

## 5. Review of the first draft against the brief

The first pass of this document was checked against the brief's "avoid" list and
against what makes a site look templated. These changes were made:

| First draft | Revised to | Why |
| --- | --- | --- |
| Services as a 4 by 2 grid of icon cards | A large-type index list with rules | Identical icon cards are the most common template pattern; the index uses type size for hierarchy and scans faster. |
| Haldi "Start a project" button in the hero | White button with Neel text; Haldi kept for the sun | Two Haldi objects in the hero competed. The sun is the one warm point; restraint makes it land. |
| Centred hero headline over the ridge | Left-aligned headline, ridge across the bottom, sun on the right | The brief asks for left alignment, and the sun now balances the text instead of sitting behind it. |
| A short label above each section heading ("Services", "Process") | Removed; headings carry the meaning on their own | Labels above headings are a template habit, and in caps they were on the avoid list. |
| Commitments numbered 01 to 05 | Unnumbered text columns | They are not steps; only "How we work" is numbered. |
| A soft shadow on every block | Shadow only on the mega menu and the product previews | Depth now means "this floats", which is the only case where it helps. |
| Hero headline fading in from transparent | Headline painted immediately and settling 12 px | A fade would delay the largest paint and hurt LCP on phones. |
| Dark header on every inner page | Neel top only on Home and product pages; other pages open on Akash | Neel stays special: hero, products, and the closing band. |
| Technology logos in a grid | Names only, grouped | Logos are other companies' trademarks and add weight; names read faster. |
| Floating WhatsApp button always visible | Hidden at the top of the page, on the contact page, and whenever the contact band or footer is on screen | It never sits on the hero buttons, the form or the footer links. |

## 6. Decisions to confirm during visual QA

- Anek Latin at 17 to 18 px body size: keep if it reads comfortably in screenshots,
  otherwise switch body text to Mukta.
- Headline width: 120 by default; drop to 112 on phones if lines break badly.
- Logo direction A is the default; B and C live on `/brand` for comparison.
