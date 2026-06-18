import { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { services } from "@/data/services";
import { ShieldCheckIcon } from "@/components/icons/Icons";

export const metadata: Metadata = {
  title: "Services | Sunwalk Global",
  description:
    "Supplier sourcing, sample-to-bulk guidance, custom packaging, private label, and import consulting — explore everything Sunwalk Global offers.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title="Our Services"
        description="From finding the right factory to getting your product through customs — here's how we help your business source smarter."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5">
          <div className="space-y-6">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="flex flex-col gap-6 rounded-2xl border border-grey-border bg-grey-light p-7 sm:flex-row sm:p-8"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-navy text-base font-bold text-orange">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-navy">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-grey-text">
                    {service.shortDescription}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-grey-text"
                      >
                        <ShieldCheckIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-navy p-7 text-center text-white sm:p-10">
            <h2 className="text-2xl font-bold">
              Not sure which service fits your needs?
            </h2>
            <p className="mt-3 text-white/70">
              Tell us about your product and we&apos;ll point you in the right
              direction — no obligation.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-orange-light"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
