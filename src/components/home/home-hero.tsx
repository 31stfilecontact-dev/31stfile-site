"use client";

import dynamic from "next/dynamic";

const HelixRibbonHero = dynamic(
  () => import("@/components/ui/helix-ribbon-hero"),
  {
    ssr: false,
    loading: () => (
      <section
        aria-label="Welcome to 31stFile"
        className="w-full bg-[#0B1F44] text-white"
        style={{ height: "400svh" }}
      >
        <div
          className="sticky top-0 flex items-center justify-between px-6 py-5"
          style={{ height: "100svh" }}
        >
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-4">
            <img
              src="/brand/logo-mark-white.png"
              alt="31stFile"
              className="h-[22px] w-auto"
            />
            <span className="rounded-full border border-[#8CC4FF]/45 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.04em]">
              Book a call
            </span>
          </div>
        </div>
      </section>
    ),
  },
);

export function HomeHero() {
  return (
    <HelixRibbonHero
      background="#0B1F44"
      foreground="#FFFFFF"
      greeting="Welcome to"
      name="31stFile"
      brand="31stFile"
      brandLogo="/brand/logo-mark-white.png"
      bio="Simplifying Compliance"
      count="( 8 services )"
      screens={3}
      videoSrc="/intro-hero.mp4"
      poster="/intro-poster.jpg"
      videoAlt="31stFile — Simplifying Compliance"
      links={[
        { label: "Services", href: "#services" },
        { label: "How it works", href: "#how-it-works" },
        { label: "Newsletter", href: "#newsletter" },
        { label: "Contact", href: "#contact" },
      ]}
      cta={{ label: "Book a call", href: "mailto:Partner@31stfile.com" }}
      fontHref={null}
    />
  );
}
