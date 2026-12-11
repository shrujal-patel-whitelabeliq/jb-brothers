import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import AboutSection from "@/components/sections/AboutSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";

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
      />
      <AboutSection />
      <WhyChooseUsSection />
    </>
  );
}
