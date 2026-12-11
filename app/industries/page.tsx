import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import IndustriesSection from "@/components/sections/IndustriesSection";
import ClientsSection from "@/components/sections/ClientsSection";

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
      <IndustriesSection />
      <ClientsSection />
    </>
  );
}
