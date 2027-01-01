export const site = {
  name: "SNP International School",
  shortName: "SNP",
  tagline: "International School",
  locationLine: "Cambodia · Since 2013",
  description: "SNP International School in Siem Reap, Cambodia. Grades 1 to 12, English and computer skills. Safe, caring, quality education since 2013. Book a tour.",
  url: "https://snpis.eu.cc",
  logo: "/images/brand/snp-logo-transparent.png",
  phone: "+855 (0) 88 22 99 472",
  phoneHref: "tel:+855882299472",
  phone2: "+855 (0) 93 466 578",
  phone2Href: "tel:+85593466578",
  email: "snpisdirector@gmail.com",
  infoEmail: "info@snpinternationalschool.tech",
  address: "Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia",
  category: "International school",
  plusCode: "9W38+7QW Prasat Bakong",
  hours: ["Mon - Fri 8:00 AM - 5:00 PM", "Sat 8:00 AM - 11:30 AM", "Sun Closed"],
  mapsUrl: "https://www.google.com/maps/place/9W38%2B7QW+SNP+International+School,+Prasat+Bakong/@13.3532449,103.9169466,15z/data=!4m6!3m5!1s0x31103d59b4fc49e1:0xaee5a73c1022d20d!8m2!3d13.3532449!4d103.9169466!16s%2Fg%2F11f3mb32wh",
  campus: "SNP Trapeang Tim Campus",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=9W38%2B7QW+SNP+International+School+Prasat+Bakong+Siem+Reap",
} as const;

export const quickLinks = [
  { label: "Application", ariaLabel: "Application Form", href: "/admissions-snp", icon: "form", side: "left" },
  { label: "Admissions", ariaLabel: "Admissions", href: "/admissions-snp", icon: "school", side: "left" },
  { label: "Inquire", ariaLabel: "Inquire Now", href: "/contact-snp", icon: "question", side: "right" },
  { label: "Tour", ariaLabel: "Book a Tour", href: "/book-tour-snp", icon: "calendar", side: "right" },
] as const;

export type NavChild = { label: string; href: string };
export type NavLink = { label: string; href: string; children?: readonly NavChild[] };

// Main titles only. Dropdown is short label list only, no description column.
// university navigation structure, using SNP collected information only.
// This typed shape is the future realtime API contract: an API can return
// the same NavLink[] and the header needs no redesign.
export const navLinks: readonly NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "About", href: "/about-snp",
    children: [
      { label: "Founder", href: "/about-snp#founder" },
      { label: "Mission", href: "/about-snp#mission" },
      { label: "Structure", href: "/about-snp#structure" },
      { label: "Teachers", href: "/about-snp#teachers" },
      { label: "Staff", href: "/staff-snp" },
    ],
  },
  {
    label: "Academics", href: "/academics-snp",
    children: [
      { label: "Primary", href: "/primary-school-siem-reap" },
      { label: "Secondary", href: "/secondary-school-siem-reap" },
      { label: "English", href: "/english-classes-siem-reap" },
      { label: "Computer", href: "/computer-classes-siem-reap" },
      { label: "Times", href: "/academics-snp#class-times" },
      { label: "Stages", href: "/key-stages-snp" },
      { label: "Calendar", href: "/school-calendar-snp" },
    ],
  },
  {
    label: "Admissions", href: "/admissions-snp",
    children: [
      { label: "Enroll", href: "/admissions-snp#enroll" },
      { label: "Documents", href: "/admissions-snp#requirements" },
      { label: "Fees", href: "/admissions-snp#fees" },
      { label: "Forms", href: "/admissions-snp#forms" },
      { label: "Placement", href: "/admissions-snp#facts" },
      { label: "Inquire", href: "/admissions-snp#application" },
      { label: "Tour", href: "/book-tour-snp" },
      { label: "Campus", href: "/campus-snp" },
    ],
  },
  {
    label: "Contact", href: "/contact-snp",
    children: [
      { label: "Contact", href: "/contact-snp" },
      { label: "Tour", href: "/book-tour-snp" },
      { label: "Directions", href: "/campus-snp" },
      { label: "Policy", href: "/policy-snp" },
      { label: "Privacy", href: "/privacy-snp" },
    ],
  },
];

export const routes = [
  "/", "/about-snp", "/staff-snp", "/academics-snp", "/admissions-snp",
  "/contact-snp", "/book-tour-snp", "/campus-snp", "/shop-snp", "/library-snp",
  "/policy-snp", "/privacy-snp", "/school-calendar-snp", "/key-stages-snp", "/facilities-snp",
"/primary-school-siem-reap", "/secondary-school-siem-reap",
  "/english-classes-siem-reap", "/computer-classes-siem-reap",
] as const;
