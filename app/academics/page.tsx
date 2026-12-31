import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CardGrid, CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";
import { academicPrograms, classTimes, englishLevels, k12Pathways } from "@/data/content";

export const metadata = pageMetadata({ title: "Kindergarten to Grade 12 Academics in Siem Reap", description: "SNP International School academics in Siem Reap: kindergarten, primary Grades 1-6, secondary Grades 7-12, English A1-C1 and computer skills.", path: "/academics", keywords: ["kindergarten Siem Reap", "primary school Siem Reap", "secondary school Cambodia", "English program Cambodia"], image: "/images/academics/academics-children.webp" });

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        kicker="Academics"
        title="Kindergarten to Grade 12 in Siem Reap"
        text="SNP International School in Siem Reap offers kindergarten, primary Grades 1-6, secondary Grades 7-12, English, Khmer and computer skills with caring teachers and a free placement check."
        image="/images/academics/academics-children.webp"
        alt="Children Program"
      />
      <Section id="kindergarten">
        <SectionHeading kicker="Kindergarten to Grade 12" title="One learning journey, step by step." text="Kindergarten, primary and secondary pathways for confident, future-ready students." />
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
            <tr><td>Kindergarten</td><td>Early years</td><td>Play, language, confidence</td><td><Link href="/kindergarten-siem-reap">Kindergarten in Siem Reap</Link></td></tr>
            <tr><td>Primary School</td><td>Grades 1-6</td><td>English, Khmer, strong basics</td><td><Link href="/primary-school-siem-reap">Primary school in Siem Reap</Link></td></tr>
            <tr><td>Secondary School</td><td>Grades 7-12</td><td>Knowledge, skills, future ready</td><td><Link href="/secondary-school-siem-reap">Secondary school in Siem Reap</Link></td></tr>
            <tr><td>English Program</td><td>Children and General A1-C1</td><td>Speaking, reading, writing</td><td><Link href="/english-classes-siem-reap">English classes in Siem Reap</Link></td></tr>
            <tr><td>Computer Skills</td><td>Age 10+</td><td>Typing, Office, coding, safety</td><td><Link href="/computer-classes-siem-reap">Computer classes in Siem Reap</Link></td></tr>
          </tbody>
        </table>
        <p className="lead">New to SNP? Read <Link href="/about">about our Siem Reap school</Link>, see <Link href="/student-life">student life on campus</Link>, check <Link href="/news">school news and events</Link>, or <Link href="/">return to the SNP homepage</Link>.</p>
        <h2>Common parent questions</h2>
        <h3>What grades does SNP offer in Siem Reap?</h3>
        <p>Kindergarten and Grades 1 to 12, plus Children English, General English A1-C1, Khmer and computer skills.</p>
        <h3>How do parents choose the right level?</h3>
        <p>Our office gives a free placement check, then recommends the right program and schedule for your child.</p>
        <h3>How much are school fees?</h3>
        <p>Ask Office. Our team confirms current fees, places and enrollment directly with parents.</p>
      </Section>
      <CtaBand />
    </>
  );
}
