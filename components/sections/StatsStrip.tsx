"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
  /** "plain" prints 1945 as is; "grouped" prints 38,000. */
  format?: "plain" | "grouped";
}

const MONO = "var(--font-mono, ui-monospace, monospace)";
const fmt = (n: number, f: Stat["format"]) => (f === "plain" ? String(Math.round(n)) : Math.round(n).toLocaleString("en-US"));

/** Light strip of big count-up numbers. */
export default function StatsStrip({ eyebrow, stats }: { eyebrow?: string; stats: Stat[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cells = el.querySelectorAll<HTMLElement>("[data-cell]");

      if (!reduce) {
        gsap.from(cells, {
          y: 36,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
        gsap.from(el.querySelectorAll("[data-rule]"), {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
      }

      el.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
        const target = Number(node.dataset.count);
        const f = node.dataset.format as Stat["format"];
        if (reduce) {
          node.textContent = fmt(target, f);
          return;
        }
        const state = { v: 0 };
        gsap.to(state, {
          v: target,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => {
            node.textContent = fmt(state.v, f);
          },
          scrollTrigger: { trigger: node, start: "top 90%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} style={{ background: "var(--paper)", color: "var(--paper-ink)", padding: "clamp(3.5rem, 2rem + 5vw, 6.5rem) var(--gutter)" }}>
      <div className="mx-auto max-w-[1400px]">
        {eyebrow && (
          <p className="mb-8 flex items-center gap-3 text-[0.78rem] uppercase tracking-[0.18em]" style={{ fontFamily: MONO, color: "var(--paper-grey)" }}>
            <span aria-hidden="true" className="inline-block h-px w-10" style={{ background: "var(--color-hero)" }} />
            {eyebrow}
          </p>
        )}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-cell>
              <div data-rule aria-hidden="true" className="mb-5 h-[3px] w-full" style={{ background: "var(--color-hero)" }} />
              <p className="whitespace-nowrap font-bold leading-none" style={{ fontSize: "clamp(2.4rem, 1.4rem + 3.6vw, 4.5rem)", letterSpacing: "-0.045em" }}>
                <span data-count={s.value} data-format={s.format ?? "grouped"}>
                  {fmt(s.value, s.format)}
                </span>
                {s.suffix && (
                  <span className="ml-[0.18em] font-semibold" style={{ color: "var(--color-hero)", fontSize: "0.36em", letterSpacing: "-0.01em" }}>
                    {s.suffix.trim()}
                  </span>
                )}
              </p>
              <p className="mt-3 text-[0.78rem] uppercase tracking-[0.14em]" style={{ fontFamily: MONO, color: "var(--paper-grey)" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
