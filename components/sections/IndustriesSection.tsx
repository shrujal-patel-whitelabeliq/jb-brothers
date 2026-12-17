"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import Reveal from "@/components/animations/Reveal";
import AnimatedHeading from "@/components/animations/AnimatedHeading";
import { company } from "@/data/company";

const icons: Record<string, string[]> = {
  food: [
    "M24 44V12",
    "M24 18c-5 0-8-3-8-8 5 0 8 3 8 8z",
    "M24 18c5 0 8-3 8-8-5 0-8 3-8 8z",
    "M24 28c-5 0-8-3-8-8 5 0 8 3 8 8z",
    "M24 28c5 0 8-3 8-8-5 0-8 3-8 8z",
    "M24 38c-5 0-8-3-8-8 5 0 8 3 8 8z",
    "M24 38c5 0 8-3 8-8-5 0-8 3-8 8z",
  ],
  textile: [
    "M12 6h24v6H12z",
    "M12 36h24v6H12z",
    "M17 12h14v24H17z",
    "M17 18l14 4",
    "M17 24l14 4",
    "M17 30l14 4",
    "M31 22c6 0 8 4 8 8",
  ],
  fabrication: [
    "M36 24a12 12 0 1 1-24 0 12 12 0 0 1 24 0z",
    "M30 24a6 6 0 1 1-12 0 6 6 0 0 1 12 0z",
    "M36 24h5",
    "M32.5 32.5L36 36",
    "M24 36v5",
    "M15.5 32.5L12 36",
    "M12 24H7",
    "M15.5 15.5L12 12",
    "M24 12V7",
    "M32.5 15.5L36 12",
  ],
  chemical: [
    "M19 6h10",
    "M21 6v12L9 38a3 3 0 0 0 3 5h24a3 3 0 0 0 3-5L27 18V6",
    "M13 32h22",
    "M22 26.5h.01",
    "M27 23h.01",
  ],
};

function Icon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="64"
      height="64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name].map((d, i) => (
        <path key={i} d={d} pathLength={1} />
      ))}
    </svg>
  );
}

export default function IndustriesSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-ind-card]", root.current);
      const grid = root.current.querySelector("[data-grid]");
      const paths = root.current.querySelectorAll("[data-icon] path");

      gsap.set(paths, { strokeDasharray: "1 2", strokeDashoffset: 1 });
      gsap.set(cards, { opacity: 0, y: 60 });

      gsap
        .timeline({ scrollTrigger: { trigger: grid, start: "top 82%", once: true } })
        .to(cards, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" })
        .to(
          paths,
          { strokeDashoffset: 0, duration: 1.1, stagger: 0.04, ease: "power2.inOut" },
          0.2
        );

      const cleanups = cards.map((card) => {
        const fill = card.querySelector("[data-fill]");
        const icon = card.querySelector("[data-icon]");
        const strong = card.querySelectorAll("[data-t]");
        const muted = card.querySelectorAll("[data-m]");
        const arrow = card.querySelector("[data-arrow]");

        const tl = gsap
          .timeline({ paused: true, defaults: { duration: 0.5, ease: "power3.out" } })
          .to(card, { y: -8 }, 0)
          .to(fill, { scaleY: 1 }, 0)
          .to(strong, { color: "#ffffff" }, 0)
          .to(muted, { color: "rgba(255,255,255,0.72)" }, 0)
          .to(icon, { color: "#EFA831", rotate: -6, scale: 1.12 }, 0)
          .to(arrow, { x: 6, opacity: 1 }, 0);

        const on = () => tl.play();
        const off = () => tl.reverse();
        card.addEventListener("mouseenter", on);
        card.addEventListener("mouseleave", off);
        return () => {
          card.removeEventListener("mouseenter", on);
          card.removeEventListener("mouseleave", off);
        };
      });

      return () => cleanups.forEach((fn) => fn());
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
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
          <AnimatedHeading
            style={{
              fontSize: "var(--text-display)",
              lineHeight: 0.95,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              color: "var(--paper-ink)",
            }}
          >
            Solutions Across Industries
          </AnimatedHeading>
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

        <div data-grid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-16">
          {company.industries.map((industry, i) => (
            <div
              key={industry.name}
              data-ind-card
              className="relative isolate overflow-hidden flex flex-col justify-between min-h-[22rem] p-7 border border-[var(--paper-rule)]"
            >
              <div
                data-fill
                className="absolute inset-0 -z-10 origin-bottom"
                style={{ background: "var(--base)", transform: "scaleY(0)" }}
              />
              <div className="flex items-start justify-between">
                <div data-icon className="text-[var(--paper-ink)]">
                  <Icon name={industry.icon} />
                </div>
                <span
                  data-m
                  style={{
                    fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    fontSize: "0.8rem",
                    color: "var(--paper-grey)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-12">
                <h3
                  data-t
                  className="mb-3"
                  style={{
                    fontSize: "clamp(1.4rem, 1.1rem + 0.9vw, 1.75rem)",
                    fontWeight: 650,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.1,
                    color: "var(--paper-ink)",
                  }}
                >
                  {industry.name}
                </h3>
                <p
                  data-m
                  style={{
                    maxWidth: "34ch",
                    fontSize: "0.9375rem",
                    lineHeight: 1.5,
                    color: "rgba(28, 28, 28, 0.66)",
                  }}
                >
                  {industry.description}
                </p>
                <svg
                  data-arrow
                  className="mt-6 text-[var(--color-hero)]"
                  style={{ opacity: 0.4 }}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
