"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Plus } from "lucide-react";
import type { ServiceItem } from "@/data/services";

interface AccordionItemData {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface ServiceSectionProps {
  areaTitle: string;
  service: ServiceItem;
  index: number;
  nextCue: {
    eyebrow: string;
    title: string;
    href: string;
    isRoute?: boolean;
  };
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);
  return reduced;
}

export function ServiceSection({
  areaTitle,
  service,
  index,
  nextCue,
}: ServiceSectionProps) {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [openIds, setOpenIds] = React.useState<string[]>(["experience"]);
  const [cueOpacity, setCueOpacity] = React.useState(0.32);

  // Alternate White -> Navy -> White -> Navy after the Navy hero
  const isNavy = index % 2 === 1;

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  // Gently brighten the bottom next-section cue as the user nears the bottom of this section
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) {
      setCueOpacity(reducedMotion ? 0.75 : 0.32);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight * 0.45);
      const passed = Math.min(1, Math.max(0, (window.innerHeight - r.bottom + total) / total));
      const p = Math.min(1, Math.max(0, 1 - (r.bottom - window.innerHeight) / Math.max(240, window.innerHeight * 0.6)));
      void passed;
      setCueOpacity(0.3 + p * 0.65);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  const rows: AccordionItemData[] = [
    {
      id: "experience",
      title: "Our experience",
      content: <p className="text-sm leading-relaxed sm:text-[15px]">{service.experience}</p>,
    },
    {
      id: "key-aspects",
      title: "Key aspects which require your attention",
      content: (
        <ul className="space-y-2.5 text-sm leading-relaxed sm:text-[15px]">
          {service.keyAspects.map((aspect, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1F44]"
              />
              <span>{aspect}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "how-we-help",
      title: "How we can help",
      content: (
        <ul className="space-y-2.5 text-sm leading-relaxed sm:text-[15px]">
          {service.howWeHelp.map((step, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1F44]"
              />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "faqs",
      title: "Frequently asked questions",
      content: (
        <dl className="space-y-4">
          {service.faqs.map((faq, i) => (
            <div
              key={i}
              className={
                i > 0 ? "border-t border-[#0B1F44]/12 pt-4" : undefined
              }
            >
              <dt className="text-sm font-bold leading-snug text-[#0B1F44] sm:text-[15px]">
                {faq.question}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[#0B1F44]/85 sm:text-[15px]">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
  ];

  const handleAnchorScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id={service.slug}
      aria-labelledby={`service-title-${service.slug}`}
      className={`relative flex min-h-[100svh] w-full flex-col justify-between px-6 py-16 md:px-12 md:py-20 ${
        isNavy ? "bg-[#0B1F44] text-white" : "bg-white text-[#0B1F44]"
      }`}
    >
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left column: eyebrow, Anton title, intro, Book a call */}
        <div className="lg:sticky lg:top-16 lg:col-span-5">
          <p
            className={`text-xs font-bold uppercase tracking-[0.18em] ${
              isNavy ? "text-[#8CC4FF]" : "text-[#0B1F44]/60"
            }`}
          >
            {service.number} / {areaTitle}
          </p>
          <h2
            id={`service-title-${service.slug}`}
            className="mt-3 font-display text-4xl uppercase leading-[0.96] tracking-tight sm:text-5xl md:text-6xl"
          >
            {service.name}
          </h2>
          <p
            className={`mt-5 max-w-md text-base leading-relaxed sm:text-lg ${
              isNavy ? "text-white/80" : "text-[#0B1F44]/80"
            }`}
          >
            {service.summary}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="mailto:Partner@31stfile.com"
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                isNavy
                  ? "bg-white text-[#0B1F44] hover:bg-[#EAF2FC]"
                  : "bg-[#0B1F44] text-white hover:bg-[#14346E]"
              }`}
            >
              Book a call
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right column: keyboard-accessible multi-open accordions */}
        <div className="lg:col-span-7">
          <div
            className={`divide-y border-y ${
              isNavy
                ? "divide-white/15 border-white/15"
                : "divide-[#0B1F44]/15 border-[#0B1F44]/15"
            }`}
          >
            {rows.map((row) => {
              const isOpen = openIds.includes(row.id);
              const triggerId = `${service.slug}-${row.id}-trigger`;
              const panelId = `${service.slug}-${row.id}-panel`;

              return (
                <div key={row.id} className="py-2">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(row.id)}
                      className={`group flex w-full items-center justify-between gap-4 rounded-xl px-2 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#8CC4FF] focus-visible:outline-offset-2 ${
                        isNavy ? "hover:bg-white/[0.04]" : "hover:bg-[#EAF2FC]/45"
                      }`}
                    >
                      <span className="text-base font-semibold tracking-tight sm:text-lg">
                        {row.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                          isNavy
                            ? "border-[#8CC4FF]/40 text-white group-hover:border-[#8CC4FF]"
                            : "border-[#0B1F44]/20 text-[#0B1F44] group-hover:border-[#0B1F44]"
                        } ${isOpen ? "rotate-45" : "rotate-0"}`}
                      >
                        <Plus className="h-4 w-4" strokeWidth={2} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    hidden={!isOpen}
                    className={isOpen ? "pb-4 pt-1" : undefined}
                  >
                    <div className="rounded-2xl bg-[#EAF2FC] p-5 text-[#0B1F44] sm:p-6">
                      {row.content}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom peeking next-section scroll cue */}
      <div
        className={`mx-auto mt-14 w-full max-w-6xl border-t pt-4 transition-opacity ${
          isNavy ? "border-white/15" : "border-[#0B1F44]/15"
        }`}
        style={{ opacity: cueOpacity }}
      >
        {nextCue.isRoute ? (
          <Link
            href={nextCue.href}
            prefetch={false}
            className="flex items-center justify-between gap-4 rounded-md py-1 text-xs font-bold uppercase tracking-[0.14em]"
          >
            <span>
              Next area · {nextCue.eyebrow} {nextCue.title}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <a
            href={nextCue.href}
            onClick={(e) => handleAnchorScroll(e, nextCue.href)}
            className="flex items-center justify-between gap-4 rounded-md py-1 text-xs font-bold uppercase tracking-[0.14em]"
          >
            <span>
              Next · {nextCue.eyebrow} {nextCue.title}
            </span>
            <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
}
