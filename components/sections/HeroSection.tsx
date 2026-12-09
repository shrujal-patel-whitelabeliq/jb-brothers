"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";

function HeroRoller({ text }: { text: string }) {
  return (
    <span className="roller-wrap">
      {text.split("").map((char, i) =>
        char === " " ? (
          <span key={i} className="roller-ch roller-sp" />
        ) : (
          <span key={i} className="roller-ch" style={{ "--i": i } as React.CSSProperties}>
            <i data-c={char}>{char}</i>
          </span>
        )
      )}
    </span>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bar1Ref = useRef<HTMLSpanElement>(null);
  const bar2Ref = useRef<HTMLSpanElement>(null);
  const bar3Ref = useRef<HTMLSpanElement>(null);
  const bar4Ref = useRef<HTMLSpanElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.3,
      });

      tl.fromTo(
        [bar1Ref.current, bar2Ref.current],
        { scaleX: 0 },
        { scaleX: 1, duration: 1, stagger: 0.12, ease: "power2.out" }
      )
        .fromTo(
          [bar3Ref.current, bar4Ref.current],
          { scaleX: 0 },
          { scaleX: 1, duration: 1, stagger: 0.12, ease: "power2.out" },
          "-=0.8"
        )
        .fromTo(
          headingRef.current?.querySelectorAll(".hero-line") ?? [],
          { y: "110%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .fromTo(
          headingRef.current?.querySelector(".hero-tag") ?? [],
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.4"
        )
        .fromTo(
          copyRef.current?.querySelector(".hero-sub") ?? [],
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          actionsRef.current?.children
            ? Array.from(actionsRef.current.children)
            : [],
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          "-=0.4"
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative isolate grid grid-rows-[auto_1fr] min-h-screen overflow-hidden"
      style={{
        padding:
          "clamp(110px, 17vh, 170px) var(--gutter, clamp(16px, 4vw, 40px)) clamp(24px, 5.5vh, 60px)",
        background: "var(--color-hero)",
        color: "var(--color-hero-ink)",
      }}
      aria-label="Hero"
    >
      {/* Decorative bars — left side */}
      <span
        ref={bar1Ref}
        className="absolute z-0 block"
        style={{
          left: 0,
          top: "21.5%",
          width: "15.5%",
          height: "6.1%",
          background: "var(--color-hero-ink)",
          transformOrigin: "0 50%",
          transform: "scaleX(0)",
        }}
        aria-hidden="true"
      />
      <span
        ref={bar2Ref}
        className="absolute z-0 block"
        style={{
          left: 0,
          top: "32.6%",
          width: "21%",
          height: "6.8%",
          background: "var(--color-hero-ink)",
          transformOrigin: "0 50%",
          transform: "scaleX(0)",
        }}
        aria-hidden="true"
      />
      {/* Decorative bars — right side */}
      <span
        ref={bar3Ref}
        className="absolute z-0 block"
        style={{
          right: 0,
          top: "79.7%",
          width: "17.3%",
          height: "6%",
          background: "var(--color-hero-ink)",
          transformOrigin: "100% 50%",
          transform: "scaleX(0)",
        }}
        aria-hidden="true"
      />
      <span
        ref={bar4Ref}
        className="absolute z-0 block"
        style={{
          right: 0,
          top: "88.2%",
          width: "7.1%",
          height: "6%",
          background: "var(--color-hero-ink)",
          transformOrigin: "100% 50%",
          transform: "scaleX(0)",
        }}
        aria-hidden="true"
      />

      {/* Top section: description + CTAs, right-aligned */}
      <div
        ref={copyRef}
        className="relative z-[1] justify-self-end text-right max-w-full"
        style={{ width: "min(32rem, 100%)" }}
      >
        <p
          className="hero-sub"
          style={{
            fontSize: "clamp(1.1rem, 0.7rem + 1.15vw, 1.75rem)",
            lineHeight: 1.4,
            color: "var(--color-hero-ink)",
            opacity: 0,
          }}
        >
          Engineered for the food processing, spice, and pharmaceutical
          industries. Trusted by India&rsquo;s leading manufacturers for
          reliable, high-performance sterilization systems.
        </p>

        <div
          ref={actionsRef}
          className="flex flex-wrap items-center justify-end gap-3.5"
          style={{ marginTop: "clamp(22px, 3vw, 36px)" }}
        >
          <Link
            href="#products"
            className="cta cta-solid"
            style={{ opacity: 0 }}
          >
            <span className="cta-fill" />
            <HeroRoller text="Explore Products" />
            <svg
              className="cta-arrow"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>

          <Link
            href="#contact"
            className="cta cta-ghost"
            style={{ opacity: 0 }}
          >
            <span className="cta-fill" />
            <HeroRoller text="Contact Us" />
            <svg
              className="cta-arrow"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Bottom section: massive headline */}
      <div
        ref={headingRef}
        className="relative z-[1] self-end"
        style={{ marginTop: "clamp(28px, 6vh, 64px)" }}
      >
        <h1
          className="font-bold uppercase"
          style={{
            fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif",
            fontSize: "clamp(3rem, 0.5rem + 8.3vw, 11.5rem)",
            lineHeight: 0.9,
            letterSpacing: "-0.012em",
            color: "var(--color-hero-ink)",
          }}
        >
          <span className="hero-line block overflow-hidden" style={{ opacity: 0 }}>
            Precision Steam
          </span>
          <span className="hero-line block overflow-hidden" style={{ opacity: 0 }}>
            Sterilization
          </span>
        </h1>

        <span
          className="hero-tag block font-bold"
          style={{
            marginTop: "clamp(10px, 1.4vw, 20px)",
            fontSize: "clamp(1.05rem, 0.6rem + 1.55vw, 2.1rem)",
            lineHeight: 1.2,
            letterSpacing: 0,
            opacity: 0,
          }}
        >
          Since 1945 &mdash; JB Brothers, Ahmedabad
        </span>
      </div>
    </section>
  );
}
