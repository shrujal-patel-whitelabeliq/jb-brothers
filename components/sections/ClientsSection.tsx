"use client";

import Image from "next/image";
import Reveal from "@/components/animations/Reveal";
import StaggerReveal from "@/components/animations/StaggerReveal";

const clients = [
  { name: "Bhagwati", logo: "/images/clients/bhagwati.png" },
  { name: "Dan Organics", logo: "/images/clients/dan-organics.png" },
  { name: "Geo Fresh", logo: "/images/clients/geo-fresh.jpg" },
  { name: "ITC Spices", logo: "/images/clients/itc-spices.png" },
  { name: "Jayanti", logo: "/images/clients/jayanti.png" },
  { name: "Kitchen Xpress", logo: "/images/clients/kitchen-xpress.png" },
  { name: "Paras Spices", logo: "/images/clients/paras-spices.png" },
  { name: "Plant Lipids", logo: "/images/clients/plant-lipids.png" },
  { name: "Ramdev", logo: "/images/clients/ramdev.png" },
  { name: "RC Enterprise", logo: "/images/clients/rc-enterprise.png" },
  { name: "Satnam Industries", logo: "/images/clients/satnam-industries.png" },
  { name: "Satvam", logo: "/images/clients/satvam.jpg" },
  { name: "Spice Board", logo: "/images/clients/spiceboard.jpg" },
  { name: "Suruchi", logo: "/images/clients/suruchi.png" },
  { name: "Synthite", logo: "/images/clients/synthite.png" },
];

export default function ClientsSection() {
  return (
    <section
      className="relative"
      id="clients"
      style={{
        padding: "var(--space-section) var(--gutter)",
        background: "var(--paper)",
        color: "var(--paper-ink)",
      }}
    >
      <div className="max-w-[1400px] mx-auto">
        <Reveal>
          <p
            className="mb-[18px]"
            style={{
              fontFamily: "var(--font-mono, ui-monospace, monospace)",
              fontSize: "0.8rem",
              fontWeight: 500,
              letterSpacing: "0.01em",
              color: "var(--paper-grey)",
            }}
          >
            Our Clients
          </p>
          <h2
            style={{
              fontSize: "var(--text-display)",
              lineHeight: 0.95,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              color: "var(--paper-ink)",
            }}
          >
            Trusted By Industry Leaders
          </h2>
        </Reveal>

        <StaggerReveal
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-px border border-[var(--paper-rule)] mt-16 bg-[var(--paper-rule)]"
          stagger={0.04}
        >
          {clients.map((client) => (
            <div
              key={client.name}
              className="group flex items-center justify-center bg-[var(--paper)] p-6 md:p-8 aspect-[3/2] hover:bg-[#f0ece6] transition-colors duration-300"
              style={{ opacity: 0 }}
            >
              <div className="relative w-full h-full max-w-[120px] max-h-[60px]">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  sizes="120px"
                  className="object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
              </div>
            </div>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
