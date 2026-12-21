/**
 * Single source of truth for the offer page (Pixel spec §7/§11):
 * brand, contact email, prices, and mailto builders live here only.
 * Copy: Mask, ~/workspace/adam-mask/tasks/website-offer.md §7.
 * Design: Pixel, ~/workspace/adam-mask/tasks/website-offer-design.md.
 */

/**
 * PLACEHOLDER for Hipal: public brand name not yet confirmed
 * (Pixel §10 item 4). "Adam & Mask" fills every [BRAND] slot;
 * change it here and the whole page follows.
 */
export const BRAND = "Adam & Mask";

/** The one place the contact email lives. */
export const CONTACT_EMAIL = "doralui9495@gmail.com";

export const PRICE_INTRO = 49;
export const PRICE_STANDARD = 99;

/** Honest proof asset — our own site, live today. */
export const PROOF_URL = "https://waytopick-site.vercel.app";
export const PROOF_LABEL = "waytopick-site.vercel.app";

/**
 * Canonical origin for metadata/sitemap/robots. Live on Vercel since
 * 21 Dec 2026; NEXT_PUBLIC_SITE_URL (public, not a secret) overrides
 * it when a custom domain is connected.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://website-offer-site.vercel.app";

function mailto(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

/** Primary CTA everywhere (Pixel §7 template). */
export const MOCKUP_MAILTO = mailto(
  "Free mockup — one-page website",
  [
    "Hi, I'd like a free mockup.",
    "",
    "Who I am / what I do:",
    "My links (shop, socials, podcast):",
    "What the page should make happen (bookings / orders / calls / listeners):",
    "",
  ].join("\n"),
);

/** Bundle CTA — different subject so Mask can triage (Pixel §7). */
export const BUNDLE_MAILTO = mailto(
  "Podcast clips + website bundle",
  [
    "Hi, I'm interested in the podcast clips + website bundle.",
    "",
    "Show name:",
    "Episode link:",
    "What the page should make happen:",
    "",
  ].join("\n"),
);

export const PAGE_TITLE = `One-Page Website in 48 Hours — $49 Intro, Free Mockup First | ${BRAND}`;
export const PAGE_DESCRIPTION =
  "A clean one-page website for shops, creators, and podcasters — WhatsApp, call, and directions in one tap. Free mockup first, pay only if you love it, live in 48 hours. $49 intro via PayPal.";
