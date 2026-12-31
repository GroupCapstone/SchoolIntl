import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/PolicyPage";
import { schoolPrivacySections, websitePrivacySections } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "School Privacy Policy in Siem Reap",
  description: "SNP International School privacy policy in Siem Reap, Cambodia: student records, parent contact, photos, website forms, cookies and parent rights.",
  path: "/privacy-snp",
  keywords: ["school privacy policy Cambodia", "student records privacy Siem Reap", "website privacy school"],
  image: "/images/campus/campus-welcome.webp",
  imageAlt: "Welcome area at SNP International School campus in Siem Reap",
});

export default function PrivacyPageRoute() {
  return (
    <PolicyPage
      kicker="Privacy"
      heroTitle="School Privacy Policy in Siem Reap"
      heroText="Information protected with care. Student, family and website privacy in one place."
      heading="Privacy"
      intro="One privacy page, two clear parts. Part one is school privacy: student records, parent contact, safety, photos and parent rights. Part two is website privacy: online forms, cookies, technical data and visitor rights."
      groups={[
        { heading: "School Privacy", sections: schoolPrivacySections },
        { heading: "Website Privacy", sections: websitePrivacySections },
      ]}
      currentPath="/privacy-snp"
      promiseKicker="Privacy Promise"
      promiseTitle="Only what is needed. Nothing sold."
      promiseText="Families can update emergency contacts, authorized pickup adults and media consent through the school office."
    />
  );
}
