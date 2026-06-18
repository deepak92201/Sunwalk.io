import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WorldDotMap from "@/components/WorldDotMap";
import { siteConfig, trustPillars } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us | Sunwalk Global",
  description:
    "Sunwalk Global is a Canada-registered sourcing consultancy with over 10 years of experience connecting businesses to trusted manufacturers worldwide.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="About Sunwalk Global"
        description={siteConfig.tagline}
      />

      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        <WorldDotMap className="pointer-events-none absolute -left-32 top-0 h-full w-[120%] text-grey-border/60" />
        <div className="relative mx-auto max-w-3xl px-5">
          <p className="text-lg leading-relaxed text-grey-text">
            {siteConfig.shortDescription}
          </p>
          <p className="mt-5 leading-relaxed text-grey-text">
            For over {siteConfig.yearsExperience} years, we&apos;ve been helping
            businesses connect with trusted manufacturers and suppliers
            worldwide — guiding every step of the journey from a single
            sample to a full bulk order.
          </p>
          <p className="mt-5 leading-relaxed text-grey-text">
            Sunwalk Global is registered and operates out of {siteConfig.country},
            working with a network of vetted suppliers based in China to bring
            quality products to businesses across North America and beyond.
          </p>
        </div>
      </section>

      <section className="bg-grey-light py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">
            What Sets Us Apart
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustPillars.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-2xl bg-white p-6 text-center shadow-sm"
              >
                <h3 className="text-base font-semibold text-navy">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-grey-text">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
