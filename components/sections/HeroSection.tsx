"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";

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
      if (prefersReducedMotion) {
        const root = sectionRef.current;
        if (root) {
          gsap.set(root.querySelectorAll(".hero-line, .hero-tag, .hero-sub, .hero-actions > *"), { opacity: 1, y: 0 });
          gsap.set([bar1Ref.current, bar2Ref.current, bar3Ref.current, bar4Ref.current], { scaleX: 1 });
        }
        return;
      }

      const root = sectionRef.current!;
      const frame = root.querySelector("[data-frame]");
      const img = root.querySelector("[data-img]");
      const deco = root.querySelectorAll("[data-deco]");
      const badge = root.querySelector("[data-badge]");
      const spin = root.querySelector("[data-spin]");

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
          frame,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut" },
          0.35
        )
        .fromTo(img, { scale: 1.4 }, { scale: 1, duration: 1.8, ease: "power3.out" }, 0.35)
        .fromTo(deco, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 1.1)
        .fromTo(badge, { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.9, ease: "back.out(1.7)" }, 1.2)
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

      // Badge text keeps turning; the picture drifts slower than the page while scrolling away.
      if (spin) gsap.to(spin, { rotate: 360, duration: 16, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
      if (img) {
        gsap.to(img, {
          yPercent: 9,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      }
      if (frame) {
        gsap.to(frame, {
          y: -50,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
        });
      }
      ScrollTrigger.refresh();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative isolate grid grid-rows-[auto_1fr_auto] lg:grid-rows-[auto_1fr] min-h-screen overflow-hidden"
      style={{
        padding:
          "clamp(110px, 17vh, 170px) var(--gutter, clamp(16px, 4vw, 40px)) clamp(24px, 5.5vh, 60px)",
        background: "var(--base)",
        color: "#ffffff",
      }}
      aria-label="Hero"
    >
      {/* Amber glow, keeps the hero distinct from the dark section below */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(90% 70% at 72% 18%, rgba(239,168,49,0.20), rgba(239,168,49,0) 70%)",
        }}
        aria-hidden="true"
      />
      {/* Decorative bars — left side */}
      <span
        ref={bar1Ref}
        className="absolute z-0 hidden sm:block"
        style={{
          left: 0,
          top: "21.5%",
          width: "15.5%",
          height: "6.1%",
          background: "var(--color-hero)",
          transformOrigin: "0 50%",
          transform: "scaleX(0)",
        }}
        aria-hidden="true"
      />
      <span
        ref={bar2Ref}
        className="absolute z-0 hidden sm:block"
        style={{
          left: 0,
          top: "32.6%",
          width: "21%",
          height: "6.8%",
          background: "var(--color-hero)",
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
          background: "var(--color-hero)",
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
          background: "var(--color-hero)",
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
            color: "rgba(255,255,255,0.80)",
            opacity: 0,
          }}
        >
          Engineered for the food processing, spice, and pharmaceutical
          industries. Trusted by India&rsquo;s leading manufacturers for
          reliable, high-performance sterilization systems.
        </p>

        <div
          ref={actionsRef}
          className="hero-actions flex flex-wrap items-center justify-end gap-3.5"
          style={{ marginTop: "clamp(22px, 3vw, 36px)" }}
        >
          <Link
            href="#products"
            className="cta cta-solid cta-light"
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
            className="cta cta-ghost cta-light"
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

      {/* Centre feature: framed spice photo, sits behind the copy */}
      <div
        aria-hidden="true"
        className="hero-panel pointer-events-none relative z-0 my-8 h-[clamp(150px,24vh,230px)] w-[min(64vw,300px)] self-center justify-self-center md:h-[clamp(200px,26vh,300px)] md:w-[min(52vw,420px)] lg:absolute lg:top-[clamp(100px,15vh,150px)] lg:my-0 lg:h-[min(58vh,560px)] lg:w-[min(34vw,460px)] lg:-translate-x-1/2"
      >
        <div data-frame className="absolute inset-0 overflow-hidden bg-[#2a2a2a]" style={{ clipPath: "inset(100% 0% 0% 0%)" }}>
          <div data-img className="absolute inset-[-6%]">
            <Image
              src="/images/hero/banner.jpg"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 34vw, 64vw"
              quality={85}
              className="object-cover"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(28,28,28,0.15) 0%, rgba(28,28,28,0) 35%, rgba(28,28,28,0.75) 100%)",
            }}
          />
          <span
            data-deco
            className="absolute left-0 top-0 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.16em] sm:px-4 sm:py-2 sm:text-[0.7rem]"
            style={{ background: "var(--base)", color: "var(--color-hero)", fontFamily: "var(--font-mono, ui-monospace, monospace)", opacity: 0 }}
          >
            Spices · Herbs · Seeds
          </span>
        </div>

        {/* amber corner brackets */}
        <span data-deco className="absolute -left-2 -top-2 h-7 w-7 border-l-2 border-t-2 sm:-left-3 sm:-top-3 sm:h-9 sm:w-9" style={{ borderColor: "var(--color-hero)", opacity: 0 }} />
        <span data-deco className="absolute -bottom-2 -right-2 h-7 w-7 border-b-2 border-r-2 sm:-bottom-3 sm:-right-3 sm:h-9 sm:w-9" style={{ borderColor: "var(--color-hero)", opacity: 0 }} />

        {/* rotating badge */}
        <div
          data-badge
          className="absolute -bottom-7 -right-5 hidden h-[110px] w-[110px] place-items-center rounded-full sm:grid lg:-right-10 lg:h-[132px] lg:w-[132px]"
          style={{ background: "var(--color-hero)", color: "var(--color-hero-ink)", transform: "scale(0)" }}
        >
          <svg data-spin viewBox="0 0 120 120" className="absolute inset-0 h-full w-full">
            <defs>
              <path id="hero-badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
            </defs>
            <text fontSize="11" fontWeight="700" fill="currentColor" style={{ textTransform: "uppercase" }}>
              <textPath href="#hero-badge-circle" textLength="270" lengthAdjust="spacing">JB Brothers · Since 1945 · </textPath>
            </text>
          </svg>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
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
            fontSize: "var(--text-hero)",
            lineHeight: 0.9,
            letterSpacing: "-0.012em",
            color: "#ffffff",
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
