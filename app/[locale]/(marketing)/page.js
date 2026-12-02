import Hero from "@/components/Hero";
import TrustedLogos from "@/components/TrustedLogos";
import Features from "@/components/Features";
import FeaturesGrid from "@/components/FeaturesGrid";
import DashboardShowcase from "@/components/DashboardShowcase";
import WhyVestora from "@/components/WhyVestora";
import Performance from "@/components/Performance";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCta from "@/components/FinalCta";
import TradingSection from "@/components/TradingSection";
import CryptoSection from "@/components/CryptoSection";
import HowItWorks from "@/components/HowItWorks";
import { LandingMarketDataProvider } from "@/components/LandingMarketDataProvider";
import { getTranslations } from "next-intl/server";
import { SITE_NAME, localePath, languageAlternates } from "@/lib/site";

// Title and description in the page's language (the hero's own copy), the
// canonical URL of this language version, and hreflang links to the others.
export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Hero" });
  return {
    title: { absolute: `${SITE_NAME} — ${t("headlineLine1")} ${t("headlineLine2")}` },
    description: t("subhead"),
    alternates: {
      canonical: localePath(locale, "/"),
      languages: languageAlternates("/"),
    },
  };
}

export default function LandingPage() {
  return (
    <LandingMarketDataProvider>
    <>
      <div className="hero-trust-wrap">
        <Hero />
        <TrustedLogos />
      </div>
      <Features />
      <Pricing />
      <TradingSection />
      <CryptoSection />
      <HowItWorks />
      <FeaturesGrid />
      <DashboardShowcase />
      <WhyVestora />
      <Performance />
      <FAQ />
      <FinalCta />
    </>
    </LandingMarketDataProvider>
  );
}
