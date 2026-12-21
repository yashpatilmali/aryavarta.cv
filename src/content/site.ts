/**
 * Company facts used across the whole site.
 *
 * Edit this file to change contact details, switch the logo, or fill in the
 * optional sections at the bottom. A section that depends on an optional field
 * stays hidden until that field has content.
 */

export type LogoVariant = "himalaya" | "jaali" | "block";

/**
 * The live address of the site, with no trailing slash. Used for canonical URLs,
 * Open Graph tags, the sitemap and structured data.
 * Placeholder until the domain is bought: `.example` is reserved and never resolves.
 */
export const SITE_URL = "https://aryavarta.example";

export interface SocialLinks {
  linkedin: string;
  x: string;
  instagram: string;
  facebook: string;
  youtube: string;
  github: string;
}

export interface Founder {
  name: string;
  role: string;
  /** Path to an image in /public, for example "/images/founder.jpg". */
  photo: string;
  /** Describe the photo for people using screen readers. */
  photoAlt: string;
  /** One paragraph per array item. */
  bio: string[];
}

export interface ClientLogo {
  name: string;
  /** Path to an SVG or PNG in /public, for example "/clients/acme.svg". */
  src: string;
  width: number;
  height: number;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface CaseStudy {
  title: string;
  client: string;
  summary: string;
  outcome: string;
  /** Service slugs from services.ts, for example ["mobile-apps"]. */
  services: string[];
  /** Optional link to a live site or a longer write-up. */
  href?: string;
}

export interface OpenRole {
  title: string;
  /** For example "Full-time" or "Internship". */
  type: string;
  /** For example "Remote, India" or "Pune". */
  location: string;
  summary: string;
}

export interface Site {
  brand: string;
  name: string;
  tagline: string;
  /** Switch the logo direction here, then run `npm run icons` to rebuild the icons. */
  logoVariant: LogoVariant;
  description: string;
  audience: string;
  location: string;
  nameMeaning: {
    devanagari: string;
    transliteration: string;
    parts: { word: string; meaning: string }[];
    meaning: string;
  };
  phone: { display: string; href: string; e164: string };
  email: { display: string; href: string };
  whatsapp: { href: string };

  // Optional. Leave empty to keep the related section hidden.
  founder: Founder;
  address: string;
  social: SocialLinks;
  clientLogos: ClientLogo[];
  testimonials: Testimonial[];
  caseStudies: CaseStudy[];
  openRoles: OpenRole[];
}

export const site: Site = {
  brand: "Aryavarta",
  name: "Aryavarta Technologies",
  tagline: "Rooted in wisdom. Engineered for tomorrow.",
  logoVariant: "himalaya",
  description:
    "Aryavarta Technologies builds websites, mobile apps, AI tools and custom software for startups and growing businesses in India and worldwide.",
  audience:
    "Founders, startups and small-to-mid-size businesses in India and abroad that need a dependable software partner.",
  location: "Based in India, working with clients worldwide.",
  nameMeaning: {
    devanagari: "आर्यावर्त",
    transliteration: "Āryāvarta",
    parts: [
      { word: "ārya", meaning: "noble" },
      { word: "āvarta", meaning: "land, abode" },
    ],
    meaning: "the land of the noble",
  },
  phone: {
    display: "+91 88306 51820",
    href: "tel:+918830651820",
    e164: "+918830651820",
  },
  email: {
    display: "technologiesaryavarta@gmail.com",
    href: "mailto:technologiesaryavarta@gmail.com",
  },
  whatsapp: {
    href: "https://wa.me/918830651820?text=Hi%20Aryavarta%2C%20I%27d%20like%20to%20talk%20about%20a%20project",
  },

  // ---------------------------------------------------------------------------
  // Optional fields. Fill these in when you have them; sections appear on their own.
  // ---------------------------------------------------------------------------

  /** Shown on the About page once name and bio are filled in. */
  founder: {
    name: "",
    role: "Founder",
    photo: "",
    photoAlt: "",
    bio: [],
  },

  /** Office address. Shown in the footer, on the Contact page and in search data once filled in. */
  address: "",

  /** Full profile URLs. Only links you fill in get an icon in the footer. */
  social: {
    linkedin: "",
    x: "",
    instagram: "",
    facebook: "",
    youtube: "",
    github: "",
  },

  /** Logos of clients who have agreed to be named. Shown on the home page. */
  clientLogos: [],

  /** Real quotes from real clients, with their permission. Shown on the home page. */
  testimonials: [],

  /** Finished projects you can talk about. Shown on the home page. */
  caseStudies: [],

  /** Open positions. With none, the Careers page asks people to send a CV. */
  openRoles: [],
};
