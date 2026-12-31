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
  { label: "Reenrol", ariaLabel: "Reenrolment Form", href: "/admissions-snp", icon: "check", side: "left", hideOnPhone: true },
  { label: "Admissions", ariaLabel: "Admissions", href: "/admissions-snp", icon: "school", side: "left" },
  { label: "Inquire", ariaLabel: "Inquire Now", href: "/contact-snp", icon: "question", side: "right" },
  { label: "Tour", ariaLabel: "Book a Tour", href: "/book-tour-snp", icon: "calendar", side: "right" },
  { label: "Campus", ariaLabel: "Campus View", href: "/campus-snp", icon: "pin", side: "right", hideOnPhone: true },
] as const;

export type NavChild = { label: string; href: string; text: string };
export type NavLink = { label: string; href: string; children?: readonly NavChild[] };

// Main titles only. Detail stays in hover / tap dropdowns, inspired by
// university navigation structure, using SNP collected information only.
// This typed shape is the future realtime API contract: an API can return
// the same NavLink[] and the header needs no redesign.
export const navLinks: readonly NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "About", href: "/about-snp",
    children: [
      { label: "Founder Message", href: "/about-snp#founder", text: "Founder and Managing Director" },
      { label: "Mission and Values", href: "/about-snp#mission", text: "Quality education, character first" },
      { label: "School Structure", href: "/about-snp#structure", text: "Simple, official management" },
      { label: "Our Teachers", href: "/about-snp#teachers", text: "Strong learning, caring guidance" },
      { label: "Our Staff", href: "/staff-snp", text: "Safe, clean, supported campus" },
    ],
  },
  {
    label: "Academics", href: "/academics-snp",
    children: [
      { label: "Primary · Grades 1-6", href: "/primary-school-siem-reap", text: "English, Khmer and strong basics" },
      { label: "Secondary · Grades 7-12", href: "/secondary-school-siem-reap", text: "Knowledge, skills and future ready" },
      { label: "English Program", href: "/english-classes-siem-reap", text: "Children and General English A1-C1" },
      { label: "Computer Skills", href: "/computer-classes-siem-reap", text: "Typing, Office, coding and safety" },
      { label: "Class Times", href: "/academics-snp#class-times", text: "Morning, afternoon, evening, weekend" },
      { label: "Key Stages", href: "/key-stages-snp", text: "Age, year group and curriculum pathway" },
      { label: "School Calendar", href: "/school-calendar-snp", text: "Demo full-year academic calendar" },
    ],
  },
  {
    label: "Admissions", href: "/admissions-snp",
    children: [
      { label: "How to Enroll", href: "/admissions-snp#enroll", text: "Six simple steps" },
      { label: "Requirements and Documents", href: "/admissions-snp#requirements", text: "Report, photo, passport, vaccination" },
      { label: "Demo Fees and Refund", href: "/admissions-snp#fees", text: "Key stage fee table, demo price" },
      { label: "Enrollment Forms", href: "/admissions-snp#forms", text: "Primary and high school forms" },
      { label: "Placement and Scholarships", href: "/admissions-snp#facts", text: "Free level check, honest guidance" },
      { label: "Inquire Now", href: "/admissions-snp#application", text: "Ask our school office" },
      { label: "Book a Tour", href: "/book-tour-snp", text: "See campus, meet teachers" },
      { label: "Campus View", href: "/campus-snp", text: "Photos and directions" },
    ],
  },
  {
    label: "Contact", href: "/contact-snp",
    children: [
      { label: "Contact Us", href: "/contact-snp", text: "Phone, email and address" },
      { label: "Book a Tour", href: "/book-tour-snp", text: "Visit SNP campus" },
      { label: "Get Directions", href: "/campus-snp", text: "Prasat Bakong, Siem Reap" },
      { label: "Policy", href: "/policy-snp", text: "School policy and website terms" },
      { label: "Privacy", href: "/privacy-snp", text: "Student, parent and website privacy" },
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
