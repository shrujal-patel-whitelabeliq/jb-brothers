import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import InfrastructureSection from "@/components/sections/InfrastructureSection";
import GallerySection from "@/components/sections/GallerySection";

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
      />
      <InfrastructureSection />
      <GallerySection />
    </>
  );
}
