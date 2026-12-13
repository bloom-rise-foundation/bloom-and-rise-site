import { partnerHref } from "./site";

export type ClosingContent = {
  title: string;
  script: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  /** Keep the title and the script line each on one line (sized per page in alcove.css, class p-<page>). */
  oneLine?: boolean;
  /** Optional third button. Without it, a "Partner with us" button is added unless a button already points there. */
  tertiaryLabel?: string;
  tertiaryHref?: string;
};

// Used on every page unless that page overrides a field below.
export const closingDefaults: ClosingContent = {
  title: "Today could be the day you speak up.",
  script: "Grow with the community.",
  primaryLabel: "Join us",
  primaryHref: "/get-involved",
  secondaryLabel: "Say hello",
  secondaryHref: "/contact",
};

// Per-page overrides, keyed by path. Leave a field out (or as "") to keep the default.
// Wrap words of a title in *asterisks* to set them in the italic script colour inline.
export const closingByPage: Record<string, Partial<ClosingContent>> = {
  "/": {
    title: "Unite. Act. Thrive.",
    script: "Your support transforms lives.",
    oneLine: true,
  },
  "/about": {
    title: "Want to build change?",
    script: "Start here",
    primaryLabel: "Volunteer",
    primaryHref: "/get-involved",
    secondaryLabel: "Contact us",
    secondaryHref: "/contact",
    tertiaryLabel: "Support us",
    tertiaryHref: partnerHref,
  },
  "/contact": {
    title: "Bring your curiosity.",
    script: "Grow with the community.",
    primaryLabel: "Join us",
    primaryHref: "/get-involved",
    secondaryLabel: "Say hello",
    secondaryHref: "/contact",
  },
  "/get-involved": {
    title: "Let us bloom together.",
    script: "Be the spark that starts something.",
    primaryLabel: "Join us",
    primaryHref: "/get-involved",
    secondaryLabel: "Say hello",
    secondaryHref: "/contact",
  },
  "/programmes": {
    oneLine: true,
    title: "Want to partner with us?",
    script: "Let’s make a difference together.",
    primaryLabel: "Partner with us",
    primaryHref: partnerHref,
    secondaryLabel: "Say hello",
    secondaryHref: "/contact",
  },
  "/sitemap": {
    title: "Today could be the day you speak up.",
    script: "Grow with the community.",
    primaryLabel: "Join us",
    primaryHref: "/get-involved",
    secondaryLabel: "Say hello",
    secondaryHref: "/contact",
  },
  "/team": {
    title: "With our executive team, every *‘later’* topic is",
    script: "brought to light.",
    primaryLabel: "Join us",
    primaryHref: "/get-involved",
    secondaryLabel: "Say hello",
    secondaryHref: "/contact",
  },
  "/team/heads": {
    title: "Your voice has the power to inspire.",
    script: "Share your story, grow with us.",
  },
  "/transparency": {
    title: "Anything unclear?",
    script: "Bring it to our attention.",
    primaryLabel: "Join us",
    primaryHref: "/get-involved",
    secondaryLabel: "Tell us",
    secondaryHref: "/contact",
  },
  "/verify": {
    title: "Today could be the day you speak up.",
    script: "Grow with the community.",
    primaryLabel: "Join us",
    primaryHref: "/get-involved",
    secondaryLabel: "Say hello",
    secondaryHref: "/contact",
  },
};