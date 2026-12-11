"use client";

import Image from "next/image";
import Reveal from "@/components/animations/Reveal";
import StaggerReveal from "@/components/animations/StaggerReveal";
import { company } from "@/data/company";

const industryImages: Record<string, string> = {
  food: "/images/industries/food.png",
  textile: "/images/industries/textile.png",
  fabrication: "/images/industries/fabrication.png",
  chemical: "/images/industries/chemical.png",
};

export default function IndustriesSection() {
  return (
    <section
      className="relative overflow-hidden"
      id="industries"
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
            Industries We Serve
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
            Solutions Across Industries
          </h2>
          <p
            className="mt-6"
            style={{
              maxWidth: "44ch",
              fontSize: "1.0625rem",
              lineHeight: 1.55,
              color: "rgba(28, 28, 28, 0.76)",
            }}
          >
            Our machinery serves diverse industrial sectors, delivering reliable processing solutions tailored to specific industry requirements.
          </p>
        </Reveal>

        <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16" stagger={0.12}>
          {company.industries.map((industry, i) => (
            <div
              key={industry.name}
              className="group border-t border-[var(--paper-rule)] pt-5"
              style={{ opacity: 0 }}
            >
              <div className="relative h-48 overflow-hidden mb-5 bg-[var(--color-bg-primary)] rounded-sm flex items-center justify-center">
                <Image
                  src={industryImages[industry.icon]}
                  alt={industry.name}
                  width={128}
                  height={128}
                  quality={90}
                  className="object-contain group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
              </div>
              <span
                className="block mb-2"
                style={{
                  fontFamily: "var(--font-mono, ui-monospace, monospace)",
                  fontSize: "0.8rem",
                  color: "var(--paper-grey)",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className="mb-2"
                style={{
                  fontSize: "clamp(1.25rem, 1rem + 0.8vw, 1.5rem)",
                  fontWeight: 650,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  color: "var(--paper-ink)",
                }}
              >
                {industry.name}
              </h3>
              <p
                style={{
                  maxWidth: "34ch",
                  fontSize: "0.9375rem",
                  lineHeight: 1.45,
                  color: "rgba(28, 28, 28, 0.66)",
                }}
              >
                {industry.description}
              </p>
            </div>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
