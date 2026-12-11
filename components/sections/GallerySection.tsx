"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";

const slides = [
  { name: "Semi-Continuous Sterilizer", image: "/images/products/semi-continuous-sterilizer.jpg" },
  { name: "Batch Sterilizer", image: "/images/products/batch-sterilizer.jpg" },
  { name: "Continuous Sterilizer", image: "/images/products/continuous-sterilizer.jpg" },
  { name: "Retort Sterilizer", image: "/images/products/retort-sterilizer.jpg" },
  { name: "ETO Sterilizer", image: "/images/products/eto-sterilizer.jpg" },
  { name: "Vacuum Dryer", image: "/images/products/vacuum-dryer.jpg" },
  { name: "Ribbon Blender", image: "/images/products/ribbon-blender.jpg" },
  { name: "Cone Mixture", image: "/images/products/cone-mixture.jpg" },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const isAnimating = useRef(false);

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating.current || index === current) return;
      isAnimating.current = true;

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimating.current = false;
        },
      });

      tl.to("[data-slide-active]", {
        opacity: 0,
        scale: 1.05,
        duration: 0.5,
        ease: "power2.in",
        onComplete: () => setCurrent(index),
      }).fromTo(
        "[data-slide-active]",
        { opacity: 0, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }
      );
    },
    [current]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length);
  }, [current, goTo]);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const slide = slides[current];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      id="gallery"
      style={{
        minHeight: "100svh",
        background: "var(--base)",
        color: "#ffffff",
      }}
    >
      {/* Full-screen slide */}
      <div data-slide-active className="absolute inset-0">
        <Image
          src={slide.image}
          alt=""
          fill
          sizes="25vw"
          className="object-cover scale-110 blur-2xl opacity-60"
          aria-hidden="true"
        />
        <Image
          src={slide.image}
          alt={slide.name}
          fill
          sizes="100vw"
          quality={90}
          className="object-contain"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background: "rgba(239, 168, 49, 0.12)",
            mixBlendMode: "multiply",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/40 to-transparent" />
      </div>

      <div
        className="relative z-[2] flex flex-col justify-between min-h-[100svh]"
        style={{ padding: "var(--gutter)" }}
      >
        <div className="flex items-center justify-between pt-6">
          <p
            style={{
              fontFamily: "var(--font-mono, ui-monospace, monospace)",
              fontSize: "0.8rem",
              color: "rgba(255,255,255,0.6)",
            }}
          >
            Our Products
          </p>
          <p
            style={{
              fontFamily: "var(--font-mono, ui-monospace, monospace)",
              fontSize: "0.8rem",
              color: "rgba(255,255,255,0.6)",
            }}
          >
            {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </p>
        </div>

        <div className="max-w-[1400px] w-full mx-auto pb-8">
          <h2
            className="mb-8"
            style={{
              fontSize: "clamp(3.4rem, 1.2rem + 9.8vw, 12.5rem)",
              lineHeight: 0.9,
              fontWeight: 700,
              letterSpacing: "-0.045em",
            }}
          >
            {slide.name}
          </h2>

          <div className="flex items-center gap-4">
            <button
              onClick={prev}
              className="group flex items-center justify-center w-12 h-12 border border-white/40 hover:border-white hover:bg-white/10 transition-all duration-300"
              aria-label="Previous product"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={next}
              className="group flex items-center justify-center w-12 h-12 border border-white/40 hover:border-white hover:bg-white/10 transition-all duration-300"
              aria-label="Next product"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>

            <div className="hidden sm:flex items-center gap-2 ml-4">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="transition-all duration-300"
                  style={{
                    width: i === current ? 24 : 8,
                    height: 3,
                    background: i === current ? "var(--color-hero)" : "rgba(255,255,255,0.3)",
                  }}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
