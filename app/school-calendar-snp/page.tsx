import { pageMetadata } from "@/lib/seo";
import { PageHero, Section, SectionHeading } from "@/components/Sections";
import { academicCalendar } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "School Calendar in Siem Reap",
  description: "SNP International School calendar in Siem Reap: terms, assessment, cultural day, open day, graduation and re-enrollment.",
  path: "/school-calendar-snp",
  keywords: ["school calendar Siem Reap", "academic calendar Cambodia", "international school term dates"],
  image: "/images/news/news-academic-year.webp",
  imageAlt: "Students at the academic year opening at SNP International School Siem Reap",
});

export default function SchoolCalendarPage() {
  return (
    <>
      <PageHero
        kicker="Calendar"
        title="School Calendar in Siem Reap"
        text="Demo calendar. The office confirms official dates and holidays."
        image="/images/news/news-academic-year.webp"
        alt="Students at the academic year opening at SNP International School Siem Reap"
      />
      <Section id="school-calendar">
        <SectionHeading
          kicker="Demo"
          title="August to July"
          text="Learning, culture, sport, assessment and family events."
        />
        <div className="demo-banner">
          <strong>Demo calendar</strong>
          <span>Planning example only. The office confirms official dates.</span>
        </div>
        <div className="calendar-grid">
          {academicCalendar.map((item, index) => (
            <article className="calendar-card" key={item.month}>
              <div className="calendar-card-top">
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <span>{item.term}</span>
              </div>
              <h3>{item.month}</h3>
              <p>{item.focus}</p>
              <small>{item.events}</small>
            </article>
          ))}
        </div>
      </Section>
      <Section tone="ice">
        <SectionHeading
          kicker="Families"
          title="Reports and Re-enrollment"
          text="Progress updates during the year. Re-enrollment before the next year."
        />
        <div className="info-grid">
          <article className="info-card"><h3>Placement Checkpoint</h3><p>New and returning students check level before class placement.</p></article>
          <article className="info-card"><h3>Progress Reports</h3><p>Teachers share learning, behaviour, attendance and next goals with families.</p></article>
          <article className="info-card"><h3>Re-enrollment</h3><p>Returning families confirm year group, schedule, contacts, transport and fee plan.</p></article>
        </div>
      </Section>
    </>
  );
}
