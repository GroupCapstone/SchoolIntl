import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";

export const metadata = pageMetadata({ title: "Computer Classes in Siem Reap, Age 10+", description: "Computer classes in Siem Reap at SNP International School for age 10+: typing, Office, coding and online safety. Fees Ask Office.", path: "/computer-classes-siem-reap", keywords: ["computer classes Siem Reap", "SNP International School", "school Prasat Bakong"], image: "/images/news/news-computer-lab.webp", imageAlt: "Students learning computer skills in the SNP International School computer lab in Siem Reap" });

const schema = {"@context": "https://schema.org", "@type": "Course", "name": "Computer Classes in Siem Reap, Age 10+", "description": "Computer classes in Siem Reap at SNP International School for age 10+: typing, Office, coding and online safety. Fees Ask Office.", "provider": {"@type": "School", "name": "SNP International School", "url": "https://snpis.eu.cc", "telephone": "+855882299472", "email": "snpisdirector@gmail.com", "address": {"@type": "PostalAddress", "streetAddress": "Phum Kouk Tnaot, Kandaek, Prasat Bakong", "addressLocality": "Siem Reap", "addressCountry": "KH"}}, "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "onsite", "location": {"@type": "Place", "name": "SNP International School", "address": "Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia"}}};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What age can students join computer classes?", "acceptedAnswer": {"@type": "Answer", "text": "Age 10 and above."}}, {"@type": "Question", "name": "What do students learn?", "acceptedAnswer": {"@type": "Answer", "text": "Typing, Office documents, coding basics and online safety."}}, {"@type": "Question", "name": "How much are computer class fees?", "acceptedAnswer": {"@type": "Answer", "text": "Ask Office for current fees and schedule."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHero kicker="Computer Classes" title="Computer Classes in Siem Reap, Age 10+" text="Computer classes in Siem Reap at SNP International School for age 10+: typing, Office, coding and online safety. Fees Ask Office." image="/images/news/news-computer-lab.webp" alt="Students learning computer skills in the SNP International School computer lab in Siem Reap" />
      <Section id="program-detail">
        <SectionHeading kicker="SNP International School" title="Computer Classes at SNP, Siem Reap" text="Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia. Phone +855 88 22 99 472. Hours Mon - Fri 8:00 AM - 5:00 PM, Sat 8:00 AM - 11:30 AM." />
        <table className="program-table">
          <thead><tr><th scope="col">Program</th><th scope="col">Ages / Grades</th><th scope="col">Focus</th><th scope="col">Fees</th><th scope="col">Next step</th></tr></thead>
          <tbody><tr><td>Computer Classes</td><td>Age 10+</td><td>Typing, Office, coding, online safety</td><td>Ask Office</td><td><Link prefetch={false} href="/book-tour-snp">Book a school tour in Siem Reap</Link></td></tr></tbody>
        </table>
        <p className="lead">Compare all <Link prefetch={false} href="/academics-snp">Grades 1 to 12 academics in Siem Reap</Link>, read <Link prefetch={false} href="/admissions-snp">school admissions in Siem Reap</Link>, or <Link prefetch={false} href="/contact-snp">contact SNP International School</Link>.</p>
        <p className="lead">Other programs: <Link prefetch={false} href="/primary-school-siem-reap">Primary School in Siem Reap</Link> · <Link prefetch={false} href="/secondary-school-siem-reap">Secondary School in Siem Reap</Link> · <Link prefetch={false} href="/english-classes-siem-reap">English Classes in Siem Reap</Link></p>
        <h2>Common parent questions</h2>
        <h3>What age can students join computer classes?</h3>
        <p>Age 10 and above.</p>
        <h3>What do students learn?</h3>
        <p>Typing, Office documents, coding basics and online safety.</p>
        <h3>How much are computer class fees?</h3>
        <p>Ask Office for current fees and schedule.</p>
      </Section>
      <CtaBand />
    </>
  );
}
