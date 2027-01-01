import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CardGrid, PageHero, Section, SectionHeading } from "@/components/Sections";
import { libraryCards, libraryQuiet } from "@/data/content";
import { LibraryExplorer } from "@/components/LibraryExplorer";

export const metadata = pageMetadata({ title: "School Library in Siem Reap, Cambodia", description: "SNP International School library in Siem Reap: quiet reading, English and Khmer books, study corner, research and discovery activities.", path: "/library-snp", keywords: ["school library Siem Reap", "children reading Cambodia"], image: "/images/library/library-hero.webp", imageAlt: "Students reading in the school library at SNP International School Siem Reap" });

export default function LibraryPage() {
  return (
    <>
      <PageHero
        kicker="Library"
        title="School Library in Siem Reap"
        text="A calm place to read and learn."
        image="/images/library/library-hero.webp"
        alt="Students reading in the school library at SNP International School Siem Reap"
      />
      <Section>
        <SectionHeading kicker="Explore" title="Read and Discover" text="Tap an activity to explore." />
        <LibraryExplorer />
      </Section>
      <Section tone="ice">
        <SectionHeading title="Books and Study" />
        <CardGrid cards={libraryCards} />
        <div className="library-note">
          <strong>Visit our library</strong>
          See the library on your school tour.
          <p><Link prefetch={false} scroll className="button button-green" href="/book-tour-snp">Book a Tour</Link></p>
        </div>
      </Section>
      <Section tone="ice">
        <SectionHeading
          kicker="Quiet"
          title="Read and Imagine"
          text="A quiet place to read and research."
        />
        <CardGrid cards={libraryQuiet} />
      </Section>
    </>
  );
}
