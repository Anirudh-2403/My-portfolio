import { MotionProvider } from "@/components/providers/MotionProvider";
import { CommandCenter } from "@/components/CommandCenter/CommandCenter";
import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";

/** Structured data: built only from facts in the data files. Email and phone are deliberately left out. */
function personJsonLd() {
  const sameAs = Object.values(profile.links).filter((l): l is string => !!l);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.descriptor[0],
    description: profile.headline,
    knowsAbout: profile.keyTech,
    alumniOf: { "@type": "CollegeOrUniversity", name: education[0].institution },
    ...(siteUrl ? { url: siteUrl } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export default function Home() {
  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        // "<" is escaped so the JSON can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c") }}
      />
      <CommandCenter />
    </MotionProvider>
  );
}
