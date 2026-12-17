"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import AnimatedHeading from "@/components/animations/AnimatedHeading";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  description?: string;
  crumbs: Crumb[];
  /** Optional framed photo shown on the right of the banner (large screens). */
  image?: { src: string; background?: string; fit?: "cover" | "contain" };
  /** Oversized faint word drifting behind the banner. Defaults to the title's first word. */
  ghost?: string;
}

const MONO = "var(--font-mono, ui-monospace, monospace)";

export default function PageHero({ title, description, crumbs, image, ghost }: PageHeroProps) {
  const root = useRef<HTMLElement>(null);
  const ghostWord = (ghost ?? title.split(" ")[0]).slice(0, 12);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const bars = el.querySelectorAll("[data-bar]");
      const fades = el.querySelectorAll("[data-fade]");
      const frame = el.querySelector("[data-frame]");
      const img = el.querySelector("[data-img]");
      const brackets = el.querySelectorAll("[data-bracket]");
      const word = el.querySelector("[data-ghost]");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set([...fades, ...brackets], { opacity: 1, y: 0 });
        gsap.set(bars, { scaleX: 1 });
        if (frame) gsap.set(frame, { clipPath: "inset(0% 0% 0% 0%)" });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.1 });
      tl.fromTo(bars, { scaleX: 0 }, { scaleX: 1, duration: 1, stagger: 0.12, ease: "power2.out" }, 0).fromTo(
        fades,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.09 },
        0.15
      );

      if (frame) {
        tl.fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut" }, 0.25)
          .fromTo(img, { scale: 1.35 }, { scale: 1, duration: 1.7 }, 0.25)
          .fromTo(brackets, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.1 }, 1.1);
      }

      if (word) {
        gsap.fromTo(
          word,
          { xPercent: 6 },
          { xPercent: -14, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 } }
        );
      }
      if (img) {
        gsap.to(img, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      }
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="relative isolate overflow-hidden border-b border-white/[0.10]"
      style={{
        padding: "clamp(130px, 20vh, 200px) var(--gutter) clamp(48px, 8vh, 90px)",
        background: "var(--base)",
        color: "#ffffff",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: "radial-gradient(80% 80% at 78% 10%, rgba(239,168,49,0.20), rgba(239,168,49,0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* drifting ghost word */}
      <div
        aria-hidden="true"
        data-ghost
        className="pointer-events-none absolute bottom-[-0.14em] right-0 -z-10 select-none whitespace-nowrap font-bold uppercase leading-none"
        style={{
          fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif",
          fontSize: "clamp(7rem, 3rem + 20vw, 22rem)",
          letterSpacing: "-0.04em",
          color: "rgba(255,255,255,0.04)",
        }}
      >
        {ghostWord}
      </div>

      {/* amber accent bars, right edge */}
      <span
        data-bar
        aria-hidden="true"
        className="absolute right-0 top-[18%] -z-10 hidden origin-right sm:block"
        style={{ width: "clamp(60px, 13vw, 190px)", height: "clamp(14px, 2.4vw, 30px)", background: "var(--color-hero)", transform: "scaleX(0)" }}
      />
      <span
        data-bar
        aria-hidden="true"
        className="absolute right-0 top-[calc(18%+clamp(28px,4.4vw,56px))] -z-10 hidden origin-right sm:block"
        style={{ width: "clamp(30px, 6vw, 90px)", height: "clamp(14px, 2.4vw, 30px)", background: "var(--color-hero)", transform: "scaleX(0)" }}
      />

      <div className="mx-auto grid max-w-[1400px] items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div>
          <nav aria-label="Breadcrumb" data-fade style={{ opacity: 0 }}>
            <ol className="mb-6 flex flex-wrap items-center gap-2" style={{ fontFamily: MONO, fontSize: "0.8rem" }}>
              {crumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="underline-offset-4 hover:underline hover:text-[var(--color-hero)]"
                      style={{ color: "rgba(255,255,255,0.72)" }}
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" style={{ color: "var(--color-hero)" }}>
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <AnimatedHeading
            as="h1"
            className="font-bold uppercase"
            style={{
              fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif",
              fontSize: "var(--text-display)",
              lineHeight: 0.92,
              letterSpacing: "-0.012em",
              maxWidth: "16ch",
            }}
          >
            {title}
          </AnimatedHeading>

          {description && (
            <p
              data-fade
              className="mt-7"
              style={{
                maxWidth: "48ch",
                fontSize: "clamp(1.05rem, 0.8rem + 0.8vw, 1.4rem)",
                lineHeight: 1.45,
                color: "rgba(255,255,255,0.86)",
                opacity: 0,
              }}
            >
              {description}
            </p>
          )}
        </div>

        {image && (
          <div className="relative hidden justify-self-end lg:block" style={{ width: "min(100%, 480px)" }} aria-hidden="true">
            <div className="relative aspect-[4/3] w-full">
              <div
                data-frame
                className="absolute inset-0 overflow-hidden"
                style={{ background: image.background ?? "#2a2a2a", clipPath: "inset(100% 0% 0% 0%)" }}
              >
                <div data-img className="absolute inset-[-6%]">
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    priority
                    sizes="480px"
                    quality={85}
                    className={image.fit === "contain" ? "object-contain p-8" : "object-cover"}
                  />
                </div>
              </div>
              <span data-bracket className="absolute -left-3 -top-3 h-9 w-9 border-l-2 border-t-2" style={{ borderColor: "var(--color-hero)", opacity: 0 }} />
              <span data-bracket className="absolute -bottom-3 -right-3 h-9 w-9 border-b-2 border-r-2" style={{ borderColor: "var(--color-hero)", opacity: 0 }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
