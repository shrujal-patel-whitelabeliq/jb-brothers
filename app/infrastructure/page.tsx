import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import InfrastructureSection from "@/components/sections/InfrastructureSection";
import GallerySection from "@/components/sections/GallerySection";
import StatsStrip from "@/components/sections/StatsStrip";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Infrastructure",
  description:
    "Our 38,000 sq ft Ahmedabad facility with 18,500 sq ft of constructed manufacturing area, in-house testing and computer-aided machinery.",
  alternates: { canonical: "/infrastructure" },
};

export default function Page() {
  return (
    <>
      <PageHero
        title="Infrastructure"
        description="A modern manufacturing facility built for precision stainless steel fabrication."
        crumbs={[{ label: "Home", href: "/" }, { label: "Infrastructure" }]}
        ghost="Facility"
      />
      {/* tones alternate: dark hero, light, dark, light, dark */}
      <StatsStrip
        eyebrow="Our facility"
        stats={[
          { value: 38000, suffix: " sq ft", label: "Total land" },
          { value: 18500, suffix: " sq ft", label: "Constructed area" },
          { value: 4, label: "Production stages in-house" },
          { value: company.established, format: "plain", label: "Making machines since" },
        ]}
      />
      <InfrastructureSection />
      <WhyChooseUsSection />
      <GallerySection />
    </>
  );
}
