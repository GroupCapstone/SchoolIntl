import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";

export const metadata = pageMetadata({ title: "English Classes in Siem Reap, A1-C1", description: "English classes in Siem Reap at SNP International School: Children English and General English A1-C1, free placement check. Fees Ask Office.", path: "/english-classes-siem-reap", keywords: ["english classes Siem Reap", "SNP International School", "school Prasat Bakong"], image: "/images/campus/campus-welcome.webp", imageAlt: "Students welcomed to English classes at SNP International School Siem Reap" });

const schema = {"@context": "https://schema.org", "@type": "Course", "name": "English Classes in Siem Reap, A1-C1", "description": "English classes in Siem Reap at SNP International School: Children English and General English A1-C1, free placement check. Fees Ask Office.", "provider": {"@type": "School", "name": "SNP International School", "url": "https://snpis.eu.cc", "telephone": "+855882299472", "email": "snpisdirector@gmail.com", "address": {"@type": "PostalAddress", "streetAddress": "Phum Kouk Tnaot, Kandaek, Prasat Bakong", "addressLocality": "Siem Reap", "addressCountry": "KH"}}, "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "onsite", "location": {"@type": "Place", "name": "SNP International School", "address": "Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia"}}};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What English levels does SNP teach?", "acceptedAnswer": {"@type": "Answer", "text": "Children English and General English A1 to C1."}}, {"@type": "Question", "name": "Is there a placement check?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, free placement check before class recommendation."}}, {"@type": "Question", "name": "How much are English class fees?", "acceptedAnswer": {"@type": "Answer", "text": "Ask Office for current fees and schedule."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHero kicker="English Classes" title="English Classes in Siem Reap, A1-C1" text="English classes in Siem Reap at SNP International School: Children English and General English A1-C1, free placement check. Fees Ask Office." image="/images/campus/campus-welcome.webp" alt="Students welcomed to English classes at SNP International School Siem Reap" />
      <Section id="program-detail">
        <SectionHeading kicker="SNP International School" title="English Classes at SNP, Siem Reap" text="Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia. Phone +855 88 22 99 472. Hours Mon - Fri 8:00 AM - 5:00 PM, Sat 8:00 AM - 11:30 AM." />
        <table className="program-table">
          <thead><tr><th scope="col">Program</th><th scope="col">Ages / Grades</th><th scope="col">Focus</th><th scope="col">Fees</th><th scope="col">Next step</th></tr></thead>
          <tbody><tr><td>English Classes</td><td>Children and General A1-C1</td><td>Speaking, reading, writing, confidence</td><td>Ask Office</td><td><Link prefetch={false} href="/book-tour-snp">Book a school tour in Siem Reap</Link></td></tr></tbody>
        </table>
        <p className="lead">Compare all <Link prefetch={false} href="/academics-snp">Grades 1 to 12 academics in Siem Reap</Link>, read <Link prefetch={false} href="/admissions-snp">school admissions in Siem Reap</Link>, or <Link prefetch={false} href="/contact-snp">contact SNP International School</Link>.</p>
        <p className="lead">Other programs: <Link prefetch={false} href="/primary-school-siem-reap">Primary School in Siem Reap</Link> · <Link prefetch={false} href="/secondary-school-siem-reap">Secondary School in Siem Reap</Link> · <Link prefetch={false} href="/computer-classes-siem-reap">Computer Classes in Siem Reap</Link></p>
        <h2>Common parent questions</h2>
        <h3>What English levels does SNP teach?</h3>
        <p>Children English and General English A1 to C1.</p>
        <h3>Is there a placement check?</h3>
        <p>Yes, free placement check before class recommendation.</p>
        <h3>How much are English class fees?</h3>
        <p>Ask Office for current fees and schedule.</p>
      </Section>
      <CtaBand />
    </>
  );
}
