import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import IndustriesSection from "@/components/sections/IndustriesSection";
import ClientsSection from "@/components/sections/ClientsSection";
import CtaBand from "@/components/sections/CtaBand";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Machinery for the food, textile, fabrication and chemical industries, built by JB Brothers in Ahmedabad.",
  alternates: { canonical: "/industries" },
};

export default function Page() {
  return (
    <>
      <PageHero
        title="Industries"
        description="Reliable processing solutions tailored to each industry."
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      />
      {/* tones alternate: dark hero, light, dark, light */}
      <IndustriesSection />
      <CtaBand
        eyebrow="Not sure which machine fits?"
        title="Tell us what you process"
        text="Share your product and capacity and our engineers will suggest the right equipment for your line."
        primary={{ label: "Talk to our engineers", href: "/contact" }}
        secondary={{ label: "Browse products", href: "/products" }}
      />
      <ClientsSection />
    </>
  );
}
