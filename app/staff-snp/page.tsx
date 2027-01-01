import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { PageHero, Section, SectionHeading } from "@/components/Sections";
import { staffList, teacherList } from "@/data/people";

export const metadata = pageMetadata({ title: "Our Staff and Teachers in Siem Reap, Cambodia", description: "Meet the SNP International School staff and teachers in Prasat Bakong, Siem Reap: safe, clean, supported campus and caring guidance since 2013.", path: "/staff-snp", keywords: ["school staff Siem Reap", "school teachers Cambodia", "SNP staff"], image: "/images/structure/teachers.webp", imageAlt: "Teachers at SNP International School in Prasat Bakong, Siem Reap" });

export default function StaffPage() {
  return (
    <>
      <PageHero
        kicker="Staff · Since 2013"
        title="SNP Staff and Teachers Siem Reap"
        text="Strong learning. Caring guidance. Safe campus."
        image="/images/structure/teachers.webp"
        alt="Teachers at SNP International School in Prasat Bakong, Siem Reap"
      />
      <Section id="staff">
        <SectionHeading kicker="Staff" title="Our Staff" />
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
        <SectionHeading kicker="Teachers" title="Our Teachers" />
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
