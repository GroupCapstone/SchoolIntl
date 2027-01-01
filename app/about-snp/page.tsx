import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { PageHero, Section, SectionHeading } from "@/components/Sections";
import { teacherList } from "@/data/people";
const headOfSchool = "/images/structure/head-of-school.webp";
const principal = "/images/structure/principal.webp";
const schoolOffice = "/images/structure/school-office.webp";
const teachers = "/images/structure/teachers.webp";
const founderImage = "/images/about/about-founder-office-v2.webp";
const academicLead = "/images/structure/academic-lead.webp";
const studentSupport = "/images/structure/student-support.webp";

export const metadata = pageMetadata({ title: "About Our School in Siem Reap, Cambodia", description: "About SNP International School Siem Reap since 2013: founder message, mission and values, school structure, teachers and all staff.", path: "/about-snp", keywords: ["about international school Siem Reap", "school founder Cambodia"], image: "/images/about/about-classroom.webp", imageAlt: "Students learning in a classroom at SNP International School Siem Reap" });

const structure = [
  ["Head of School", "School direction, quality and safety.", headOfSchool],
  ["Principal", "Daily learning, teachers and students.", principal],
  ["Academic Lead", "Curriculum, English and learning quality.", academicLead],
  ["Teachers", "Strong lessons, care and guidance.", teachers],
  ["Student Support", "Guidance, wellbeing and family support.", studentSupport],
  ["School Office", "Admissions, parents and support.", schoolOffice],
] as const;

const mission = [
  { kicker: "Mission", title: "Quality Education", text: "Strong English, digital skills, discipline and confidence for every student." },
  { kicker: "Vision", title: "Ready for the Future", text: "Knowledge and skills for further study, careers and community leadership." },
  { kicker: "Values", title: "Character First", points: ["Discipline and accountability", "Integrity and kindness", "Curiosity and innovation"] },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About · Since 2013"
        title="About SNP International School Siem Reap"
        text="Founded in 2013 in Prasat Bakong, Siem Reap. Bilingual learning, practical skills, strong character."
        image="/images/about/about-classroom.webp"
        alt="Students learning in a classroom at SNP International School Siem Reap"
      />
      <Section>
        <SectionHeading kicker="Story" title="Since 2013" />
        <p className="lead" style={{ maxWidth: 860, margin: "0 auto", textAlign: "left" }}>
          SNP began with English and computer classes for local children. Today, students build bilingual fluency, computing skill and moral values.
        </p>
      </Section>
      <Section tone="ice" id="mission">
        <SectionHeading kicker="Mission" title="Quality, character, community" />
        <div className="mission-flow">
          {mission.map((card, index) => (
            <article key={card.kicker}>
              <span className="mission-step">{String(index + 1).padStart(2, "0")}</span>
              <small>{card.kicker}</small>
              <h3>{card.title}</h3>
              {"text" in card ? <p>{card.text}</p> : null}
              {"points" in card ? <ul>{card.points.map((point) => <li key={point}>{point}</li>)}</ul> : null}
            </article>
          ))}
        </div>
      </Section>
      <Section id="founder">
        <div className="split">
          <div className="split-image">
            <Image quality={75} src={founderImage} alt="Sovanna Ean, Founder and Managing Director of SNP International School Siem Reap" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div>
            <small className="kicker">Founder</small>
            <h2>Sovanna Ean</h2>
            <p className="lead">Founder and Managing Director. Former Buddhist monk of 15 years. Bachelor degree in tourism, master degree in management.</p>
            <Link prefetch={false} scroll className="button button-green" href="/book-tour-snp">Book a Visit</Link>
          </div>
        </div>
      </Section>
      <Section id="structure">
        <SectionHeading kicker="Structure" title="Clear leadership" />
        <div className="official-board" aria-label="Official school structure board">
          <article className="board-card board-head">
            <Image quality={75} src={structure[0][2]} alt={`${structure[0][0]} at SNP International School Siem Reap`} width={640} height={800} sizes="(max-width: 900px) 70vw, 320px" />
            <div><small>Leadership</small><h3>{structure[0][0]}</h3><p>{structure[0][1]}</p></div>
          </article>
          <div className="board-line" aria-hidden="true" />
          <article className="board-card board-principal">
            <Image quality={75} src={structure[1][2]} alt={`${structure[1][0]} at SNP International School Siem Reap`} width={640} height={800} sizes="(max-width: 900px) 70vw, 320px" />
            <div><small>School Leadership</small><h3>{structure[1][0]}</h3><p>{structure[1][1]}</p></div>
          </article>
          <div className="board-branch" aria-hidden="true"><span /><span /><span /><span /></div>
          <div className="board-grid">
            {structure.slice(2).map(([role, text, image]) => (
              <article className="board-card" key={role}>
                <Image quality={75} src={image} alt={`${role} at SNP International School Siem Reap`} width={640} height={800} sizes="(max-width: 900px) 45vw, 260px" />
                <div><h3>{role}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="ice" id="teachers">
        <SectionHeading kicker="Teachers" title="Caring guidance" />
        <div className="people-grid teacher-grid">
          {teacherList.map((person) => (
            <article key={person.role + person.image.slice(-24)}>
              <Image src={person.image} alt={person.alt} width={560} height={700} sizes="(max-width: 900px) 33vw, 16vw" />
              <h3>{person.role.split(" · ")[0]}</h3>
              <p>{person.role.split(" · ")[1]}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
