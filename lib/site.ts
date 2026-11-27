import type { ScreenshotShape } from "@/components/Screenshot";

/**
 * Single source of truth for the facts that appear across the site.
 *
 * Apple's Organization Verification team reads this site by hand and checks
 * it against the New York Certificate of Incorporation and the D-U-N-S
 * record. Two rules drive everything here:
 *
 *   1. `legalName` must match those records character for character, and it
 *      must appear verbatim in the header and in the footer copyright.
 *   2. No placeholder copy anywhere on the site. No "coming soon", no
 *      "under construction", no dead anchors, no empty pages.
 *
 * So values live here rather than scattered through the pages: one place to
 * correct, and no chance of a stale fact surviving on one page.
 */

export const SITE = {
  name: "Profection Labs",

  /** Verbatim legal entity. Do not abbreviate, do not drop the comma. */
  legalName: "Profection Labs, Inc.",
  copyright: "© 2026 Profection Labs, Inc. All rights reserved.",
  incorporatedIn: "New York",

  tagline: "Tools for astrologers.",
  domain: "https://profectionlabs.com",

  /**
   * Must be on the corporate domain. Apple rejects @gmail.com and
   * @icloud.com addresses, and rejects contact forms that hide the address,
   * so this is rendered as a visible clickable mailto: everywhere it appears.
   */
  supportEmail: "support@profectionlabs.com",

  // Verified live on 2026-11-27: resolves, and the page title reads
  // "Intended Path Astrology". A broken external link is an explicit
  // Organization Verification failure, so re-check this if the domain moves.
  intendedPath: {
    name: "Intended Path Astrology",
    url: "https://intendedpath.com/",
  },

  privacyEffective: "November 27, 2026",
} as const;

export type AppStatus = "live" | "beta";

export type AppEntry = {
  slug: string;
  name: string;
  status: AppStatus;
  platform: string;
  /** Which device frame the screenshot is shown in. */
  shape: ScreenshotShape;
  description: string;
  screenshot: string;
  alt: string;
};

export const APPS: AppEntry[] = [
  {
    slug: "astro-report-generator",
    name: "Astro Report Generator",
    status: "live",
    // Runs at Intended Path Astrology rather than on the App Store.
    platform: "Web",
    shape: "desktop",
    description:
      "Written astrological reports generated from a chart. In daily use in a working consulting practice.",
    screenshot: "/screenshots/astro-report-generator.png",
    alt: "The Astro Report Generator, showing a chart resolved and read before a report is written",
  },
  {
    slug: "astrocurious",
    name: "Astrocurious",
    // TODO(paul): confirm platform for both beta apps before publishing.
    status: "beta",
    platform: "iOS",
    shape: "phone",
    description:
      "In closed beta testing with a small group of readers. Launching 2027.",
    screenshot: "/screenshots/astrocurious.png",
    alt: "Astrocurious, showing a reading of how two charts relate",
  },
  {
    slug: "kaira",
    name: "Kaira",
    status: "beta",
    platform: "Desktop",
    shape: "desktop",
    description:
      "In closed beta testing with a small group of readers. Launching 2027.",
    screenshot: "/screenshots/kaira.png",
    alt: "Kaira, showing an electional search with a chart for the chosen moment",
  },
];

/** Every entry resolves to a real page with real content. No dead anchors. */
export const NAV = [
  { href: "/about/", label: "About" },
  { href: "/support/", label: "Support" },
  { href: "/privacy/", label: "Privacy" },
];
