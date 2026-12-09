import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProductsSection from "@/components/sections/ProductsSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import InfrastructureSection from "@/components/sections/InfrastructureSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import ClientsSection from "@/components/sections/ClientsSection";
import GallerySection from "@/components/sections/GallerySection";
import ContactSection from "@/components/sections/ContactSection";
import { company } from "@/data/company";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <IndustriesSection />
      <InfrastructureSection />
      <WhyChooseUsSection />
      <ClientsSection />
      <GallerySection />
      <ContactSection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "JB Brothers",
            alternateName: "JB Food Processing Machinery",
            url: "https://www.steamsterilizer.in",
            description: company.description,
            address: {
              "@type": "PostalAddress",
              streetAddress: "432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road",
              addressLocality: "Ahmedabad",
              addressRegion: "Gujarat",
              postalCode: "380025",
              addressCountry: "IN",
            },
            telephone: "+919825009661",
            email: company.contact.email,
            foundingDate: "1945",
            numberOfEmployees: {
              "@type": "QuantitativeValue",
              value: "50+",
            },
            areaServed: {
              "@type": "GeoCircle",
              geoMidpoint: {
                "@type": "GeoCoordinates",
                latitude: "23.0225",
                longitude: "72.5714",
              },
            },
          }),
        }}
      />
    </>
  );
}
