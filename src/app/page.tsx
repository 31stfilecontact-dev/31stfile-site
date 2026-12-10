import { HomeHero } from "@/components/home/home-hero";
import { ServicesShowcase } from "@/components/home/services-showcase";
import { HowItWorks } from "@/components/home/how-it-works";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { ContactFooter } from "@/components/home/contact-footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0B1F44] text-white">
      <HomeHero />
      <ServicesShowcase />
      <HowItWorks />
      <NewsletterSection />
      <ContactFooter />
    </main>
  );
}
