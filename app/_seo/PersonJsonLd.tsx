import { POSITIONING, SOCIALS } from "../_lib/site";
import { INDEX } from "../_home/index-data";

/**
 * Agent-readable layer ("MX"). A Person graph so crawlers and AI agents parse
 * the record cleanly. Server-only; always in the initial HTML.
 */
export function PersonJsonLd() {
  const sameAs = Array.from(
    new Set([
      ...Object.values(SOCIALS),
      "https://www.crunchbase.com/person/phil-hie",
    ]),
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://philhie.com/#person",
    name: "Phil Hie",
    url: "https://philhie.com",
    jobTitle: "Founder and CEO",
    description: POSITIONING,
    knowsAbout: ["Artificial intelligence", "Startups", "Finance", "Product"],
    alumniOf: [
      { "@type": "Organization", name: "Goldman Sachs" },
      {
        "@type": "CollegeOrUniversity",
        name: "Vienna University of Economics and Business",
      },
      { "@type": "CollegeOrUniversity", name: "Bocconi University" },
    ],
    worksFor: {
      "@type": "Organization",
      "@id": "https://preambient.com/#organization",
      name: "Preambient",
      legalName: "Preambient Inc.",
      url: "https://preambient.com/",
      sameAs: "https://www.wikidata.org/wiki/Q143035778",
    },
    hasOccupation: INDEX.map((e) => ({
      "@type": "Occupation",
      name: `${e.role}, ${e.company}`,
    })),
    sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
