import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { FooterNotice } from "@/components/FooterNotice";
import { CallIcon, EmailIcon, FacebookIcon, PinIcon } from "@/components/Icons";

// New footer 2026-12-31, base main. Reference: deep green, center raised
// Leaf Soft panel, columns left/right, connected inner email + subscribe.
// Social verified only: Facebook snpissiemreap. Collection snpschool
// YouTube is Strangeness Nuclear Physics, not this school, so not used.
// Telegram/TikTok/Instagram: no verified school account found, not invented.
const left = [
  { title: "School", links: [["About","/about"],["Founder","/about#founder"],["Mission","/about#mission"],["Teachers","/about#teachers"],["News","/news"]] },
  { title: "Programs", links: [["Kindergarten","/academics#kindergarten"],["Primary 1-6","/academics#primary"],["Secondary 7-12","/academics#secondary"],["English + Computer","/academics#english"],["Library","/library"],["Shop","/shop"]] },
] as const;
// Footer consistency rule 2026-12-31: never add new columns or links
// like Important Links unless the owner prompts that exact column/link.
// Keep School, Programs, center panel, Admissions, Connect With Us only.
// Policy and Privacy stay in the copyright line only.
const right = [
  { title: "Admissions", links: [["Enroll","/admissions#enroll"],["Documents","/admissions#requirements"],["Fees","/admissions#fees"],["Forms","/admissions#forms"],["Tour","/book-tour"],["Campus","/campus-view"]] },
] as const;

export function Footer() {
  return (
    <footer className="site-footer footer-v2">
      <div className="footer-v2-grid">
        {left.map(c => (
          <nav key={c.title} aria-label={c.title}><h3 className="footer-heading">{c.title}</h3>
            {c.links.map(([l,h]) => <Link key={l} href={h}>{l}</Link>)}
          </nav>
        ))}
        <div className="footer-center-panel">
          <Image quality={75} src={site.logo} alt="SNP logo" width={72} height={72} sizes="72px" loading="lazy" />
          <strong>SNP</strong>
          <span>International School · Cambodia</span>
          <small className="brand-since">SINCE 2013</small>
          <h3>Be a Part of Our Journey</h3>
          <p>School news and admissions updates for your family.</p>
          <form className="footer-subscribe" action={`mailto:${site.email}`} method="get">
            <label className="sr-only" htmlFor="footer-email">Email Address</label>
            <input id="footer-email" name="subject" type="email" placeholder="Email Address" required />
            <button type="submit">Subscribe</button>
          </form>
          <p className="footer-khmer">សាលាអន្តរជាតិ SNP រៀនដោយទំនុកចិត្ត</p>
        </div>
        {right.map(c => (
          <nav key={c.title} aria-label={c.title}><h3 className="footer-heading">{c.title}</h3>
            {c.links.map(([l,h]) => <Link key={l} href={h}>{l}</Link>)}
          </nav>
        ))}
        <div className="footer-connect">
          <h3 className="footer-heading">Connect With Us</h3>
          <div className="footer-socials">
            <a href="https://m.facebook.com/snpissiemreap/" target="_blank" rel="noreferrer" aria-label="Facebook SNP International School"><FacebookIcon size={22} /></a>
            <a href={`mailto:${site.email}`} aria-label="Email SNP International School"><EmailIcon size={22} /></a>
            <a href={site.phoneHref} aria-label="Call SNP International School"><CallIcon size={22} /></a>
            <a href={site.directionsUrl} target="_blank" rel="noreferrer" aria-label="Directions to SNP International School"><PinIcon size={22} /></a>
          </div>
          <a className="footer-contact-line" href={site.phoneHref}><CallIcon size={18} />{site.phone}</a>
          <a className="footer-contact-line" href={`mailto:${site.email}`}><EmailIcon size={18} />{site.email}</a>
          <span className="footer-contact-line"><PinIcon size={18} />{site.address}</span>
          <span className="footer-contact-line">{site.category} · {site.plusCode}</span>
          {site.hours.map((h) => <span className="footer-contact-line" key={h}>{h}</span>)}
          <a className="footer-contact-line" href={site.directionsUrl} target="_blank" rel="noreferrer"><PinIcon size={18} />Get Directions</a>
        </div>
      </div>
      <div className="footer-copy">
        <span>© 2026 SNP International School</span>
        <span><Link href="/policy">Policy</Link> · <Link href="/privacy">Privacy</Link></span>
        <span>Prasat Bakong · Siem Reap · Cambodia</span>
      </div>
      <FooterNotice />
    </footer>
  );
}
