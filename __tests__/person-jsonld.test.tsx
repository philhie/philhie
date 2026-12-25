import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { PersonJsonLd } from "@/app/_seo/PersonJsonLd";

describe("PersonJsonLd", () => {
  it("emits a valid schema.org Person graph wired to Preambient and Wikidata", () => {
    const { container } = render(<PersonJsonLd />);
    const script = container.querySelector(
      'script[type="application/ld+json"]',
    );
    expect(script).toBeTruthy();

    const raw = script?.textContent ?? "{}";
    const data = JSON.parse(raw);

    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@type"]).toBe("Person");
    expect(data["@id"]).toBe("https://philhie.com/#person");
    expect(data.name).toBe("Phil Hie");
    expect(data.url).toBe("https://philhie.com");
    expect(data.jobTitle).toBe("Founder and CEO");
    expect(data.image).toBeUndefined();

    expect(data.worksFor).toEqual({
      "@type": "Organization",
      "@id": "https://preambient.com/#organization",
      name: "Preambient",
      legalName: "Preambient Inc.",
      url: "https://preambient.com/",
      sameAs: "https://www.wikidata.org/wiki/Q143035778",
    });

    const alumniNames = data.alumniOf.map((a: { name: string }) => a.name);
    expect(alumniNames).toEqual([
      "Goldman Sachs",
      "Vienna University of Economics and Business",
      "Bocconi University",
    ]);

    expect(Array.isArray(data.sameAs)).toBe(true);
    expect(new Set(data.sameAs).size).toBe(data.sameAs.length);
    expect(data.sameAs).toContain("https://github.com/philhie");
    expect(data.sameAs).toContain("https://www.crunchbase.com/person/phil-hie");
    expect(data.sameAs.length).toBeGreaterThanOrEqual(7);

    expect(raw).not.toMatch(/harper/i);
    expect(raw).not.toMatch(/[\u2013\u2014]/);
  });
});
