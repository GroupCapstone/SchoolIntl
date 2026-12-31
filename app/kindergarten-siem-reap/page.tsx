import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";

export const metadata = pageMetadata({ title: "Kindergarten in Siem Reap", description: "SNP International School kindergarten in Siem Reap: play, English and Khmer language, confidence and safe care. Book a tour, fees Ask Office.", path: "/kindergarten-siem-reap", keywords: ["kindergarten Siem Reap", "SNP International School", "school Prasat Bakong"], image: "/images/academics/academics-children.webp", imageAlt: "Kindergarten at SNP International School Siem Reap" });

const schema = {"@context": "https://schema.org", "@type": "Course", "name": "Kindergarten in Siem Reap", "description": "SNP International School kindergarten in Siem Reap: play, English and Khmer language, confidence and safe care. Book a tour, fees Ask Office.", "provider": {"@type": "School", "name": "SNP International School", "url": "https://snpis.eu.cc", "telephone": "+855882299472", "email": "snpisdirector@gmail.com", "address": {"@type": "PostalAddress", "streetAddress": "Phum Kouk Tnaot, Kandaek, Prasat Bakong", "addressLocality": "Siem Reap", "addressCountry": "KH"}}, "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "onsite", "location": {"@type": "Place", "name": "SNP International School", "address": "Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia"}}};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What age can my child start kindergarten at SNP?", "acceptedAnswer": {"@type": "Answer", "text": "Ask Office. Our team checks your child age and readiness, then recommends the right class."}}, {"@type": "Question", "name": "Where is SNP kindergarten?", "acceptedAnswer": {"@type": "Answer", "text": "Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia."}}, {"@type": "Question", "name": "How much are kindergarten fees?", "acceptedAnswer": {"@type": "Answer", "text": "Ask Office for current fees and places."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHero kicker="Kindergarten" title="Kindergarten in Siem Reap" text="SNP International School kindergarten in Siem Reap: play, English and Khmer language, confidence and safe care. Book a tour, fees Ask Office." image="/images/academics/academics-children.webp" alt="Kindergarten at SNP International School Siem Reap" />
      <Section>
        <SectionHeading kicker="SNP International School" title="Kindergarten at SNP, Siem Reap" text="Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia. Phone +855 88 22 99 472. Hours Mon - Fri 8:00 AM - 5:00 PM, Sat 8:00 AM - 11:30 AM." />
        <table>
          <thead><tr><th scope="col">Program</th><th scope="col">Ages / Grades</th><th scope="col">Focus</th><th scope="col">Fees</th><th scope="col">Next step</th></tr></thead>
          <tbody><tr><td>Kindergarten</td><td>Early years</td><td>Play, language, confidence, safe care</td><td>Ask Office</td><td><Link href="/book-tour">Book a school tour in Siem Reap</Link></td></tr></tbody>
        </table>
        <p className="lead">Compare all <Link href="/academics">Kindergarten to Grade 12 academics in Siem Reap</Link>, read <Link href="/admissions">school admissions in Siem Reap</Link>, or <Link href="/contact">contact SNP International School</Link>.</p>
        <p className="lead">Other programs: <Link href="/primary-school-siem-reap">Primary School in Siem Reap</Link> · <Link href="/secondary-school-siem-reap">Secondary School in Siem Reap</Link> · <Link href="/english-classes-siem-reap">English Classes in Siem Reap</Link> · <Link href="/computer-classes-siem-reap">Computer Classes in Siem Reap</Link></p>
        <h2>Common parent questions</h2>
        <h3>What age can my child start kindergarten at SNP?</h3>
        <p>Ask Office. Our team checks your child age and readiness, then recommends the right class.</p>
        <h3>Where is SNP kindergarten?</h3>
        <p>Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia.</p>
        <h3>How much are kindergarten fees?</h3>
        <p>Ask Office for current fees and places.</p>
      </Section>
      <CtaBand />
    </>
  );
}
