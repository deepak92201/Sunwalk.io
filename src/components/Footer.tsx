import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt={siteConfig.name}
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-base font-bold leading-tight">
              SUNWALK<span className="text-orange"> GLOBAL</span>
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            {siteConfig.tagline}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-orange">
            Navigate
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/sourcing" className="hover:text-white">Sourcing</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-orange">
            Company
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>Registered in {siteConfig.country}</li>
            <li>{siteConfig.yearsExperience}+ years sourcing experience</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-orange">
            Get In Touch
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
          </ul>
          <Link
            href="/contact"
            className="mt-4 inline-block rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-light"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/50">
        © {year} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
