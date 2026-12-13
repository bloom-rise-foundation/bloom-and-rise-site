// ONE PLACE TO CUSTOMISE: copy, links, nav, footer, focus areas, steps, roles PDF, status.
const domain = "bloomandrisefoundation.com";
/** Role addresses shown on the site. Individual team addresses and the money-related ones (fundraising, donations) are
 *  deliberately not published: team members are minors, and no funds are being collected. */
export const emails = {
  info: `info@${domain}`,
  partnerships: `partnerships@${domain}`,
  volunteers: `volunteers@${domain}`,
  media: `media@${domain}`,
};
/** A mailto link, with an optional subject line. */
export const mailto = (to: string, subject?: string) => `mailto:${to}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
export const partnerHref = mailto(emails.partnerships, "Partnership enquiry");

export const site = {
  name: "Bloom & Rise",
  suffix: "Foundation",
  email: emails.info,
  tagline: "Cultivating healthier, safer and brighter futures, together.",
  mission:
    "Access to clear knowledge and trusted care MUST be a right. We collaborate directly with communities to turn education into lasting protection.",
  statusShort: "Student-led · Ghana · Fledgling",
  // Links with an empty href are hidden automatically.
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/bloomandrise_foundation/" },
    { label: "TikTok", href: "https://www.tiktok.com/@bloom.n.rise.foundation" },
    { label: "X", href: "" },
    { label: "LinkedIn", href: "" },
    { label: "Email", href: mailto(emails.info) },
    { label: "Linktree", href: "https://linktr.ee/bloomandrise.foundation" },
  ],
  nav: [
    { label: "Blueprint", href: "/about" },
    { label: "Programmes", href: "/programmes" },
    {
      label: "Cultivators",
      href: "/team",
      children: [
        { label: "Heads", href: "/team/heads" },
        { label: "Executive", href: "/team" },
      ],
    },
    { label: "Get involved", href: "/get-involved" },
    { label: "Contact", href: "/contact" },
  ],
  // Footer columns render as vertical lists.
  footer: [
    { title: "Foundation", links: [{ label: "Blueprint", href: "/about" }, { label: "Programmes", href: "/programmes" }, { label: "Cultivators", href: "/team" }] },
    { title: "Get involved", links: [{ label: "Rise with us", href: "/get-involved" }, { label: "Partner with us", href: partnerHref }, { label: "Drop us a line", href: "/contact" }] },
    { title: "Trust", links: [{ label: "Status & safeguards", href: "/transparency" }, { label: "Verify a credential", href: "/verify" }] },
  ],
  // The first event, shown with a daily countdown on /programmes. The countdown hides itself after the date.
  event: { place: "Teshie Children’s Home", date: "2026-12-23", dateLabel: "23rd December" },
  phrases: ["health awareness", "open conversations", "STEM education", "support for orphans and vulnerable children"],
  focus: [
    { title: "Girls’ and women’s health", tone: "pink", text: "Deliver clear, accurate health education and connect individuals with caring professionals." },
    { title: "Open conversations", tone: "blue", text: "Host judgment-free spaces to explore unspoken questions, with complete respect for personal boundaries." },
    { title: "STEM education", tone: "beet", text: "Spark curiosity through hands-on workshops, mentorship, and real tech opportunities for youth." },
    { title: "Orphans and vulnerable children", tone: "rum", text: "Collaborate with local shelters to ensure every child feels safe, valued, and ready to grow." },
  ],
  joinSteps: [
    { title: "Learn", script: "something new", text: "Take away one reliable fact about health, STEM or child safety." },
    { title: "Break one ", script: "silence", text: "Say, “Let’s talk about what we usually avoid.”" },
    { title: "Pass it ", script: "on", text: "Tell a friend, a sibling or a teacher." },
  ],
  values: [
    { title: "Listen first", text: "We ask before we plan." },
    { title: "Start small", text: "We tend one session well before trumpeting ten." },
    { title: "Stay honest", text: "We never claim what we do not have." },
    { title: "Protect people", text: "Consent, supervision and privacy come first, above all with children." },
  ],
  // The four cards under "Our purpose" on the About page (the homepage stack uses `values`).
  purpose: [
    { title: "Spark curiosity", text: "Hands-on STEM mentorship that turns interest into real-world skills." },
    { title: "Normalize the conversation", text: "Judgment-free spaces to ask hard questions about health and well-being." },
    { title: "Bridge the gap", text: "Connecting underserved youth directly with trusted resources and role models." },
    { title: "Nurture potential", text: "Consistent, protective support that helps vulnerable children thrive." },
  ],
  begin: [
    { title: "Align", script: "the founding group", text: "" },
    { title: "Hear", script: "what youth need", text: "" },
    { title: "Invite", script: "qualified guides", text: "" },
    { title: "Set", script: "clear boundaries", text: "" },
    { title: "Test", script: "early sessions", text: "" },
    { title: "Refine", script: "from feedback", text: "" },
  ],
  // Put the PDF in the project's public/ folder; href is its filename with a leading slash.
  rolesPdf: { label: "Download the role descriptions (PDF)", href: "/docs/available-roles.pdf" },
  status: [
    { k: "Registration", v: "Not yet registered; seeking guidance." },
    { k: "Programmes", v: "None launched; first pilots planned." },
    { k: "Funding", v: "No funds are being collected." },
    { k: "Partnerships", v: "None formalised." },
    { k: "Activities with children", v: "No activities until safeguards are in place." },
  ],
  limits: [
    "Provide residential care, or take responsibility for any child’s care or private case.",
    "Diagnose, prescribe, treat or counsel, or present volunteers as clinicians.",
    "Promise any specialist service unless it genuinely exists and is properly authorised.",
    "Collect or manage funds until the process and legal requirements are clear.",
    "Claim registration we do not have.",
  ],
  safeguards: [
    { title: "Safeguarding", text: "Conduct expectations, adult supervision, a named person for concerns, and a plan for responding or referring." },
    { title: "Health accuracy", text: "Reliable sources, reviewed by a qualified professional where needed. Volunteers give education, not clinical advice." },
    { title: "Privacy and consent", text: "We collect only what we need. Names, photos and stories are never published without proper consent." },
    { title: "Financial accountability", text: "A budget and receipts for everything, and no one person requests, approves and records the same payment." },
  ],
};