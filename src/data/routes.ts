/**
 * Internal route paths — single source of truth.
 * Referenced via `keyof typeof routes` so a typo in a `to` field
 * fails at compile time instead of producing a dead link.
 *
 * `home` exists for `Link`-typed CTAs (e.g. the 404 page's "Take me
 * home" pill via `Pill`) that need a `keyof typeof routes` value —
 * `Header.tsx`'s wordmark still hardcodes `href="/"` directly.
 *
 * `work`/`caseStudies`/`aboutMe` are hash anchors into homepage
 * sections, not separate pages — this is a single-page site.
 *
 * `workAll` is reserved for a future full case-study listing page —
 * not built yet, added ahead of time so the Case Studies section's "View all"
 * CTA has a real (if 404-for-now) destination instead of `href="#"`.
 */
export const routes = {
  home: "/",
  work: "/#work",
  caseStudies: "/#case-studies",
  aboutMe: "/#about-me",
  workAll: "/work",
  privacy: "/privacy",
} as const;

/**
 * `/work/[slug]` detail page. Takes a `slug` param so it can't live in the
 * flat `routes` object above (that's keyed by `keyof typeof routes` with no
 * per-entry params).
 */
export function workDetailPath(slug: string) {
  return `/work/${slug}`;
}
