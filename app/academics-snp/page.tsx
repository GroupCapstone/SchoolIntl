import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CardGrid, CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";
import { academicPrograms, classTimes, englishLevels, k12Pathways } from "@/data/content";

export const metadata = pageMetadata({ title: "Grades 1 to 12 Academics in Siem Reap", description: "SNP International School academics in Siem Reap: primary Grades 1-6, secondary Grades 7-12, English A1-C1 and computer skills.", path: "/academics-snp", keywords: ["primary school Siem Reap", "secondary school Cambodia", "English program Cambodia"], image: "/images/academics/academics-children.webp", imageAlt: "Primary students in class at SNP International School Siem Reap" });

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        kicker="Academics"
        title="Grades 1 to 12 in Siem Reap"
        text="SNP International School in Siem Reap offers primary Grades 1-6, secondary Grades 7-12, English, Khmer and computer skills with caring teachers and a free placement check."
        image="/images/academics/academics-children.webp"
        alt="Primary students in class at SNP International School Siem Reap"
      />
      <Section id="pathways">
        <SectionHeading kicker="Grades 1 to 12" title="One learning journey, step by step." text="Primary and secondary pathways for confident, future-ready students." />
        <CardGrid cards={k12Pathways} imageCards />
        <div id="primary" />
        <div id="secondary" />
      </Section>
      <Section id="english">
        <SectionHeading kicker="English and Computer" title="Choose by age and goal." text="Free placement check for every learner." />
        <CardGrid cards={academicPrograms} imageCards />
        <div id="computer" />
      </Section>
      <Section tone="ice" id="class-times">
        <SectionHeading kicker="Class Times" title="Morning, afternoon, evening and weekend options." />
        <CardGrid cards={classTimes} />
      </Section>
      <Section>
        <SectionHeading kicker="English Levels" title="One pathway, step by step." />
        <CardGrid cards={englishLevels} />
      </Section>
      <Section>
        <SectionHeading kicker="Programs in Siem Reap" title="Which program fits your child?" text="Compare programs, then talk with our office. Fees: Ask Office." />
        <table>
          <thead><tr><th scope="col">Program</th><th scope="col">Ages / Grades</th><th scope="col">Focus</th><th scope="col">Next step</th></tr></thead>
          <tbody>
            <tr><td>Primary School</td><td>Grades 1-6</td><td>English, Khmer, strong basics</td><td><Link prefetch={false} href="/primary-school-siem-reap">Primary school in Siem Reap</Link></td></tr>
            <tr><td>Secondary School</td><td>Grades 7-12</td><td>Knowledge, skills, future ready</td><td><Link prefetch={false} href="/secondary-school-siem-reap">Secondary school in Siem Reap</Link></td></tr>
            <tr><td>English Program</td><td>Children and General A1-C1</td><td>Speaking, reading, writing</td><td><Link prefetch={false} href="/english-classes-siem-reap">English classes in Siem Reap</Link></td></tr>
            <tr><td>Computer Skills</td><td>Age 10+</td><td>Typing, Office, coding, safety</td><td><Link prefetch={false} href="/computer-classes-siem-reap">Computer classes in Siem Reap</Link></td></tr>
          </tbody>
        </table>
        <p className="lead">New to SNP? Read <Link prefetch={false} href="/about-snp">about our Siem Reap school</Link>, check <Link prefetch={false} href="/admissions-snp">school admissions in Siem Reap</Link>, or <Link prefetch={false} href="/">return to the SNP homepage</Link>.</p>
        <h2>Common parent questions</h2>
        <h3>What grades does SNP offer in Siem Reap?</h3>
        <p>Grades 1 to 12, plus Children English, General English A1-C1, Khmer and computer skills.</p>
        <h3>How do parents choose the right level?</h3>
        <p>Our office gives a free placement check, then recommends the right program and schedule for your child.</p>
        <h3>How much are school fees?</h3>
        <p>Ask Office. Our team confirms current fees, places and enrollment directly with parents.</p>
      </Section>
      <CtaBand />
    </>
  );
}
