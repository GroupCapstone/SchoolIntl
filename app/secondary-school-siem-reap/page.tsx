import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";

export const metadata = pageMetadata({ title: "Secondary School in Siem Reap, Grades 7-12", description: "SNP secondary school in Siem Reap Grades 7-12: knowledge, English, computer skills and future-ready learning. Book a tour, fees Ask Office.", path: "/secondary-school-siem-reap", keywords: ["secondary school Siem Reap", "SNP International School", "school Prasat Bakong"], image: "/images/academics/academics-secondary.webp", imageAlt: "Secondary School at SNP International School Siem Reap" });

const schema = {"@context": "https://schema.org", "@type": "Course", "name": "Secondary School in Siem Reap, Grades 7-12", "description": "SNP secondary school in Siem Reap Grades 7-12: knowledge, English, computer skills and future-ready learning. Book a tour, fees Ask Office.", "provider": {"@type": "School", "name": "SNP International School", "url": "https://snpis.eu.cc", "telephone": "+855882299472", "email": "snpisdirector@gmail.com", "address": {"@type": "PostalAddress", "streetAddress": "Phum Kouk Tnaot, Kandaek, Prasat Bakong", "addressLocality": "Siem Reap", "addressCountry": "KH"}}, "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "onsite", "location": {"@type": "Place", "name": "SNP International School", "address": "Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia"}}};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What grades is SNP secondary school?", "acceptedAnswer": {"@type": "Answer", "text": "Grades 7 to 12 in Siem Reap."}}, {"@type": "Question", "name": "Does SNP teach computer skills?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Typing, Office, coding and online safety for age 10 and above."}}, {"@type": "Question", "name": "How much are secondary school fees?", "acceptedAnswer": {"@type": "Answer", "text": "Ask Office for current fees and places."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHero kicker="Secondary School" title="Secondary School in Siem Reap, Grades 7-12" text="SNP secondary school in Siem Reap Grades 7-12: knowledge, English, computer skills and future-ready learning. Book a tour, fees Ask Office." image="/images/academics/academics-secondary.webp" alt="Secondary School at SNP International School Siem Reap" />
      <Section>
        <SectionHeading kicker="SNP International School" title="Secondary School at SNP, Siem Reap" text="Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia. Phone +855 88 22 99 472. Hours Mon - Fri 8:00 AM - 5:00 PM, Sat 8:00 AM - 11:30 AM." />
        <table>
          <thead><tr><th scope="col">Program</th><th scope="col">Ages / Grades</th><th scope="col">Focus</th><th scope="col">Fees</th><th scope="col">Next step</th></tr></thead>
          <tbody><tr><td>Secondary School</td><td>Grades 7-12</td><td>Knowledge, English, computer, future ready</td><td>Ask Office</td><td><Link href="/book-tour">Book a school tour in Siem Reap</Link></td></tr></tbody>
        </table>
        <p className="lead">Compare all <Link href="/academics">Kindergarten to Grade 12 academics in Siem Reap</Link>, read <Link href="/admissions">school admissions in Siem Reap</Link>, or <Link href="/contact">contact SNP International School</Link>.</p>
        <p className="lead">Other programs: <Link href="/kindergarten-siem-reap">Kindergarten in Siem Reap</Link> · <Link href="/primary-school-siem-reap">Primary School in Siem Reap</Link> · <Link href="/english-classes-siem-reap">English Classes in Siem Reap</Link> · <Link href="/computer-classes-siem-reap">Computer Classes in Siem Reap</Link></p>
        <h2>Common parent questions</h2>
        <h3>What grades is SNP secondary school?</h3>
        <p>Grades 7 to 12 in Siem Reap.</p>
        <h3>Does SNP teach computer skills?</h3>
        <p>Yes. Typing, Office, coding and online safety for age 10 and above.</p>
        <h3>How much are secondary school fees?</h3>
        <p>Ask Office for current fees and places.</p>
      </Section>
      <CtaBand />
    </>
  );
}
