import { routes, site } from "@/data/site";

const pageNames: Record<string, string> = {
  "/": "SNP International School Siem Reap",
  "/about-snp": "About SNP International School Siem Reap",
  "/staff-snp": "Our Staff and Teachers Siem Reap",
  "/academics-snp": "Academics Grades 1 to 12",
  "/admissions-snp": "Admissions and Enrollment",
  "/contact-snp": "Contact SNP International School Siem Reap",
  "/book-tour-snp": "Book a School Tour in Siem Reap",
  "/campus-snp": "Campus View in Prasat Bakong Siem Reap",
  "/shop-snp": "School Shop Uniform and Equipment",
  "/library-snp": "School Library",
  "/policy-snp": "Policy",
  "/privacy-snp": "Privacy Policy",
  "/school-calendar-snp": "School Academic Calendar",
  "/key-stages-snp": "Key Stages Curriculum",
  "/facilities-snp": "Facilities and Partnerships",
  "/primary-school-siem-reap": "Primary School in Siem Reap, Grades 1-6",
  "/secondary-school-siem-reap": "Secondary School in Siem Reap, Grades 7-12",
  "/english-classes-siem-reap": "English Classes in Siem Reap, A1-C1",
  "/computer-classes-siem-reap": "Computer Classes in Siem Reap, Age 10+",
};

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["School", "EducationalOrganization"],
      "@id": `${site.url}/#school`,
      name: site.name,
      alternateName: ["SNPIS", "SNP School Siem Reap"],
      slogan: "Embrace, Encourage, Empower",
      url: site.url,
      logo: `${site.url}/favicon.png`,
      image: `${site.url}/images/home/cover-walk-school.webp`,
      description: site.description,
      foundingDate: "2013",
      email: site.email,
      telephone: "+855882299472",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Phum Kouk Tnaot, Kandaek, Prasat Bakong",
        addressLocality: "Siem Reap",
        addressRegion: "Siem Reap",
        addressCountry: "KH",
      },
      areaServed: [
        { "@type": "City", name: "Siem Reap" },
        { "@type": "AdministrativeArea", name: "Prasat Bakong" },
        { "@type": "Country", name: "Cambodia" },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+855882299472",
          email: site.email,
          contactType: "admissions",
          areaServed: "KH",
          availableLanguage: ["en", "km"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+85593466578",
          contactType: "customer service",
          areaServed: "KH",
          availableLanguage: ["en", "km"],
        },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "08:00",
          closes: "11:30",
        },
      ],
      hasMap: site.mapsUrl,
      geo: { "@type": "GeoCoordinates", latitude: 13.3532449, longitude: 103.9169466 },
      additionalType: "https://schema.org/School",
      sameAs: ["https://m.facebook.com/snpissiemreap/"],
      knowsLanguage: ["en", "km"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SNP International School Programs",
        itemListElement: [
          "Primary School Grades 1-6",
          "Secondary School Grades 7-12",
          "Children English Program",
          "General English A1-C1",
          "Khmer Language",
          "Computer Skills",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "EducationalOccupationalProgram", name, provider: { "@id": `${site.url}/#school` } },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      alternateName: "SNPIS",
      url: site.url,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#school` },
      about: { "@id": `${site.url}/#school` },
    },
    {
      "@type": "ItemList",
      "@id": `${site.url}/#sitelinks`,
      name: "SNP International School Siem Reap main pages",
      itemListElement: [
        ["Admissions and Enrollment", "/admissions-snp"],
        ["Grades 1 to 12 Academics", "/academics-snp"],
        ["Book a School Tour", "/book-tour-snp"],
        ["About Our School", "/about-snp"],
        ["Campus View", "/campus-snp"],
        ["Contact", "/contact-snp"],
      ].map(([name, route], index) => ({
        "@type": "SiteNavigationElement",
        position: index + 1,
        name,
        url: `${site.url}${route}`,
      })),
    },
    ...routes.map((route) => ({
      "@type": "WebPage",
      "@id": `${site.url}${route === "/" ? "" : route}#webpage`,
      url: `${site.url}${route === "/" ? "" : route}`,
      name: pageNames[route],
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#school` },
      inLanguage: "en",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SNP International School Siem Reap", item: site.url },
          ...(route === "/"
            ? []
            : [{ "@type": "ListItem", position: 2, name: pageNames[route], item: `${site.url}${route}` }]),
        ],
      },
    })),
  ],
};

export function JsonLd() {
  return <script type="application/ld+json">{JSON.stringify(graph)}</script>;
}
