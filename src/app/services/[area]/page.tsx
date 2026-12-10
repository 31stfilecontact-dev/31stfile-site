import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import WordmarkCardHero from "@/components/ui/wordmark-card-hero";
import { ServiceSection } from "@/components/services/service-section";
import { activeServiceAreas, getActiveServiceArea } from "@/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return activeServiceAreas.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area: slug } = await params;
  const area = getActiveServiceArea(slug);
  if (!area) {
    return { title: "Services — 31stFile" };
  }
  return {
    title: `${area.title} — 31stFile | Simplifying Compliance`,
    description: area.intro,
  };
}

export default async function ServiceAreaPage({
  params,
}: {
  params: Promise<{ area: string }>;
}) {
  const { area: slug } = await params;
  const area = getActiveServiceArea(slug);
  if (!area) notFound();

  const sibling = activeServiceAreas.find((a) => a.slug !== area.slug);

  return (
    <main className="min-h-screen bg-[#0B1F44] text-white">
      <WordmarkCardHero
        lines={area.lines}
        mobileLines={area.mobileLines}
        note={area.intro}
        ctaLabel="Explore services"
        ctaHref={`#${area.services[0]?.slug ?? "services"}`}
        siblingArea={
          sibling
            ? { label: sibling.title, href: `/services/${sibling.slug}` }
            : undefined
        }
        cards={area.services.map((svc) => ({
          slug: svc.slug,
          name: svc.name,
          summary: svc.summary,
          icon: svc.icon,
        }))}
        field="#0B1F44"
        type="#FFFFFF"
        height="100svh"
      />

      {area.services.map((svc, idx) => {
        const nextSvc = area.services[idx + 1];
        const nextCue = nextSvc
          ? {
              eyebrow: nextSvc.number,
              title: nextSvc.name,
              href: `#${nextSvc.slug}`,
              isRoute: false,
            }
          : sibling
            ? {
                eyebrow: sibling.number,
                title: sibling.title,
                href: `/services/${sibling.slug}`,
                isRoute: true,
              }
            : {
                eyebrow: "00",
                title: "Back to Home",
                href: "/",
                isRoute: true,
              };

        return (
          <ServiceSection
            key={svc.slug}
            areaTitle={area.title}
            service={svc}
            index={idx}
            nextCue={nextCue}
          />
        );
      })}

      <footer className="border-t border-[#8CC4FF]/20 bg-[#081633] px-6 py-12 text-white md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <Link href="/" prefetch={false} aria-label="31stFile Home">
              <img
                src="/brand/logo-with-tagline-white.png"
                alt="31stFile — Simplifying Compliance"
                className="h-10 w-auto"
              />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-bold uppercase tracking-[0.08em]">
            <Link
              href="/"
              prefetch={false}
              className="text-white/80 transition-colors hover:text-white"
            >
              Home
            </Link>
            {sibling && (
              <Link
                href={`/services/${sibling.slug}`}
                prefetch={false}
                className="text-white/80 transition-colors hover:text-white"
              >
                {sibling.title}
              </Link>
            )}
            <a
              href="https://31stfile.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 transition-colors hover:text-white"
            >
              31stfile.com
            </a>
            <a
              href="mailto:Partner@31stfile.com"
              className="text-[#8CC4FF] transition-colors hover:text-white"
            >
              Partner@31stfile.com
            </a>
            <a
              href="mailto:Partner@31stfile.com"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[#0B1F44] transition-colors hover:bg-[#EAF2FC]"
            >
              Book a call
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
