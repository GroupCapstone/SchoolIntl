import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Facts, PageHero, Section, SectionHeading } from "@/components/Sections";
import { campusGallery } from "@/data/content";
import { site } from "@/data/site";

export const metadata = pageMetadata({ title: "School Campus in Prasat Bakong, Siem Reap", description: "View SNP International School campus in Prasat Bakong, Siem Reap, Cambodia. Campus photos, address, map, directions and book a tour.", path: "/campus-snp", keywords: ["school campus Siem Reap", "Prasat Bakong school"], image: "/images/campus/campus-main.webp", imageAlt: "SNP International School campus in Prasat Bakong, Siem Reap" });

export default function CampusViewPage() {
  return (
    <>
      <PageHero
        kicker="Campus"
        title="School Campus in Siem Reap"
        text="See our campus in Prasat Bakong, Siem Reap. Since 2013."
        image="/images/campus/campus-main.webp"
        alt="SNP International School campus in Prasat Bakong, Siem Reap"
      />
      <Section>
        <SectionHeading kicker="Photos" title="Campus Photos" />
        <div className="gallery">
          {campusGallery.map((item) => (
            <figure key={item.src}>
              <div className="gallery-media">
                <Image quality={75} src={item.src} alt={item.alt} fill loading="lazy" sizes="(max-width: 900px) 90vw, 610px" />
              </div>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
      <Section tone="ice">
        <SectionHeading kicker="Visit" title="Find Us" />
        <p className="lead" style={{ maxWidth: 760, margin: "0 auto", textAlign: "left" }}>
          {site.name}, {site.address}
        </p>
        <p style={{ maxWidth: 760, margin: "16px auto 0", textAlign: "left" }}>
          {site.phone} · {site.email} · {site.plusCode}
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Facts items={[...site.hours]} />
        </div>
        <p style={{ textAlign: "left", marginTop: 32 }}>
          <a className="button button-outline" href={site.directionsUrl} target="_blank" rel="noreferrer">Get Directions</a>{" "}
          <a className="button button-outline" href={site.mapsUrl} target="_blank" rel="noreferrer">View Map</a>{" "}
          <Link prefetch={false} scroll className="button button-green" href="/book-tour-snp">Book a Tour</Link>
        </p>
      </Section>
    </>
  );
}
