import { pageMetadata } from "@/lib/seo";
import { DateField, MailForm, ProgramField, TextField } from "@/components/MailForm";
import { Facts, PageHero, Section, SectionHeading, Steps } from "@/components/Sections";
import { programOptions, tourSteps } from "@/data/content";
import { site } from "@/data/site";

export const metadata = pageMetadata({ title: "Book a School Tour in Siem Reap, Cambodia", description: "Book a tour at SNP International School in Siem Reap. See our Prasat Bakong campus, meet teachers, and ask about Grades 1 to 12.", path: "/book-tour-snp", keywords: ["book school tour Siem Reap", "visit international school Cambodia"], image: "/images/book-tour/book-tour-welcome.webp", imageAlt: "Families welcomed for a school tour at SNP International School Siem Reap" });

export default function BookTourPage() {
  return (
    <>
      <PageHero
        kicker="Visit"
        title="Book a Tour in Siem Reap"
        text="See our campus. Meet our teachers. Ask anything."
        image="/images/book-tour/book-tour-welcome.webp"
        alt="Families welcomed for a school tour at SNP International School Siem Reap"
      />
      <Section id="book-tour">
        <div className="split">
          <div>
            <small className="kicker">Visit</small>
            <h2>Plan Visit</h2>
            <p className="lead">Choose a day. Tell us your child age and program. We confirm your tour time.</p>
            <Facts items={["Grades 1 to 12", "Free level check"]} />
            <div className="contact-lines">
              <span>{site.name}, {site.address}</span>
              <span><a href={site.phoneHref}>{site.phone}</a></span>
              <span><a href={`mailto:${site.email}`}>{site.email}</a></span>
              <span><a href={site.directionsUrl} target="_blank" rel="noreferrer">Get Directions</a> · <a href={site.mapsUrl} target="_blank" rel="noreferrer">View Map</a></span>
            </div>
          </div>
          <MailForm formType="book-tour" title="Book Tour" text="Choose your preferred day. We confirm with you." subject="Book a Tour" submitLabel="Book a Tour" note="This opens your email app. We confirm your time.">
            <TextField label="Parent Name" name="Parent Name" required />
            <TextField label="Phone" name="Phone" type="tel" required />
            <TextField label="Child Age" name="Child Age" type="number" />
            <ProgramField options={programOptions} />
            <DateField label="Preferred Date" name="Preferred Date" />
          </MailForm>
        </div>
      </Section>
      <Section tone="ice">
        <SectionHeading kicker="Tour" title="Your Visit" />
        <Steps steps={tourSteps} />
      </Section>
    </>
  );
}
