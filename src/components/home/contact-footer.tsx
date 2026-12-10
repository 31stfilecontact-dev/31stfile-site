import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { activeServiceAreas } from "@/data/services";

export function ContactFooter() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full border-t border-[#8CC4FF]/20 bg-[#0B1F44] px-6 py-16 text-white md:px-12 md:py-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col justify-between gap-10 border-b border-white/15 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8CC4FF]">
              05 / Contact
            </p>
            <h2 id="contact-heading" className="mt-4">
              <img
                src="/brand/logo-with-tagline-white.png"
                alt="31stFile — Simplifying Compliance"
                className="h-12 w-auto sm:h-14"
              />
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a
              href="https://31stfile.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold tracking-tight text-white/85 transition-colors hover:text-white"
            >
              31stfile.com
            </a>
            <a
              href="mailto:Partner@31stfile.com"
              className="text-sm font-semibold tracking-tight text-[#8CC4FF] transition-colors hover:text-white"
            >
              Partner@31stfile.com
            </a>
            <a
              href="mailto:Partner@31stfile.com"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#0B1F44] transition-colors hover:bg-[#EAF2FC]"
            >
              Book a call
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs font-semibold uppercase tracking-[0.08em] text-white/70 sm:flex-row sm:items-center">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            <a href="#services" className="transition-colors hover:text-white">
              Services
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-white">
              How it works
            </a>
            <a href="#newsletter" className="transition-colors hover:text-white">
              Newsletter
            </a>
            {activeServiceAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/services/${area.slug}`}
                prefetch={false}
                className="transition-colors hover:text-white"
              >
                {area.title}
              </Link>
            ))}
          </nav>

          <p className="text-white/55">CA-Led Compliance Firm · India</p>
        </div>
      </div>
    </footer>
  );
}
