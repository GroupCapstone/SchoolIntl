import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHero, Section, SectionHeading } from "@/components/Sections";
import { keyStages } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "Key Stages Curriculum in Siem Reap",
  description: "SNP key stages curriculum in Siem Reap: age, year group and learning pathway from primary to secondary, full time and part time.",
  path: "/key-stages-snp",
  keywords: ["key stages curriculum Cambodia", "Year 12 Year 13 Siem Reap"],
  image: "/images/academics/academics-secondary.webp",
  imageAlt: "Secondary students learning through key stages at SNP International School Siem Reap",
});

export default function KeyStagesPage() {
  return (
    <>
      <PageHero
        kicker="Key Stages"
        title="Key Stages Curriculum in Siem Reap"
        text="Primary to secondary, age by age. Senior pathway is demo only."
        image="/images/academics/academics-secondary.webp"
        alt="Secondary students learning through key stages at SNP International School Siem Reap"
      />
      <Section id="key-stages">
        <SectionHeading
          kicker="Pathway"
          title="Right Stage, Right Level"
          text="Placement uses age, previous learning and checkpoint results."
        />
        <div className="info-table-wrap">
          <table className="info-table key-stage-table">
            <thead>
              <tr>
                <th>Key Stage</th>
                <th>Year Group</th>
                <th>Age Guide</th>
                <th>Study Mode</th>
                <th>Curriculum Focus</th>
              </tr>
            </thead>
            <tbody>
              {keyStages.map((stage) => (
                <tr key={stage.stage}>
                  <td data-label="Key Stage"><strong>{stage.stage}</strong></td>
                  <td data-label="Year Group">{stage.years}</td>
                  <td data-label="Age Guide">{stage.age}</td>
                  <td data-label="Study Mode">{stage.mode}</td>
                  <td data-label="Curriculum Focus">{stage.curriculum}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="demo-banner">
          <strong>License and approval note</strong>
          <span>
            Years 12-13 AS / A Level style study is a demo future pathway. It needs license, approved curriculum,
            qualified staffing and official confirmation. Current programs: Grades 1-12, English and computer.
          </span>
        </div>
      </Section>
      <Section tone="ice" id="key-stage-modes">
        <SectionHeading kicker="Study Modes" title="Full Time or Part Time" />
        <div className="info-grid">
          <article className="info-card"><h3>Full Time School</h3><p>Complete school day with core subjects, English, Khmer, computer, sport, art and character learning.</p></article>
          <article className="info-card"><h3>Part Time English</h3><p>Children English and General English A1-C1 in morning, afternoon, evening or weekend classes.</p></article>
          <article className="info-card"><h3>Computer Skills</h3><p>Typing, office, coding basics and internet safety for age 10 and above.</p></article>
        </div>
        <div className="policy-actions">
          <Link prefetch={false} href="/academics-snp">Programs</Link>
          <Link prefetch={false} href="/admissions-snp#fees">Demo Fees</Link>
        </div>
      </Section>
    </>
  );
}
