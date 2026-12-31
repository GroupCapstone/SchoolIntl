import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";
import { staffList, teacherList } from "@/data/people";

export const metadata = pageMetadata({ title: "Our Staff and Teachers in Siem Reap, Cambodia", description: "Meet the SNP International School staff and teachers in Prasat Bakong, Siem Reap: safe, clean, supported campus and caring guidance since 2013.", path: "/staff-snp", keywords: ["school staff Siem Reap", "school teachers Cambodia", "SNP staff"], image: "/images/structure/teachers.webp", imageAlt: "Teachers at SNP International School in Prasat Bakong, Siem Reap" });

export default function StaffPage() {
  return (
    <>
      <PageHero
        kicker="Our Staff · Since 2013"
        title="SNP Staff and Teachers Siem Reap"
        text="Safe, clean, supported campus. Strong learning, caring guidance for every student."
        image="/images/structure/teachers.webp"
        alt="Teachers at SNP International School in Prasat Bakong, Siem Reap"
      />
      <Section id="staff">
        <SectionHeading kicker="Our Staff" title="All staff. Safe, clean, supported campus." />
        <div className="people-grid">
          {staffList.map((person) => (
            <article key={person.role}>
              <Image src={person.image} alt={person.alt} width={560} height={700} sizes="(max-width: 900px) 33vw, 16vw" />
              <h3>{person.role.split(" · ")[0]}</h3>
              <p>{person.role.split(" · ")[1]}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section tone="ice" id="teachers">
        <SectionHeading kicker="Our Teachers" title="Strong learning, caring guidance." />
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
      <CtaBand />
    </>
  );
}
