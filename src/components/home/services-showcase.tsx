"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { activeServiceAreas, type ServiceArea } from "@/data/services";
import { NAVY_SKY_MESHES, type WarpCard } from "@/components/ui/warp-carousel";

const WarpCarousel = dynamic(
  () => import("@/components/ui/warp-carousel").then((m) => m.WarpCarousel),
  { ssr: false },
);

const DETAILS: ("ring" | "cross" | "slider" | "wave")[] = [
  "ring",
  "cross",
  "slider",
  "wave",
];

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

const DEFAULT_CAROUSEL_FONT =
  'var(--font-inter-tight), ui-sans-serif, system-ui, sans-serif';

const noopSubscribe = () => () => {};

function getClientInterTight(): string {
  if (typeof document === "undefined") return DEFAULT_CAROUSEL_FONT;
  const val = getComputedStyle(document.documentElement)
    .getPropertyValue("--font-inter-tight")
    .trim();
  return val ? `${val}, ui-sans-serif, system-ui, sans-serif` : DEFAULT_CAROUSEL_FONT;
}

function useResolvedInterTight(): string {
  return React.useSyncExternalStore(
    noopSubscribe,
    getClientInterTight,
    () => DEFAULT_CAROUSEL_FONT,
  );
}

interface AreaSectionProps {
  area: ServiceArea;
  index: number;
  nextLabel: string;
  nextHref: string;
  resolvedFont: string;
  reducedMotion: boolean;
}

function ServiceAreaSection({
  area,
  index,
  nextLabel,
  nextHref,
  resolvedFont,
  reducedMotion,
}: AreaSectionProps) {
  const router = useRouter();
  const outerRef = React.useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [inView, setInView] = React.useState(false);
  const [peekProgress, setPeekProgress] = React.useState(0);

  // White for first area (contrasts with Navy hero), then alternating Navy / White
  const isNavy = index % 2 === 1;
  const bgHex = isNavy ? "#0B1F44" : "#FFFFFF";

  // Mount the WebGL canvas only while this section is in view
  React.useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { rootMargin: "40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Track scroll progress across the 130svh section so the next header rises from 0.3 -> 1.0
  React.useEffect(() => {
    const el = outerRef.current;
    if (!el || reducedMotion) {
      setPeekProgress(reducedMotion ? 1 : 0);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const extra = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / extra));
      setPeekProgress(p);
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

  const cards: WarpCard[] = React.useMemo(
    () =>
      area.services.map((svc, idx) => ({
        eyebrow: area.title,
        title: svc.name,
        value: svc.number,
        footer: "31stFile",
        ctaLabel: "Learn more →",
        href: `/services/${area.slug}#${svc.slug}`,
        detail: DETAILS[idx % DETAILS.length],
        accent: "#8CC4FF",
        glow: isNavy ? "#8CC4FF" : "#5B9EE6",
        mesh: NAVY_SKY_MESHES[idx % NAVY_SKY_MESHES.length],
      })),
    [area.services, area.slug, area.title, isNavy],
  );

  const safeIndex =
    ((activeIndex % area.services.length) + area.services.length) %
    area.services.length;
  const activeService = area.services[safeIndex];
  const serviceHref = `/services/${area.slug}#${activeService.slug}`;

  const peekOpacity = reducedMotion ? 0.85 : 0.3 + peekProgress * 0.7;
  const peekTranslateY = reducedMotion ? 0 : (1 - peekProgress) * 6;

  return (
    <section
      ref={outerRef}
      id={index === 0 ? "services" : `area-${area.slug}`}
      aria-labelledby={`area-heading-${area.slug}`}
      className={`relative w-full ${
        isNavy ? "bg-[#0B1F44] text-white" : "bg-white text-[#0B1F44]"
      }`}
      style={{
        minHeight: reducedMotion ? "100svh" : "130svh",
        zIndex: 10 + index,
      }}
    >
      <div
        className={`sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden px-5 py-5 md:px-12 md:py-7 ${
          isNavy ? "bg-[#0B1F44]" : "bg-white"
        }`}
      >
        {/* Left-aligned area header */}
        <header className="mx-auto flex w-full max-w-6xl items-end justify-between gap-4">
          <div>
            <p
              className={`text-xs font-bold uppercase tracking-[0.18em] ${
                isNavy ? "text-[#8CC4FF]" : "text-[#0B1F44]/65"
              }`}
            >
              {area.number} / Practice Area
            </p>
            <h2
              id={`area-heading-${area.slug}`}
              className="mt-1.5 font-display text-3xl uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl"
            >
              {area.title}
            </h2>
          </div>

          <Link
            href={`/services/${area.slug}`}
            prefetch={false}
            className={`hidden shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors sm:inline-flex ${
              isNavy
                ? "border-[#8CC4FF]/45 text-white hover:bg-white hover:text-[#0B1F44]"
                : "border-[#0B1F44]/25 text-[#0B1F44] hover:bg-[#0B1F44] hover:text-white"
            }`}
          >
            Explore {area.title}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </header>

        {/* WebGL Warp Carousel — mounted only while section is in view */}
        <div className="mx-auto my-2 flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center">
          <div className="relative h-full max-h-[340px] w-full sm:max-h-[420px] md:max-h-[460px]">
            {inView ? (
              <WarpCarousel
                cards={cards}
                index={safeIndex}
                onIndexChange={(idx) => setActiveIndex(idx)}
                onCardClick={(card) => {
                  if (card.href) router.push(card.href);
                }}
                autoplay={!reducedMotion}
                interval={4.2}
                step={1}
                background={bgHex}
                glow={isNavy ? "#8CC4FF" : "#5B9EE6"}
                warp={isNavy ? 0.55 : 0.35}
                font={resolvedFont}
                ariaLabel={`${area.title} services carousel`}
                style={{ minHeight: "260px", height: "100%", width: "100%" }}
              />
            ) : (
              <div
                aria-hidden="true"
                className="h-full w-full"
                style={{ background: bgHex }}
              />
            )}
          </div>
        </div>

        {/* Real HTML copy synced to active card (accessible + indexable) */}
        <div className="mx-auto w-full max-w-6xl">
          <div
            className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 ${
              isNavy
                ? "border-white/15 bg-white/[0.04]"
                : "border-[#0B1F44]/12 bg-[#EAF2FC]/65"
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] ${
                    isNavy
                      ? "bg-[#8CC4FF]/20 text-[#8CC4FF]"
                      : "bg-[#0B1F44] text-white"
                  }`}
                >
                  {activeService.number} / 0{area.services.length}
                </span>
                <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                  {activeService.name}
                </h3>
              </div>
              <p
                className={`mt-1.5 text-sm leading-snug sm:text-[15px] ${
                  isNavy ? "text-white/80" : "text-[#0B1F44]/80"
                }`}
              >
                {activeService.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
              <div className="mr-1 flex items-center gap-1" role="group" aria-label={`Switch ${area.title} service`}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (safeIndex - 1 + area.services.length) %
                        area.services.length,
                    )
                  }
                  aria-label="Previous service"
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                    isNavy
                      ? "border-white/25 text-white hover:bg-white/10"
                      : "border-[#0B1F44]/20 text-[#0B1F44] hover:bg-[#0B1F44]/10"
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((safeIndex + 1) % area.services.length)
                  }
                  aria-label="Next service"
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                    isNavy
                      ? "border-white/25 text-white hover:bg-white/10"
                      : "border-[#0B1F44]/20 text-[#0B1F44] hover:bg-[#0B1F44]/10"
                  }`}
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <Link
                href={serviceHref}
                prefetch={false}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                  isNavy
                    ? "bg-white text-[#0B1F44] hover:bg-[#EAF2FC]"
                    : "bg-[#0B1F44] text-white hover:bg-[#14346E]"
                }`}
              >
                Learn more
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <a
                href="mailto:Partner@31stfile.com"
                className={`inline-flex items-center rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                  isNavy
                    ? "border-[#8CC4FF]/55 text-white hover:bg-[#8CC4FF] hover:text-[#0B1F44]"
                    : "border-[#0B1F44]/30 text-[#0B1F44] hover:bg-[#0B1F44] hover:text-white"
                }`}
              >
                Book a call
              </a>
            </div>
          </div>

          {/* Peeking next-area header cue */}
          <div
            className="mt-3 flex items-center justify-between border-t pt-2.5"
            style={{
              borderColor: isNavy
                ? "rgba(255, 255, 255, 0.14)"
                : "rgba(11, 31, 68, 0.12)",
              opacity: peekOpacity,
              transform: `translateY(${peekTranslateY.toFixed(2)}px)`,
            }}
          >
            <a
              href={nextHref}
              className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-[0.14em]"
            >
              <span>Next: {nextLabel}</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesShowcase() {
  const resolvedFont = useResolvedInterTight();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div id="services-wrap" className="relative w-full">
      {activeServiceAreas.map((area, index) => {
        const nextArea = activeServiceAreas[index + 1];
        const nextLabel = nextArea
          ? `${nextArea.number} / ${nextArea.title}`
          : "03 / How it works";
        const nextHref = nextArea
          ? `#area-${nextArea.slug}`
          : "#how-it-works";

        return (
          <ServiceAreaSection
            key={area.slug}
            area={area}
            index={index}
            nextLabel={nextLabel}
            nextHref={nextHref}
            resolvedFont={resolvedFont}
            reducedMotion={reducedMotion}
          />
        );
      })}
    </div>
  );
}
