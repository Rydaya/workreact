import { CtaSection } from "@/components/sections/CtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { StatsBand } from "@/components/sections/StatsBand";
import { TrafficSection } from "@/components/sections/TrafficSection";
import { VerticalsSection } from "@/components/sections/VerticalsSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBand />
      <VerticalsSection />
      <TrafficSection />
      <PartnersSection />
      <WhyUsSection />
      <CtaSection />
    </>
  );
}
