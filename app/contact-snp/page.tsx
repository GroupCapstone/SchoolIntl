import { pageMetadata } from "@/lib/seo";
import { MailForm, MessageField, TextField } from "@/components/MailForm";
import { CtaBand, PageHero, Section } from "@/components/Sections";
import { site } from "@/data/site";

export const metadata = pageMetadata({ title: "Contact Our School in Siem Reap, Cambodia", description: "Contact SNP International School in Prasat Bakong, Siem Reap, Cambodia. Phone, email, address, opening hours and admissions help.", path: "/contact-snp", keywords: ["school contact Siem Reap", "SNP school phone"], image: "/images/campus/campus-welcome.webp", imageAlt: "Welcome area at SNP International School campus in Siem Reap" });

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact Us" title="Contact SNP International School in Siem Reap" text="Admissions, programs and campus visits. We respond within 24 hours." />
      <Section>
        <div className="split">
          <div>
            <small className="kicker">Get in Touch</small>
            <h2>Talk with our team</h2>
            <p className="big-contact">
              <a href={site.phoneHref}>{site.phone}</a><br />
              <a href={site.phone2Href}>{site.phone2}</a><br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <div className="contact-lines">
              <span>{site.name} · {site.category}</span>
              <span>{site.address}</span>
              <span>{site.plusCode}</span>
              {site.hours.map((h) => <span key={h}>{h}</span>)}
              <span><a href={site.directionsUrl} target="_blank" rel="noreferrer">Get Directions</a> · <a href={site.mapsUrl} target="_blank" rel="noreferrer">Google Maps</a></span>
              <span><a href={site.url}>{site.url}</a></span>
            </div>
          </div>
          <MailForm formType="contact" title="Send a message" text="Simple and clear. Our office replies within 24 hours." subject="Website message" submitLabel="Send Message" note="This opens your email app to our school office.">
            <TextField label="Your Name" name="Your Name" required />
            <TextField label="Phone" name="Phone" type="tel" required />
            <MessageField />
          </MailForm>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
