import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import AboutSection from "@/components/sections/AboutSection";
import LeadershipSection from "@/components/sections/LeadershipSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import StatsStrip from "@/components/sections/StatsStrip";
import FoundersSection from "@/components/sections/FoundersSection";
import { company } from "@/data/company";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "JB Brothers has manufactured food processing machinery in Ahmedabad since 1945. Learn about our heritage, founders and engineering approach.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <>
      <PageHero
        title="About Us"
        description="Seven decades of manufacturing excellence in food processing machinery."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        image={{ src: "/images/hero/banner.jpg" }}
      />
      {/* tones alternate: dark hero, light, dark, light, dark, light */}
      <StatsStrip
        eyebrow="JB Brothers at a glance"
        stats={[
          { value: company.established, format: "plain", label: "Year established" },
          { value: 38000, suffix: " sq ft", label: "Facility land" },
          { value: 18500, suffix: " sq ft", label: "Constructed area" },
          { value: products.length, label: "Machines in our range" },
        ]}
      />
      <AboutSection />
      <LeadershipSection />
      <FoundersSection />
      <WhyChooseUsSection />
    </>
  );
}
