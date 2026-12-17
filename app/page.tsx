import type { Metadata } from "next";
import { FAQSection } from "@/components/landing/faq-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { FinalCTA } from "@/components/landing/final-cta";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { PrivacySection } from "@/components/landing/privacy-section";
import { TemplatesShowcase } from "@/components/landing/templates-showcase";
import { UniversitiesSection } from "@/components/landing/universities-section";
import { ValueStrip } from "@/components/landing/value-strip";

export const metadata: Metadata = {
  title: "UH Cover Studio | Free Academic Cover Page Generator",
  description: "Create professional academic cover pages for university assignments, lab reports, term papers, projects, and research papers with UH Cover Studio by Undergraduate Hub.",
  openGraph: {
    title: "UH Cover Studio | Free Academic Cover Page Generator",
    description: "Professional academic cover pages for university students in Bangladesh.",
    type: "website",
    locale: "en_US",
    siteName: "UH Cover Studio",
  },
};

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ValueStrip />
      <HowItWorks />
      <FeaturesSection />
      <UniversitiesSection />
      <TemplatesShowcase />
      <PrivacySection />
      <FAQSection />
      <FinalCTA />
    </main>
  );
}
