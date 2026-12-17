"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import AnimatedHeading from "@/components/animations/AnimatedHeading";
import { company } from "@/data/company";

const { leadership } = company;

export default function LeadershipSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set("[data-fade], [data-mark]", { opacity: 1, y: 0 });
        return;
      }

      const rule = root.current.querySelector("[data-rule]");
      const mark = root.current.querySelector("[data-mark]");
      const fades = root.current.querySelectorAll("[data-fade]");

      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 78%", once: true } })
        .fromTo(mark, { opacity: 0, scale: 0.7, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "back.out(1.6)" })
        .fromTo(rule, { scaleY: 0 }, { scaleY: 1, duration: 0.9, ease: "power2.out" }, "-=0.45")
        .fromTo(
          fades,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.14, ease: "power3.out" },
          "-=0.6"
        );
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden"
      id="leadership"
      style={{
        padding: "var(--space-section) var(--gutter)",
        background: "var(--paper)",
        color: "var(--paper-ink)",
      }}
    >
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] gap-10 lg:gap-20">
        <div>
          <p
            data-fade
            className="mb-[18px]"
            style={{
              opacity: 0,
              fontFamily: "var(--font-mono, ui-monospace, monospace)",
              fontSize: "0.8rem",
              fontWeight: 500,
              letterSpacing: "0.01em",
              color: "var(--paper-grey)",
            }}
          >
            {leadership.eyebrow}
          </p>
          <AnimatedHeading
            style={{
              fontSize: "var(--text-display)",
              lineHeight: 0.95,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              maxWidth: "11ch",
              color: "var(--paper-ink)",
            }}
          >
            {leadership.heading}
          </AnimatedHeading>
        </div>

        <div className="relative flex gap-7 md:gap-10">
          <div className="flex shrink-0 flex-col items-center" aria-hidden="true">
            <span
              data-mark
              className="block font-bold leading-none text-[var(--color-hero)]"
              style={{ opacity: 0, fontSize: "clamp(3.5rem, 2rem + 4vw, 6rem)" }}
            >
              &ldquo;
            </span>
            <div
              data-rule
              className="w-[2px] flex-1 origin-top bg-[var(--paper-rule)]"
              style={{ transform: "scaleY(0)", minHeight: "3rem" }}
            />
          </div>

          <div className="grid gap-6 pt-4">
            {leadership.paragraphs.map((text, i) => (
              <p
                key={i}
                data-fade
                style={{
                  opacity: 0,
                  maxWidth: "62ch",
                  fontSize: i === 0 ? "clamp(1.2rem, 1rem + 0.7vw, 1.6rem)" : "1.0625rem",
                  lineHeight: i === 0 ? 1.4 : 1.6,
                  letterSpacing: i === 0 ? "-0.015em" : 0,
                  color: i === 0 ? "var(--paper-ink)" : "rgba(28, 28, 28, 0.7)",
                }}
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
