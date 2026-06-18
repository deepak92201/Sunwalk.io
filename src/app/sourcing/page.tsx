import { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { productCategories } from "@/data/products";
import { productIconMap } from "@/components/icons/iconMap";
import { TagIcon, BoxArrowIcon } from "@/components/icons/Icons";

export const metadata: Metadata = {
  title: "Sourcing & Products | Sunwalk Global",
  description:
    "Explore the product categories Sunwalk Global sources from trusted factories — custom packaging, electronics, home goods, industrial supplies, and private label.",
};

export default function SourcingPage() {
  return (
    <>
      <PageHero
        eyebrow="Whether You're Looking For"
        title="Sourcing & Product Categories"
        description="We help connect you with trusted suppliers and guide you from sample to bulk order — no matter what you're looking to import."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((category) => {
              const Icon = productIconMap[category.icon];
              return (
                <div
                  key={category.id}
                  className="rounded-2xl border border-grey-border bg-grey-light p-7 transition-shadow hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-navy">
                    {category.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-grey-text">
                    {category.description}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange hover:underline"
                  >
                    Request a Quote →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY SOURCING MATTERS */}
      <section className="bg-grey-light py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5">
          <div className="grid items-center gap-10 sm:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                This is why{" "}
                <span className="text-orange">sourcing matters.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-grey-text">
                The right source changes your entire business. Factory-direct
                pricing means real margin — and real margin means room to
                grow, reinvest, and compete.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white p-4 text-center shadow-sm">
                  <BoxArrowIcon className="mx-auto h-6 w-6 text-orange" />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-grey-text">
                    Direct From Trusted Factories
                  </p>
                </div>
                <div className="rounded-xl bg-white p-4 text-center shadow-sm">
                  <TagIcon className="mx-auto h-6 w-6 text-orange" />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-grey-text">
                    Better Prices, Bigger Margins
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-navy p-6 text-white shadow-lg sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange">
                Why Sourcing Matters
              </p>
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-sm text-white/70">Factory price</span>
                  <span className="text-lg font-bold">Low</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-sm text-white/70">Retail price</span>
                  <span className="text-lg font-bold">Market rate</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/70">Your margin</span>
                  <span className="text-lg font-bold text-orange">
                    The difference
                  </span>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-white/70">
                Sourcing direct from the right factory is what turns a single
                sale into a sustainable, scalable business.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 text-center">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">
            Have a product idea but no supplier?
          </h2>
          <p className="mt-3 text-grey-text">
            Tell us what you&apos;re looking to source — we&apos;ll connect you with
            the right factory.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-orange-light"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}
