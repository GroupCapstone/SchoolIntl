import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { MailForm, MessageField, ProgramField, SelectField, TextField } from "@/components/MailForm";
import { CardGrid, PageHero, Section, SectionHeading, Steps } from "@/components/Sections";
import { admissionsFacts, applicationChecklist, enrollSteps, intakeHighlights, programOptions, scheduleOptions } from "@/data/content";
import {
  admissionsPolicies,
  demoFees,
  enrollmentDocuments,
  enrollmentForms,
  facilities,
  partnerships,
  refundPolicy,
} from "@/data/schoolInfo";
import { site } from "@/data/site";

export const metadata = pageMetadata({ title: "School Admissions in Siem Reap", description: "Admissions at SNP International School Siem Reap: enrollment steps, documents, placement, fees by key stage and forms. Book a tour.", path: "/admissions-snp", keywords: ["international school Cambodia admissions", "school enrollment requirements Siem Reap", "school fees Siem Reap"], image: "/images/campus/campus-welcome.webp", imageAlt: "Families welcomed for admissions at SNP International School Siem Reap" });

export default function AdmissionsPage() {
  return (
    <>
      <PageHero kicker="Admissions Open" title="School Admissions in Siem Reap" text="Enrollment steps, documents, placement and fees. Clear help for every family." />
      <section className="intake-band" aria-label="SNP International School Cambodia admissions intake">
        <div className="intake-inner">
          <div>
            <small>International School · Cambodia</small>
            <h2>Admissions Open</h2>
            <p>Quality education in Siem Reap since <strong>2013</strong>. Grades 1 to 12, English and computer skills.</p>
          </div>
          <div className="intake-chips">
            {intakeHighlights.map((item) => <span key={item}>{item}</span>)}
          </div>
          <Link prefetch={false} className="intake-action" href="#application">Start Application</Link>
        </div>
      </section>

      <Section id="enroll">
        <SectionHeading kicker="Enroll" title="How to Enroll" text="Visit, placement check, then agree program, schedule, documents and fees before your child starts." />
        <Steps steps={enrollSteps} />
      </Section>

      <Section tone="ice" id="requirements">
        <SectionHeading
          kicker="Documents"
          title="Documents to Bring"
          text="Bring clear copies. The office checks originals when needed."
        />
        <div className="info-grid">
          {enrollmentDocuments.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="policy-actions">
          <Link prefetch={false} href="/privacy-snp">Read Privacy</Link>
          <Link prefetch={false} href="/key-stages-snp">View Key Stages</Link>
        </div>
      </Section>

      <Section id="policies">
        <SectionHeading
          kicker="Policy"
          title="Admissions Policy"
          text="Enrollment, attendance, pickup, health, returning students and refund."
        />
        <div className="info-grid">
          {admissionsPolicies.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="ice" id="fees">
        <SectionHeading
          kicker="Fees"
          title="Fees by Key Stage"
          text="Demo prices only, not a real offer. Ask the office for current approved fees."
        />
        <div className="demo-banner">
          <strong>Demo price</strong>
          <span>Example USD prices per academic year.</span>
        </div>
        <div className="info-table-wrap">
          <table className="info-table fee-table">
            <thead>
              <tr>
                <th>Key Stage</th>
                <th>Year Group</th>
                <th>Registration Fee</th>
                <th>Annual Enrollment Fee</th>
                <th>Half Day Tuition</th>
                <th>Full Day Tuition</th>
                <th>Consumables</th>
              </tr>
            </thead>
            <tbody>
              {demoFees.map((fee) => (
                <tr key={`${fee.stage}-${fee.years}`}>
                  <td data-label="Key Stage"><strong>{fee.stage}</strong></td>
                  <td data-label="Year Group">{fee.years}</td>
                  <td data-label="Registration Fee">{fee.registration}</td>
                  <td data-label="Annual Enrollment Fee">{fee.enrollment}</td>
                  <td data-label="Half Day Tuition">{fee.halfDay}</td>
                  <td data-label="Full Day Tuition"><strong>{fee.fullDay}</strong></td>
                  <td data-label="Consumables">{fee.consumables}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          Note: One-year enrollment includes uniform and textbooks. Scholarship, sibling, payment plan and
          returning-student terms are confirmed by the office.
        </p>
        <div className="info-grid refund-grid">
          {refundPolicy.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="forms">
        <SectionHeading
          kicker="Forms"
          title="Enrollment Forms"
          text="One form for each age group. PDF download coming soon."
        />
        <div className="info-grid">
          {enrollmentForms.map((form) => (
            <article className="info-card form-card" key={form.title}>
              <small>{form.years}</small>
              <h3>{form.title}</h3>
              <p>{form.text}</p>
              <ul>
                {form.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <span className="future-pdf">PDF form coming soon</span>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="ice" id="application">
        <div className="split application-split">
          <div>
            <small className="kicker">Apply</small>
            <h2>Apply Now</h2>
            <p className="lead">Tell us about your child. Our office confirms placement and schedule with you.</p>
            <div className="application-checklist">
              <strong>Please prepare</strong>
              <ul>
                {applicationChecklist.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p>Our office will confirm documents needed.</p>
            </div>
            <p className="lead">Prefer to talk? Call <a href={site.phoneHref}><strong>{site.phone}</strong></a>.</p>
          </div>
          <MailForm
            formType="admissions"
            title="Admissions application"
            text="Ask about admission, placement and enrollment."
            subject="Admissions application"
            submitLabel="Send Application"
            note="Online application does not confirm enrollment. Our office confirms with you directly."
          >
            <TextField label="Parent Name" name="Parent Name" required />
            <TextField label="Phone" name="Phone" type="tel" required />
            <TextField label="Child Age" name="Child Age" type="number" required />
            <ProgramField options={programOptions} />
            <SelectField label="Preferred Schedule" name="Preferred Schedule" options={scheduleOptions} />
            <MessageField />
          </MailForm>
        </div>
      </Section>

      <Section id="partnerships">
        <SectionHeading
          kicker="Community"
          title="Family and Community"
          text="Safe facilities, road safety and family partnership."
        />
        <div className="info-grid">
          {partnerships.slice(0, 3).map((item) => (
            <article className="info-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>
          ))}
          {facilities.slice(6).map((item) => (
            <article className="info-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>
          ))}
        </div>
        <div className="policy-actions">
          <Link prefetch={false} href="/facilities-snp">Facilities and Partnerships</Link>
          <Link prefetch={false} href="/school-calendar-snp">Academic Calendar</Link>
        </div>
      </Section>

      <Section tone="ice" id="facts">
        <SectionHeading kicker="Facts" title="Good to Know" />
        <CardGrid cards={admissionsFacts} />
      </Section>
    </>
  );
}
