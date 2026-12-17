"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";
import Reveal from "@/components/animations/Reveal";
import AnimatedHeading from "@/components/animations/AnimatedHeading";
import { company } from "@/data/company";

const DIM = 0.25;

export default function WhyChooseUsSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
      const items = gsap.utils.toArray<HTMLElement>("[data-ind]", root.current);
      const counter = root.current.querySelector<HTMLElement>("[data-counter]");
      const bar = root.current.querySelector<HTMLElement>("[data-bar]");
      const list = root.current.querySelector<HTMLElement>("[data-cards]");
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        gsap.set(cards, { opacity: DIM, scale: 0.96 });
        gsap.set(cards.map((c) => c.querySelector("[data-line]")), { scaleX: 0 });

        const setActive = (i: number) => {
          cards.forEach((card, j) => {
            const on = j === i;
            gsap.to(card, {
              opacity: on ? 1 : DIM,
              scale: on ? 1 : 0.96,
              duration: 0.5,
              ease: "power2.out",
              overwrite: "auto",
            });
            gsap.to(card.querySelector("[data-line]"), {
              scaleX: on ? 1 : 0,
              duration: on ? 0.8 : 0.3,
              ease: "power2.out",
              overwrite: "auto",
            });
          });
          items.forEach((item, j) => {
            gsap.to(item, {
              opacity: j === i ? 1 : 0.35,
              x: j === i ? 12 : 0,
              duration: 0.4,
              overwrite: "auto",
            });
          });
          if (counter) counter.textContent = String(i + 1).padStart(2, "0");
        };

        setActive(0);

        cards.forEach((card, i) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 65%",
            end: "bottom 65%",
            onToggle: (self) => self.isActive && setActive(i),
          });
        });

        if (bar && list) {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: list, start: "top 65%", end: "bottom 65%", scrub: true },
            }
          );
        }
      });

      mm.add("(max-width: 767px)", () => {
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: { trigger: card, start: "top 88%", once: true },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="relative"
      id="why-choose-us"
      style={{
        padding: "var(--space-section) var(--gutter)",
        background: "var(--paper)",
        color: "var(--paper-ink)",
      }}
    >
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 lg:gap-20">
        <div className="md:sticky md:top-28 md:self-start">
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
              Why Choose Us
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
              Our Strengths
            </AnimatedHeading>
            <p
              className="mt-6"
              style={{
                maxWidth: "42ch",
                fontSize: "1.0625rem",
                lineHeight: 1.55,
                color: "rgba(28, 28, 28, 0.76)",
              }}
            >
              With over seven decades of manufacturing excellence, JB Brothers delivers unmatched quality and precision in every machine we build.
            </p>
          </Reveal>

          <div className="hidden md:block mt-12">
            <div
              className="flex items-baseline gap-2 mb-4"
              style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)", fontSize: "0.8rem" }}
            >
              <span data-counter className="text-[1.5rem] font-semibold">01</span>
              <span style={{ color: "var(--paper-grey)" }}>
                / {String(company.strengths.length).padStart(2, "0")}
              </span>
            </div>
            <div className="h-[2px] w-full max-w-[320px] bg-[var(--paper-rule)]">
              <div data-bar className="h-full origin-left bg-[var(--color-hero)]" style={{ transform: "scaleX(0)" }} />
            </div>
            <ul className="mt-6 grid gap-2 list-none p-0">
              {company.strengths.map((s) => (
                <li
                  key={s.title}
                  data-ind
                  className="font-semibold"
                  style={{ fontSize: "0.9375rem", opacity: 0.35 }}
                >
                  {s.title}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-cards className="grid gap-6">
          {company.strengths.map((strength, i) => (
            <article
              key={strength.title}
              data-card
              className="flex flex-col justify-between p-7 md:p-12 md:min-h-[62svh]"
              style={{ background: "var(--base)", color: "#fff" }}
            >
              <span
                className="font-bold leading-none text-[var(--color-hero)]"
                style={{ fontSize: "clamp(4rem, 2rem + 6vw, 9rem)", letterSpacing: "-0.05em" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="mt-10">
                <div
                  data-line
                  className="h-[3px] w-16 mb-6 origin-left bg-[var(--color-hero)]"
                />
                <h3
                  className="mb-4"
                  style={{
                    fontSize: "clamp(1.75rem, 1.2rem + 1.6vw, 2.75rem)",
                    fontWeight: 650,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.05,
                  }}
                >
                  {strength.title}
                </h3>
                <p style={{ maxWidth: "42ch", lineHeight: 1.55, color: "rgba(255,255,255,0.72)" }}>
                  {strength.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
