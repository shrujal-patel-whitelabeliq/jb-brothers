"use client";

import Image from "next/image";
import Reveal from "@/components/animations/Reveal";
import { company } from "@/data/company";

const tags = [
  "Est. 1945",
  "38,000 sq ft",
  "21+ Products",
  "18,500 sq ft Built",
  "Ahmedabad, India",
  "TQM Certified",
];

export default function AboutSection() {
  return (
    <section
      className="relative overflow-hidden"
      id="about"
      style={{
        padding: "var(--space-section) var(--gutter)",
        background: "var(--base)",
        color: "#ffffff",
      }}
    >
      {/* Decorative hairlines */}
      <div className="absolute inset-x-[var(--gutter)] inset-y-0 grid grid-cols-4 pointer-events-none" aria-hidden="true">
        {[14, 58, 32, 76].map((top, i) => (
          <i key={i} className="relative border-l border-white/[0.07]">
            <span
              className="absolute left-[-2px] w-[3px] h-[7px] bg-[var(--color-hero)]"
              style={{ top: `${top}%` }}
            />
          </i>
        ))}
      </div>

      <div className="relative max-w-[1400px] mx-auto grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-7 items-start">
        {/* Left: text */}
        <div className="relative z-[3]">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <p
                style={{
                  fontFamily: "var(--font-mono, ui-monospace, monospace)",
                  fontSize: "0.8rem",
                  letterSpacing: "0.01em",
                  color: "rgba(255,255,255,0.78)",
                }}
              >
                About Us
              </p>
              <p
                style={{
                  padding: "7px 18px 7px 12px",
                  background: "var(--color-hero)",
                  color: "#1C1C1C",
                  fontFamily: "var(--font-mono, ui-monospace, monospace)",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  clipPath: "polygon(0 0, 100% 0, 100% 62%, calc(100% - 9px) 100%, 0 100%)",
                }}
              >
                Since 1945
              </p>
            </div>

            <h2
              style={{
                fontSize: "clamp(3.4rem, 1rem + 8.2vw, 9.5rem)",
                lineHeight: 0.9,
                fontWeight: 700,
                letterSpacing: "-0.045em",
              }}
            >
              <span className="block text-right">JB</span>
              <span className="block text-left">Brothers</span>
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 grid gap-[18px] max-w-[52ch]">
              <p
                style={{
                  fontSize: "clamp(1.2rem, 1rem + 0.7vw, 1.5rem)",
                  lineHeight: 1.4,
                  letterSpacing: "-0.015em",
                  color: "#ffffff",
                }}
              >
                {company.shortDescription}
              </p>
              <p style={{ lineHeight: 1.6, color: "rgba(255,255,255,0.64)" }}>
                {company.about}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <ul className="flex flex-wrap gap-2 mt-6 list-none p-0">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-white/20"
                  style={{
                    padding: "6px 10px",
                    fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    fontSize: "0.74rem",
                    color: "rgba(255,255,255,0.78)",
                  }}
                >
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Right: facility image */}
        <Reveal>
          <div className="relative z-[1] w-full max-w-[400px] md:max-w-none mx-auto md:mx-0">
            <div className="absolute inset-x-[-8%] top-[4%] bottom-0 bg-[radial-gradient(closest-side,rgba(239,168,49,0.22),rgba(239,168,49,0)_72%)] pointer-events-none" />
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="/images/hero/banner.jpg"
                alt="JB Brothers manufacturing facility"
                fill
                sizes="(max-width: 768px) 84vw, 50vw"
                className="object-cover"
                style={{ filter: "grayscale(1) contrast(1.12) brightness(1.08)" }}
              />
              {/* Dot texture overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(circle at center, transparent 0.7px, rgba(0,0,0,0.5) 1.1px)",
                  backgroundSize: "3px 3px",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--base)]" style={{ opacity: 0.6 }} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
