import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ContactSection from "@/components/sections/ContactSection";
import QuickContact from "@/components/sections/QuickContact";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact JB Brothers in Ahmedabad for quotes, technical enquiries and custom machinery requirements.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <>
      <PageHero
        title="Contact Us"
        description="Tell us what you need to process and our engineers will get back to you."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />
      {/* tones alternate: dark hero, light, dark */}
      <QuickContact />
      <ContactSection />
    </>
  );
}
