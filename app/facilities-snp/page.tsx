import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHero, Section, SectionHeading } from "@/components/Sections";
import { facilities, partnerships } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "School Facilities in Siem Reap",
  description: "SNP International School facilities in Siem Reap: classrooms, library, computer learning, playground, sport and student safety.",
  path: "/facilities-snp",
  keywords: ["school facilities Siem Reap", "school partnership Cambodia", "student insurance school Cambodia"],
  image: "/images/campus/campus-main.webp",
  imageAlt: "School facilities and campus buildings at SNP International School Siem Reap",
});

export default function FacilitiesPartnershipsPage() {
  return (
    <>
      <PageHero
        kicker="Facilities"
        title="School Facilities in Siem Reap"
        text="Safe spaces to learn, play and grow."
        image="/images/campus/campus-main.webp"
        alt="School facilities and campus buildings at SNP International School Siem Reap"
      />
      <Section id="facilities">
        <SectionHeading kicker="Campus" title="Learning Spaces" />
        <div className="info-grid">
          {facilities.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="demo-banner">
          <strong>Insurance demo</strong>
          <span>Future option only. Confirm provider, cover, exclusions and price with the office before joining.</span>
        </div>
      </Section>
      <Section tone="ice" id="partnerships">
        <SectionHeading
          kicker="Together"
          title="Our Partners"
          text="School, family and community share care for learning and safety."
        />
        <div className="info-grid">
          {partnerships.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="policy-actions">
          <Link prefetch={false} href="/campus-snp">Campus</Link>
          <Link prefetch={false} href="/book-tour-snp">Book a Tour</Link>
        </div>
      </Section>
    </>
  );
}
