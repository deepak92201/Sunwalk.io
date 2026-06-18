import Link from "next/link";
import { siteConfig, trustPillars, goalStatement } from "@/data/site";
import { services } from "@/data/services";
import { productCategories } from "@/data/products";
import { productIconMap } from "@/components/icons/iconMap";
import { ShieldCheckIcon } from "@/components/icons/Icons";
import OrbitPath from "@/components/OrbitPath";
import WorldDotMap from "@/components/WorldDotMap";
import CurveDivider from "@/components/CurveDivider";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-white pt-10 pb-12 sm:pt-20 sm:pb-32">
        <WorldDotMap className="pointer-events-none absolute -right-24 top-1/2 h-[140%] w-[140%] -translate-y-1/2 text-grey-border/70" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 sm:grid-cols-2 sm:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-orange/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange">
              {siteConfig.yearsExperience}+ Years Sourcing Experience
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
              Have a product idea but no supplier?
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-grey-text">
              {siteConfig.shortDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-orange-light"
              >
                Get a Free Quote
              </Link>
              <Link
                href="/sourcing"
                className="rounded-full border border-navy/15 px-7 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-grey-light"
              >
                Explore Sourcing Categories
              </Link>
            </div>
          </div>

          <div className="relative mx-auto h-48 w-full max-w-xs sm:aspect-square sm:h-auto sm:max-w-md">
            <OrbitPath className="h-full w-full" />
          </div>
        </div>
      </section>

      <CurveDivider color="navy" />

      {/* WHAT WE DO TEASER */}
      <section className="bg-navy py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-orange">
              What We Do
            </h2>
            <p className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
              Sourcing quality products, simplified — from sample to bulk order.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service) => (
              <div
                key={service.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10"
              >
                <h3 className="text-base font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {service.shortDescription}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/services"
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-orange hover:underline"
          >
            Explore all services →
          </Link>
        </div>
      </section>

      {/* SOURCING CATEGORY PREVIEW */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-orange">
                Whether You&apos;re Looking For
              </h2>
              <p className="mt-3 max-w-xl text-2xl font-bold leading-tight text-navy sm:text-3xl">
                Trusted suppliers across every category.
              </p>
            </div>
            <Link
              href="/sourcing"
              className="rounded-full border border-navy/15 px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-grey-light"
            >
              View All Categories
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {productCategories.slice(0, 3).map((category) => {
              const Icon = productIconMap[category.icon];
              return (
                <div
                  key={category.id}
                  className="group rounded-2xl border border-grey-border bg-grey-light p-6 transition-shadow hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-navy">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-grey-text">
                    {category.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRUST PILLARS */}
      <section className="bg-grey-light py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustPillars.map((pillar) => (
              <div key={pillar.id} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange/10 text-orange">
                  <ShieldCheckIcon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy">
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

      {/* GOAL STATEMENT */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-orange">
            {goalStatement.heading}
          </p>
          <p className="mt-4 text-2xl font-bold leading-snug text-navy sm:text-4xl">
            {goalStatement.body}
          </p>
        </div>
      </section>

      <CurveDivider color="navy" flip />

      {/* FINAL CTA */}
      <section className="bg-navy py-14 text-center text-white sm:py-20">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="text-2xl font-bold sm:text-4xl">
            Let&apos;s Build Your Profitable Business Together
          </h2>
          <p className="mt-4 text-white/70">
            Tell us what you&apos;re looking to source — we&apos;ll get back to you with a
            free quote.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-orange px-8 py-4 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-orange-light"
          >
            Get Your Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}
