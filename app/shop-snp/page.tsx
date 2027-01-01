import { pageMetadata } from "@/lib/seo";
import { ShopExplorer } from "@/components/ShopExplorer";
import { PageHero, Section, SectionHeading } from "@/components/Sections";

export const metadata = pageMetadata({ title: "School Uniform and Equipment Shop in Siem Reap", description: "SNP International School shop in Siem Reap: boys and girls uniform, backpack, books, art, science, sport and daily school equipment. Ask the school office.", path: "/shop-snp", keywords: ["school uniform Siem Reap", "school shop Cambodia"], image: "/images/shop/shop-hero.webp", imageAlt: "School uniforms and equipment in the SNP International School shop in Siem Reap" });

export default function ShopPage() {
  return (
    <>
      <PageHero
        kicker="Shop"
        title="School Uniform Shop in Siem Reap"
        text="Uniform and school equipment. Ask the school office."
        image="/images/shop/shop-hero.webp"
        alt="School uniforms and equipment in the SNP International School shop in Siem Reap"
      />
      <Section>
        <SectionHeading kicker="Products" title="Choose a Category" text="Tap a product for details." />
        <ShopExplorer />
      </Section>
    </>
  );
}
