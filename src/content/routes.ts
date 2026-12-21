import { products } from "./products";
import { services } from "./services";

/** Public pages with a fixed address. */
export const staticPaths = [
  "/",
  "/services",
  "/products",
  "/industries",
  "/about",
  "/careers",
  "/contact",
  "/privacy",
  "/terms",
] as const;

/**
 * Every public page, used for pre-rendering and the sitemap.
 * The unlisted /brand page is added separately and kept out of the sitemap.
 */
export function allPaths(): string[] {
  return [
    ...staticPaths,
    ...services.map((s) => `/services/${s.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
  ];
}
