"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import Reveal from "@/components/animations/Reveal";
import AnimatedHeading from "@/components/animations/AnimatedHeading";
import StaggerReveal from "@/components/animations/StaggerReveal";

const bars = [
  { label: "Design & Engineering", width: 36, start: 0, bg: "#fdba74" },
  { label: "Fabrication & Machining", width: 55, start: 18, bg: "#f8cf80" },
  { label: "Assembly & Integration", width: 45, start: 36, bg: "#EFA831" },
  { label: "Testing & Commissioning", width: 36, start: 64, bg: "#c98412" },
];

const steps = [
  {
    num: "01",
    title: "Design",
    desc: "Computer-aided design and engineering of custom equipment to precise client specifications.",
  },
  {
    num: "02",
    title: "Fabrication",
    desc: "Precision fabrication using stainless steel and specialized alloys in our 18,500 sq ft facility.",
  },
  {
    num: "03",
    title: "Assembly",
    desc: "Expert assembly and integration of mechanical, electrical, and control systems.",
  },
  {
    num: "04",
    title: "Testing",
    desc: "In-house testing laboratories with computer-aided machinery for quality assurance at every stage.",
  },
];

export default function InfrastructureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!barsRef.current) return;
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      const barEls = barsRef.current.querySelectorAll("[data-bar]");
      gsap.fromTo(
        barEls,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: barsRef.current,
            start: "top 80%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative"
      id="infrastructure"
      style={{
        padding: "var(--space-section) var(--gutter)",
        background: "var(--base)",
        color: "#ffffff",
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
                  color: "rgba(255,255,255,0.6)",
                }}
              >
                Our Process
              </p>
              <AnimatedHeading
                style={{
                  fontSize: "var(--text-display)",
                  lineHeight: 0.95,
                  fontWeight: 700,
                  letterSpacing: "-0.045em",
                  maxWidth: "9ch",
                }}
              >
                Manufacturing Excellence
              </AnimatedHeading>
            </div>
            <div>
              <p
                style={{
                  fontSize: "clamp(1.4rem, 1.1rem + 1vw, 2rem)",
                  fontWeight: 600,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                }}
              >
                From concept to commissioning
              </p>
              <p
                className="mt-3"
                style={{
                  fontSize: "1.0625rem",
                  lineHeight: 1.55,
                  color: "rgba(255,255,255,0.78)",
                }}
              >
                Every machine passes through four rigorous stages in our 38,000 sq ft facility in Ahmedabad.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Gantt bars */}
        <Reveal>
          <div className="relative mt-14" ref={barsRef}>
            {/* Desktop: Gantt chart with grid lines */}
            <div className="hidden sm:block">
              <div className="relative">
                <div className="absolute inset-x-0 top-0 bottom-10 grid grid-cols-11 pointer-events-none" aria-hidden="true">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <i key={i} className="border-l border-dashed border-white/[0.16] last:border-r" />
                  ))}
                </div>
                <div className="relative grid gap-[clamp(10px,1.2vw,16px)] py-[clamp(20px,2.4vw,36px)]">
                  {bars.map((bar) => (
                    <div
                      key={bar.label}
                      data-bar
                      className="flex items-center overflow-hidden whitespace-nowrap origin-left"
                      style={{
                        width: `${bar.width}%`,
                        marginLeft: `${bar.start}%`,
                        height: "clamp(38px, 4.2vw, 58px)",
                        paddingInline: "clamp(10px, 1.4vw, 22px)",
                        background: bar.bg,
                        color: "#1C1C1C",
                        fontSize: "clamp(0.85rem, 0.5rem + 0.75vw, 1.1rem)",
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {bar.label}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-11 h-10 items-center text-center" aria-hidden="true">
                  {Array.from({ length: 11 }).map((_, i) => (
                    <span
                      key={i}
                      style={{
                        fontFamily: "var(--font-mono, ui-monospace, monospace)",
                        fontSize: "0.8rem",
                        color: "rgba(255,255,255,0.32)",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile: stacked full-width bars */}
            <div className="sm:hidden grid gap-3 py-6">
              {bars.map((bar) => (
                <div
                  key={bar.label}
                  data-bar
                  className="flex items-center origin-left"
                  style={{
                    height: "48px",
                    paddingInline: "16px",
                    background: bar.bg,
                    color: "#1C1C1C",
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {bar.label}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Steps */}
        <StaggerReveal
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[clamp(24px,3vw,48px)] mt-[clamp(48px,6vw,80px)]"
          stagger={0.1}
        >
          {steps.map((step) => (
            <div
              key={step.num}
              className="pt-5 border-t border-white/[0.18]"
              style={{ opacity: 0 }}
            >
              <h3
                className="mb-3"
                style={{
                  fontSize: "clamp(1.5rem, 1.1rem + 1.2vw, 2.25rem)",
                  fontWeight: 650,
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  maxWidth: "34ch",
                  lineHeight: 1.55,
                  color: "rgba(255,255,255,0.64)",
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
