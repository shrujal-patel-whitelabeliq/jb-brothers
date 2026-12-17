"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import Reveal from "@/components/animations/Reveal";
import AnimatedHeading from "@/components/animations/AnimatedHeading";
import {
  featuredProducts,
  getProductsByCategory,
  productCategories,
  products,
  type Product,
} from "@/data/products";

const MONO = "var(--font-mono, ui-monospace, monospace)";
const STACK_TOP = 96;
const STACK_STEP = 20;

const categoryIcons: Record<string, string[]> = {
  "steam-sterilizers": [
    "M6 18h36v18H6z",
    "M16 12c-2-2 2-4 0-6",
    "M24 12c-2-2 2-4 0-6",
    "M32 12c-2-2 2-4 0-6",
    "M14 36v6",
    "M34 36v6",
  ],
  "sterilization-fumigation": [
    "M24 5l15 6v11c0 10-7 17-15 20C16 39 9 32 9 22V11z",
    "M17 24l5 5 9-10",
  ],
  "mixing-blending": [
    "M6 20h36v8a10 10 0 0 1-10 10H16A10 10 0 0 1 6 28z",
    "M12 28h24",
    "M24 20V10",
    "M20 10h8",
  ],
  dryers: [
    "M8 8h32v32H8z",
    "M14 20c3-3 5 3 8 0s5 3 8 0",
    "M14 30c3-3 5 3 8 0s5 3 8 0",
  ],
  "food-processing": [
    "M10 20h28v14a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6z",
    "M8 20h32",
    "M10 26H5",
    "M38 26h5",
    "M19 14c-2-2 2-4 0-6",
    "M28 14c-2-2 2-4 0-6",
  ],
  "material-handling": [
    "M18 14h12v12H18z",
    "M10 30h28",
    "M10 40h28",
    "M10 30a5 5 0 0 0 0 10",
    "M38 30a5 5 0 0 1 0 10",
  ],
};

function CategoryIcon({ slug }: { slug: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="56"
      height="56"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {(categoryIcons[slug] ?? []).map((d, i) => (
        <path key={i} d={d} pathLength={1} />
      ))}
    </svg>
  );
}

function Star() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0 text-[var(--color-hero)]">
      <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" />
    </svg>
  );
}

function FeaturedCard({ product, index }: { product: Product; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <div
      data-wrap
      className="relative mb-6 lg:mb-[14vh] last:mb-0"
      style={{ position: "sticky", top: STACK_TOP + index * STACK_STEP }}
    >
      <Link
        href={product.href}
        data-card
        className="group relative grid lg:grid-cols-2 overflow-hidden border border-white/[0.14] bg-[var(--color-bg-secondary)]"
        style={{ transformOrigin: "50% 0%" }}
      >
        <div className="relative flex flex-col justify-between p-7 md:p-10 lg:p-14 min-h-[22rem]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-2 select-none font-bold leading-none"
            style={{
              fontSize: "clamp(6rem, 3rem + 9vw, 12rem)",
              letterSpacing: "-0.05em",
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(255,255,255,0.16)",
            }}
          >
            {num}
          </span>

          <div className="relative">
            <p
              className="mb-5 inline-flex items-center gap-2"
              style={{ fontFamily: MONO, fontSize: "0.8rem", color: "rgba(255,255,255,0.72)" }}
            >
              <span className="h-2 w-2 bg-[var(--color-hero)]" />
              {product.category}
            </p>
            <h3
              className="mb-5 transition-colors duration-300 group-hover:text-[var(--color-hero)]"
              style={{
                fontSize: "clamp(1.9rem, 1.2rem + 2.4vw, 3.5rem)",
                fontWeight: 650,
                lineHeight: 1.02,
                letterSpacing: "-0.035em",
                color: "#fff",
                maxWidth: "14ch",
              }}
            >
              {product.name}
            </h3>
            <p style={{ maxWidth: "44ch", lineHeight: 1.55, color: "rgba(255,255,255,0.68)" }} className="line-clamp-4">
              {product.description}
            </p>
            {product.specs && (
              <div className="mt-6 flex flex-wrap gap-2">
                {Object.entries(product.specs)
                  .slice(0, 3)
                  .map(([key, value]) => (
                    <span
                      key={key}
                      className="border border-white/[0.16] px-[10px] py-[6px]"
                      style={{ fontFamily: MONO, fontSize: "0.74rem", color: "rgba(255,255,255,0.78)" }}
                    >
                      {key}: {value}
                    </span>
                  ))}
              </div>
            )}
          </div>

          <div className="relative mt-10 flex items-center gap-4 text-[var(--color-hero)]">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-current transition-all duration-500 group-hover:bg-[var(--color-hero)] group-hover:text-[#141414] group-hover:rotate-[-45deg]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
            <span style={{ fontSize: "0.9375rem", fontWeight: 600 }}>View product details</span>
          </div>
        </div>

        <div
          className="relative aspect-square lg:aspect-auto lg:min-h-[34rem] overflow-hidden"
          style={{ background: "radial-gradient(circle at 50% 45%, #ffffff, #e4e4e4)" }}
        >
          <div data-par className="absolute inset-0">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={90}
              className="object-contain p-6 transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          {["left-4 top-4 border-l-2 border-t-2", "right-4 top-4 border-r-2 border-t-2", "left-4 bottom-4 border-l-2 border-b-2", "right-4 bottom-4 border-r-2 border-b-2"].map((c) => (
            <span key={c} aria-hidden="true" className={`absolute h-8 w-8 border-[var(--color-hero)] ${c}`} />
          ))}
        </div>

        <div data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black opacity-0" />
      </Link>
    </div>
  );
}

export default function ProductsSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const tiles = gsap.utils.toArray<HTMLElement>("[data-cat]", el);
      const paths = el.querySelectorAll("[data-icon] path");
      const grid = el.querySelector("[data-grid]");
      const band = el.querySelector("[data-band]");
      const bandTrack = el.querySelector("[data-band-track]");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        gsap.set(tiles, { opacity: 1 });
        return;
      }

      gsap.set(paths, { strokeDasharray: "1 2", strokeDashoffset: 1 });

      gsap.fromTo(
        bandTrack,
        { xPercent: 0 },
        {
          xPercent: -25,
          ease: "none",
          scrollTrigger: { trigger: band, start: "top bottom", end: "bottom top", scrub: 0.6 },
        }
      );

      const wraps = gsap.utils.toArray<HTMLElement>("[data-wrap]", el);
      wraps.forEach((wrap) => {
        gsap.fromTo(
          wrap.querySelector("[data-par]"),
          { scale: 1.18 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: wrap, start: "top bottom", end: "top 35%", scrub: true } }
        );
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (min-height: 700px)", () => {
        wraps.slice(0, -1).forEach((wrap, i) => {
          gsap.to(wrap.querySelector("[data-card]"), {
            scale: 0.93,
            ease: "none",
            scrollTrigger: {
              trigger: wraps[i + 1],
              start: "top 90%",
              end: `top ${STACK_TOP + (i + 1) * STACK_STEP + 10}px`,
              scrub: true,
            },
          });
          gsap.to(wrap.querySelector("[data-shade]"), {
            opacity: 0.55,
            ease: "none",
            scrollTrigger: {
              trigger: wraps[i + 1],
              start: "top 90%",
              end: `top ${STACK_TOP + (i + 1) * STACK_STEP + 10}px`,
              scrub: true,
            },
          });
        });
      });

      gsap
        .timeline({ scrollTrigger: { trigger: grid, start: "top 82%", once: true } })
        .fromTo(tiles, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" })
        .to(paths, { strokeDashoffset: 0, duration: 1.1, stagger: 0.03, ease: "power2.inOut" }, 0.2);

      const cleanups = tiles.map((tile) => {
        const tl = gsap
          .timeline({ paused: true, defaults: { duration: 0.5, ease: "power3.out" } })
          .to(tile.querySelector("[data-fill]"), { scaleY: 1 }, 0)
          .to(tile.querySelectorAll("[data-t]"), { color: "#141414" }, 0)
          .to(tile.querySelectorAll("[data-m]"), { color: "rgba(20,20,20,0.72)" }, 0)
          .to(tile.querySelector("[data-icon]"), { color: "#141414", rotate: -6, scale: 1.1 }, 0)
          .to(tile.querySelector("[data-arrow]"), { color: "#141414", rotate: -45, x: 4 }, 0);
        const on = () => tl.play();
        const off = () => tl.reverse();
        tile.addEventListener("mouseenter", on);
        tile.addEventListener("mouseleave", off);
        return () => {
          tile.removeEventListener("mouseenter", on);
          tile.removeEventListener("mouseleave", off);
        };
      });

      return () => {
        mm.revert();
        cleanups.forEach((fn) => fn());
      };
    },
    { scope: root }
  );

  const bandNames = productCategories.map((c) => c.name);
  const bandItems = [...bandNames, ...bandNames, ...bandNames, ...bandNames];

  return (
    <section
      ref={root}
      className="relative"
      id="products"
      style={{
        padding: "var(--space-section) var(--gutter)",
        background: "var(--base)",
        color: "#ffffff",
      }}
    >
      <div className="relative z-[2] max-w-[1400px] mx-auto">
        <Reveal>
          <p
            className="mb-[18px]"
            style={{ fontFamily: MONO, fontSize: "0.8rem", fontWeight: 500, letterSpacing: "0.01em", color: "rgba(255,255,255,0.6)" }}
          >
            Our Products
          </p>
        </Reveal>
        <AnimatedHeading
          style={{ fontSize: "var(--text-display)", lineHeight: 0.95, fontWeight: 700, letterSpacing: "-0.012em", maxWidth: "12ch" }}
        >
          Engineered for Performance
        </AnimatedHeading>
        <Reveal delay={0.2}>
          <p className="mt-7" style={{ maxWidth: "38ch", fontSize: "1.125rem", lineHeight: 1.5, color: "rgba(255,255,255,0.86)" }}>
            Precision-built steam sterilizers and food processing machinery for industries worldwide.
          </p>
        </Reveal>
      </div>

      <div
        data-band
        aria-hidden="true"
        className="relative z-[1] my-[clamp(48px,7vw,96px)] overflow-hidden border-y border-white/[0.14] py-4 md:py-6"
        style={{ marginInline: "calc(var(--gutter) * -1)" }}
      >
        <div data-band-track className="flex w-max items-center gap-8 md:gap-12 whitespace-nowrap">
          {bandItems.map((name, i) => (
            <span key={i} className="flex items-center gap-8 md:gap-12">
              <span
                className="font-bold uppercase"
                style={{
                  fontSize: "clamp(2.25rem, 1rem + 5vw, 5.5rem)",
                  letterSpacing: "-0.02em",
                  color: i % 2 === 0 ? "rgba(255,255,255,0.2)" : "#fff",
                }}
              >
                {name}
              </span>
              <Star />
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-[2] max-w-[1400px] mx-auto">
        <div data-stack>
          {featuredProducts.map((product, i) => (
            <FeaturedCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="mt-[clamp(64px,9vw,128px)]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <AnimatedHeading
              as="h3"
              style={{ fontSize: "var(--text-heading)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}
            >
              All categories
            </AnimatedHeading>
            <p style={{ fontFamily: MONO, fontSize: "0.8rem", color: "rgba(255,255,255,0.6)" }}>
              {String(productCategories.length).padStart(2, "0")} categories &middot; {products.length} products
            </p>
          </div>

          <div data-grid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {productCategories.map((cat, i) => {
              const count = getProductsByCategory(cat.slug).length;
              const wide = i === 0 || i === productCategories.length - 1;
              return (
                <Link
                  key={cat.slug}
                  href={`/products#${cat.slug}`}
                  data-cat
                  className={`group relative isolate overflow-hidden flex min-h-[16rem] flex-col justify-between border border-white/[0.14] p-6 md:p-8 ${wide ? "lg:col-span-2" : ""}`}
                  style={{ opacity: 0 }}
                >
                  <div
                    data-fill
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 origin-bottom bg-[var(--color-hero)]"
                    style={{ transform: "scaleY(0)" }}
                  />
                  <div className="flex items-start justify-between">
                    <div data-icon className="text-[var(--color-hero)]">
                      <CategoryIcon slug={cat.slug} />
                    </div>
                    <span data-t style={{ fontFamily: MONO, fontSize: "0.8rem", color: "rgba(255,255,255,0.6)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-10">
                    <h4
                      data-t
                      className="mb-2"
                      style={{ fontSize: "clamp(1.4rem, 1.1rem + 1vw, 2rem)", fontWeight: 650, letterSpacing: "-0.025em", lineHeight: 1.08, color: "#fff" }}
                    >
                      {cat.name}
                    </h4>
                    <p data-m className="line-clamp-2" style={{ maxWidth: "46ch", fontSize: "0.9375rem", lineHeight: 1.5, color: "rgba(255,255,255,0.66)" }}>
                      {cat.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between">
                      <span data-m style={{ fontFamily: MONO, fontSize: "0.78rem", color: "rgba(255,255,255,0.66)" }}>
                        {count} {count === 1 ? "product" : "products"}
                      </span>
                      <svg
                        data-arrow
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-white"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
