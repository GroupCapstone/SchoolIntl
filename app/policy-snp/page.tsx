import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/PolicyPage";
import { schoolPolicySections, websiteTermsSections } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "School Policy in Siem Reap",
  description: "SNP International School policy in Siem Reap, Cambodia: school enrollment, fees, refund, attendance, safety and website terms of use.",
  path: "/policy-snp",
  keywords: ["school policy Cambodia", "enrollment policy Siem Reap", "website terms school"],
  image: "/images/campus/campus-welcome.webp",
  imageAlt: "Welcome area at SNP International School campus in Siem Reap",
});

export default function PolicyPageRoute() {
  return (
    <PolicyPage
      kicker="Policy"
      heroTitle="School Policy in Siem Reap"
      heroText="School policy and website terms in one place."
      heading="Policy"
      intro="Part one: enrollment, placement, fees, refund, attendance, conduct, health and collection. Part two: website terms, forms and demo content."
      groups={[
        { heading: "School Policy", sections: schoolPolicySections },
        { heading: "Website Terms", sections: websiteTermsSections },
      ]}
      currentPath="/policy-snp"
      promiseKicker="Together"
      promiseTitle="School and Family Together"
      promiseText="Clear policy protects learning, safety and honest communication."
    />
  );
}
