"use client";

import Reveal from "@/components/animations/Reveal";
import StaggerReveal from "@/components/animations/StaggerReveal";
import { company } from "@/data/company";

export default function WhyChooseUsSection() {
  return (
    <section
      className="relative"
      id="why-choose-us"
      style={{
        padding: "var(--space-section) var(--gutter)",
        background: "var(--paper)",
        color: "var(--paper-ink)",
      }}
    >
      <div className="max-w-[1400px] mx-auto">
        <Reveal>
          <div className="grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-end gap-10">
            <div>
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
                Why Choose Us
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
                Our Strengths
              </h2>
            </div>
            <p
              style={{
                fontSize: "1.0625rem",
                lineHeight: 1.55,
                color: "rgba(28, 28, 28, 0.76)",
              }}
            >
              With over seven decades of manufacturing excellence, JB Brothers delivers unmatched quality and precision in every machine we build.
            </p>
          </div>
        </Reveal>

        <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16" stagger={0.1}>
          {company.strengths.map((strength, i) => (
            <div
              key={strength.title}
              className="pt-5 border-t border-[var(--paper-rule)]"
              style={{ opacity: 0 }}
            >
              <span
                className="block mb-4"
                style={{
                  fontFamily: "var(--font-mono, ui-monospace, monospace)",
                  fontSize: "0.8rem",
                  color: "var(--paper-grey)",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className="mb-3"
                style={{
                  fontSize: "clamp(1.25rem, 1rem + 0.8vw, 1.5rem)",
                  fontWeight: 650,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  color: "var(--paper-ink)",
                }}
              >
                {strength.title}
              </h3>
              <p
                style={{
                  maxWidth: "34ch",
                  fontSize: "0.9375rem",
                  lineHeight: 1.45,
                  color: "rgba(28, 28, 28, 0.66)",
                }}
              >
                {strength.description}
              </p>
            </div>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
