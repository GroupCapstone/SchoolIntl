import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";

export const metadata = pageMetadata({ title: "Primary School in Siem Reap, Grades 1-6", description: "SNP primary school in Siem Reap Grades 1-6: English, Khmer, maths and strong basics with caring teachers. Book a tour, fees Ask Office.", path: "/primary-school-siem-reap", keywords: ["primary school Siem Reap", "SNP International School", "school Prasat Bakong"], image: "/images/academics/academics-children.webp", imageAlt: "Primary school students learning in class at SNP International School Siem Reap" });

const schema = {"@context": "https://schema.org", "@type": "Course", "name": "Primary School in Siem Reap, Grades 1-6", "description": "SNP primary school in Siem Reap Grades 1-6: English, Khmer, maths and strong basics with caring teachers. Book a tour, fees Ask Office.", "provider": {"@type": "School", "name": "SNP International School", "url": "https://snpis.eu.cc", "telephone": "+855882299472", "email": "snpisdirector@gmail.com", "address": {"@type": "PostalAddress", "streetAddress": "Phum Kouk Tnaot, Kandaek, Prasat Bakong", "addressLocality": "Siem Reap", "addressCountry": "KH"}}, "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "onsite", "location": {"@type": "Place", "name": "SNP International School", "address": "Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia"}}};
const faqSchema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What grades is SNP primary school?", "acceptedAnswer": {"@type": "Answer", "text": "Grades 1 to 6 in Siem Reap."}}, {"@type": "Question", "name": "How do parents choose the right grade?", "acceptedAnswer": {"@type": "Answer", "text": "Free placement check with our office, then honest grade recommendation."}}, {"@type": "Question", "name": "How much are primary school fees?", "acceptedAnswer": {"@type": "Answer", "text": "Ask Office for current fees and places."}}]};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageHero kicker="Primary School" title="Primary School in Siem Reap, Grades 1-6" text="SNP primary school in Siem Reap Grades 1-6: English, Khmer, maths and strong basics with caring teachers. Book a tour, fees Ask Office." image="/images/academics/academics-children.webp" alt="Primary school students learning in class at SNP International School Siem Reap" />
      <Section id="program-detail">
        <SectionHeading kicker="SNP International School" title="Primary School at SNP, Siem Reap" text="Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia. Phone +855 88 22 99 472. Hours Mon - Fri 8:00 AM - 5:00 PM, Sat 8:00 AM - 11:30 AM." />
        <table className="program-table">
          <thead><tr><th scope="col">Program</th><th scope="col">Ages / Grades</th><th scope="col">Focus</th><th scope="col">Fees</th><th scope="col">Next step</th></tr></thead>
          <tbody><tr><td>Primary School</td><td>Grades 1-6</td><td>English, Khmer, maths, strong basics</td><td>Ask Office</td><td><Link prefetch={false} href="/book-tour-snp">Book a school tour in Siem Reap</Link></td></tr></tbody>
        </table>
        <p className="lead">Compare all <Link prefetch={false} href="/academics-snp">Grades 1 to 12 academics in Siem Reap</Link>, read <Link prefetch={false} href="/admissions-snp">school admissions in Siem Reap</Link>, or <Link prefetch={false} href="/contact-snp">contact SNP International School</Link>.</p>
        <p className="lead">Other programs: <Link prefetch={false} href="/secondary-school-siem-reap">Secondary School in Siem Reap</Link> · <Link prefetch={false} href="/english-classes-siem-reap">English Classes in Siem Reap</Link> · <Link prefetch={false} href="/computer-classes-siem-reap">Computer Classes in Siem Reap</Link></p>
        <h2>Common parent questions</h2>
        <h3>What grades is SNP primary school?</h3>
        <p>Grades 1 to 6 in Siem Reap.</p>
        <h3>How do parents choose the right grade?</h3>
        <p>Free placement check with our office, then honest grade recommendation.</p>
        <h3>How much are primary school fees?</h3>
        <p>Ask Office for current fees and places.</p>
      </Section>
      <CtaBand />
    </>
  );
}
