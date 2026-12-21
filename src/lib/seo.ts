import type { MetaDescriptor } from "react-router";

import { SITE_URL, site } from "~/content/site";

export function absoluteUrl(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

interface SeoInput {
  /** Page title. The company name is appended unless the title already contains the brand. */
  title: string;
  description: string;
  /** Path of the page, for example "/services/mobile-apps". */
  path: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Builds the full set of meta tags for a page. React Router does not merge meta
 * between nested routes, so every route calls this with its own values.
 */
export function seo({ title, description, path, noindex, jsonLd }: SeoInput): MetaDescriptor[] {
  const url = absoluteUrl(path);
  const image = `${SITE_URL}/og-image.png`;
  const fullTitle = title.includes(site.brand) ? title : `${title} | ${site.name}`;

  const tags: MetaDescriptor[] = [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:locale", content: "en_IN" },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: `${site.name}. ${site.tagline}` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];

  if (noindex) tags.push({ name: "robots", content: "noindex, nofollow" });

  const blocks = jsonLd === undefined ? [] : Array.isArray(jsonLd) ? jsonLd : [jsonLd];
  for (const block of blocks) tags.push({ "script:ld+json": block });

  return tags;
}

export function organizationJsonLd(): Record<string, unknown> {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.brand,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon-512.png`,
    slogan: site.tagline,
    description: site.description,
    email: site.email.display,
    telephone: site.phone.e164,
    areaServed: "Worldwide",
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: site.phone.e164,
        email: site.email.display,
        areaServed: "Worldwide",
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: site.phone.e164,
        email: site.email.display,
      },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(site.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address,
            addressCountry: "IN",
          },
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
