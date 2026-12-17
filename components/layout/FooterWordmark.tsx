"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";

const WORD = "JB";
const BANDS = 7;
// Each horizontal band starts thrown out to one side (alternating), by a different amount.
// Values are fractions of the wordmark's own width; the word is narrow, so they are scaled up.
const THROW = [-0.55, 0.42, -0.3, 0.62, -0.46, 0.34, -0.6];
const THROW_SCALE = 2.2;

/**
 * Giant centred "JB" wordmark for the footer.
 *
 * The word is cut into horizontal bands that start pushed out to alternating sides
 * with small gaps between them. As the footer scrolls into view (scrubbed to the
 * scroll position) the bands slide back into alignment and the gaps close, and the
 * crisp word takes over. The footer's link columns then fade up in a stagger.
 */
export default function FooterWordmark({ tagline }: { tagline: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const footer = el.closest("footer");
      const real = el.querySelector<HTMLElement>("[data-real]");
      const holder = el.querySelector<HTMLElement>("[data-slices]");
      const slices = el.querySelectorAll<HTMLElement>("[data-slice]");
      const items = footer ? footer.querySelectorAll("[data-foot-item]") : [];
      const line = el.querySelector("[data-line]");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !real || !holder) return;

      // Swap the crisp word for the slices (they sit exactly on top of it).
      real.style.opacity = "0";
      holder.style.visibility = "visible";

      const top = () => el.getBoundingClientRect().top + window.scrollY;

      const tl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        scrollTrigger: {
          trigger: el,
          start: () => top() - window.innerHeight * 0.92,
          // finish by the time the page can no longer scroll, even in tall viewports
          end: () => Math.min(top() - window.innerHeight * 0.18, ScrollTrigger.maxScroll(window)),
          invalidateOnRefresh: true,
          scrub: 0.8,
          onUpdate: (self) => {
            const done = self.progress >= 0.995;
            real.style.opacity = done ? "1" : "0";
            holder.style.visibility = done ? "hidden" : "visible";
          },
        },
      });

      slices.forEach((s, i) => {
        tl.fromTo(s, { xPercent: THROW[i % THROW.length] * 100 * THROW_SCALE }, { xPercent: 0, duration: 0.62 }, i * 0.06);
      });
      tl.fromTo(holder, { "--g": "1.6%" }, { "--g": "0%", ease: "power2.in", duration: 0.7 }, 0.3);

      if (line) {
        gsap.from(line, {
          y: 24,
          autoAlpha: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
      }
      if (items.length) {
        gsap.from(items, {
          y: 30,
          autoAlpha: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: items[0], start: "top 92%", once: true },
        });
      }
    },
    { scope: root }
  );

  return (
    <div ref={root} className="text-center">
      <h2
        aria-label={WORD}
        className="relative mx-auto inline-block font-extrabold uppercase leading-[0.82] tracking-[-0.04em]"
        style={{
          fontSize: "clamp(6rem, 2rem + 22vw, 28rem)",
          color: "#1C1C1C",
          // negative tracking trails after the last glyph; nudge so the word sits optically centred
          transform: "translateX(-0.02em)",
        }}
      >
        <span data-real aria-hidden="true" className="block" style={{ paddingBottom: "0.04em" }}>
          {WORD}
        </span>

        <span
          data-slices
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ visibility: "hidden", ["--g" as string]: "1.6%" }}
        >
          {Array.from({ length: BANDS }, (_, i) => (
            <span
              key={i}
              data-slice
              className="absolute inset-0 block"
              style={{
                paddingBottom: "0.04em",
                clipPath: `inset(calc(${(i * 100) / BANDS}% + var(--g)) 0 calc(${((BANDS - 1 - i) * 100) / BANDS}% + var(--g)) 0)`,
                willChange: "transform",
              }}
            >
              {WORD}
            </span>
          ))}
        </span>
      </h2>

      <p
        data-line
        className="mx-auto mt-[clamp(10px,2vw,22px)] max-w-[34ch] font-semibold tracking-[-0.03em] sm:max-w-none"
        style={{ fontSize: "clamp(1rem, 0.8rem + 1.2vw, 2.1rem)" }}
      >
        {tagline}
      </p>
    </div>
  );
}
