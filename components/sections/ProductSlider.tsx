"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";
import AnimatedHeading from "@/components/animations/AnimatedHeading";
import { products } from "@/data/products";
import { photoBg } from "@/lib/product-photo";

const AUTOPLAY_SECONDS = 6;
const INK = "#1C1C1C";
const AMBER = "var(--color-hero)";
const MONO = "var(--font-mono, ui-monospace, monospace)";
const total = products.length;

const pad = (n: number) => String(n).padStart(2, "0");

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "next" ? "M5 12h14M13 6l6 6-6 6" : "M19 12H5M11 6l-6 6 6 6"} />
    </svg>
  );
}

export default function ProductSlider() {
  const root = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const dirRef = useRef<1 | -1>(1);
  const firstRun = useRef(true);
  const flags = useRef({ inView: false, hover: false, focus: false });
  const swipe = useRef<number | null>(null);
  const syncRef = useRef<() => void>(() => {});

  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);

  const goTo = useCallback(
    (index: number, dir?: 1 | -1) => {
      if (index === cur) return;
      dirRef.current = dir ?? (index > cur ? 1 : -1);
      setPrev(reduceMotion() ? null : cur);
      setCur(index);
    },
    [cur]
  );
  const next = useCallback(() => goTo((cur + 1) % total, 1), [cur, goTo]);
  const back = useCallback(() => goTo((cur - 1 + total) % total, -1), [cur, goTo]);

  /* ---------- slide transition ---------- */
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (firstRun.current) {
        firstRun.current = false;
        return;
      }
      if (reduceMotion()) return;

      const d = dirRef.current;
      const inEl = el.querySelector("[data-in]");
      const outEl = el.querySelector("[data-out]");
      const inImg = el.querySelector("[data-in] [data-img]");
      const texts = el.querySelectorAll("[data-t]");
      const names = el.querySelectorAll("[data-name]");

      const tl = gsap.timeline({ onComplete: () => setPrev(null) });
      if (inEl) {
        tl.fromTo(
          inEl,
          { clipPath: d > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.95, ease: "power4.inOut" },
          0
        );
      }
      if (inImg) tl.fromTo(inImg, { xPercent: d * 16, scale: 1.18 }, { xPercent: 0, scale: 1, duration: 1.2, ease: "power3.out" }, 0);
      if (outEl) tl.to(outEl, { xPercent: -d * 14, opacity: 0.35, duration: 0.95, ease: "power3.inOut" }, 0);
      tl.fromTo(names, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "power4.out" }, 0.2);
      tl.fromTo(texts, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, ease: "power3.out" }, 0.3);
    },
    { scope: root, dependencies: [cur] }
  );

  /* ---------- section entrance ---------- */
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const stage = el.querySelector("[data-stage]");
      const fades = el.querySelectorAll("[data-fade]");
      if (reduceMotion()) return;
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 72%", once: true } })
        .fromTo(stage, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power4.out" })
        .fromTo(fades, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, "-=0.7");
    },
    { scope: root }
  );

  /* ---------- autoplay (pauses on hover / focus / off-screen) ---------- */
  useEffect(() => {
    const el = root.current;
    if (!el || reduceMotion()) return;
    const sync = () => {
      const t = tweenRef.current;
      if (!t) return;
      const f = flags.current;
      if (f.inView && !f.hover && !f.focus) t.play();
      else t.pause();
    };
    syncRef.current = sync;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 70%",
      end: "bottom 30%",
      onToggle: (self) => {
        flags.current.inView = self.isActive;
        sync();
      },
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    const bar = progRef.current;
    if (!bar || reduceMotion()) return;
    const t = gsap.fromTo(
      bar,
      { scaleX: 0 },
      { scaleX: 1, duration: AUTOPLAY_SECONDS, ease: "none", paused: true, onComplete: next }
    );
    tweenRef.current = t;
    syncRef.current();
    return () => {
      t.kill();
      tweenRef.current = null;
    };
  }, [next]);

  /* ---------- keep the active thumbnail centred in the rail ---------- */
  useEffect(() => {
    const rail = railRef.current;
    const btn = rail?.children[cur] as HTMLElement | undefined;
    if (!rail || !btn) return;
    rail.scrollTo({
      left: btn.offsetLeft - (rail.clientWidth - btn.clientWidth) / 2,
      behavior: reduceMotion() ? "auto" : "smooth",
    });
  }, [cur]);

  const product = products[cur];
  const specs = Object.entries(product.specs ?? {}).slice(0, 3);
  const layers = prev !== null && prev !== cur ? [prev, cur] : [cur];

  return (
    <section
      ref={root}
      id="product-slider"
      className="relative overflow-hidden"
      style={{ background: "var(--paper)", color: INK, padding: "var(--space-section) var(--gutter)" }}
      aria-roledescription="carousel"
      aria-label="Product range"
      onMouseEnter={() => {
        flags.current.hover = true;
        syncRef.current();
      }}
      onMouseLeave={() => {
        flags.current.hover = false;
        syncRef.current();
      }}
      onFocus={() => {
        flags.current.focus = true;
        syncRef.current();
      }}
      onBlur={() => {
        flags.current.focus = false;
        syncRef.current();
      }}
    >
      {/* soft amber wash behind the stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[15%] top-[8%] h-[70%] w-[60%]"
        style={{ background: "radial-gradient(closest-side, rgba(239,168,49,0.16), rgba(239,168,49,0))" }}
      />

      <div className="relative mx-auto max-w-[1320px]">
        {/* header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-6 sm:mb-14">
          <div>
            <p
              data-fade
              className="mb-5 flex items-center gap-3 text-[0.78rem] uppercase tracking-[0.18em]"
              style={{ fontFamily: MONO, color: "rgba(28,28,28,0.6)" }}
            >
              <span aria-hidden="true" className="inline-block h-px w-10" style={{ background: AMBER }} />
              Product range
            </p>
            <AnimatedHeading
              as="h2"
              style={{ fontSize: "var(--text-display)", lineHeight: 0.95, fontWeight: 700, letterSpacing: "-0.04em" }}
            >
              Explore the Range
            </AnimatedHeading>
          </div>

          <div data-fade className="flex items-center gap-3">
            <button
              type="button"
              onClick={back}
              aria-label="Previous product"
              className="flex h-12 w-12 items-center justify-center border transition-colors duration-300 hover:bg-[#1C1C1C] hover:text-[#EFA831]"
              style={{ borderColor: INK }}
            >
              <Arrow dir="prev" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next product"
              className="flex h-12 w-12 items-center justify-center border transition-colors duration-300 hover:bg-[#1C1C1C] hover:text-[#EFA831]"
              style={{ borderColor: INK, background: INK, color: AMBER }}
            >
              <Arrow dir="next" />
            </button>
          </div>
        </div>

        {/* body */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* stage */}
          <div className="relative order-1 lg:order-2 lg:col-span-7">
            <span aria-hidden="true" className="pointer-events-none absolute -left-2 -top-2 z-[4] h-7 w-7 border-l-2 border-t-2 sm:-left-3 sm:-top-3 sm:h-9 sm:w-9" style={{ borderColor: AMBER }} />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 z-[4] h-7 w-7 border-b-2 border-r-2 sm:-bottom-3 sm:-right-3 sm:h-9 sm:w-9" style={{ borderColor: AMBER }} />

            <div
              data-stage
              tabIndex={0}
              role="group"
              aria-roledescription="slide"
              aria-label={`${cur + 1} of ${total}: ${product.name}`}
              className="relative aspect-[4/3] w-full touch-pan-y overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[#EFA831]"
              style={{ background: photoBg(product.image), boxShadow: "0 30px 60px -30px rgba(28,28,28,0.25)", border: "1px solid rgba(28,28,28,0.08)" }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") next();
                if (e.key === "ArrowLeft") back();
              }}
              onPointerDown={(e) => {
                swipe.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (swipe.current === null) return;
                const dx = e.clientX - swipe.current;
                swipe.current = null;
                if (Math.abs(dx) > 50) (dx < 0 ? next : back)();
              }}
              onPointerCancel={() => {
                swipe.current = null;
              }}
            >
              {layers.map((idx) => {
                const isIn = idx === cur;
                const p = products[idx];
                return (
                  <div
                    key={p.id}
                    {...(isIn ? { "data-in": "" } : { "data-out": "" })}
                    className="absolute inset-0"
                    style={{ zIndex: isIn ? 2 : 1, background: photoBg(p.image) }}
                  >
                    <div data-img className="absolute inset-0">
                      <Image
                        src={p.image}
                        alt={isIn ? p.name : ""}
                        aria-hidden={isIn ? undefined : true}
                        fill
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        quality={90}
                        priority={idx === 0}
                        draggable={false}
                        className="object-contain p-2 sm:p-4"
                      />
                    </div>
                  </div>
                );
              })}

              {/* category tag */}
              <span
                className="absolute left-0 top-0 z-[3] px-4 py-2 text-[0.7rem] uppercase tracking-[0.16em]"
                style={{ background: INK, color: AMBER, fontFamily: MONO }}
              >
                {product.category}
              </span>

              {/* autoplay progress */}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-[3] h-[3px]" style={{ background: "rgba(28,28,28,0.08)" }}>
                <div ref={progRef} className="h-full origin-left" style={{ background: AMBER, transform: "scaleX(0)" }} />
              </div>
            </div>
          </div>

          {/* copy */}
          <div className="order-2 lg:order-1 lg:col-span-5" aria-live="polite">
            <div key={product.id}>
              <div className="flex items-end gap-3 overflow-hidden pb-1">
                <span
                  data-name
                  className="block font-bold leading-[0.85]"
                  style={{ fontSize: "clamp(4.5rem, 2rem + 8vw, 9rem)", letterSpacing: "-0.06em", color: AMBER }}
                >
                  {pad(cur + 1)}
                </span>
                <span
                  data-t
                  className="mb-3 text-sm tabular-nums"
                  style={{ fontFamily: MONO, color: "rgba(28,28,28,0.5)" }}
                >
                  / {pad(total)}
                </span>
              </div>

              <div className="mt-5 overflow-hidden pb-1">
                <h3
                  data-name
                  className="font-bold"
                  style={{ fontSize: "clamp(1.9rem, 1.2rem + 2.6vw, 3.4rem)", lineHeight: 1.02, letterSpacing: "-0.03em" }}
                >
                  {product.name}
                </h3>
              </div>

              <p
                data-t
                className="mt-5 line-clamp-4 max-w-[34rem] text-[1rem] leading-relaxed"
                style={{ color: "rgba(28,28,28,0.72)" }}
              >
                {product.description}
              </p>

              {specs.length > 0 && (
                <dl data-t className="mt-7 max-w-[34rem]">
                  {specs.map(([k, v]) => (
                    <div
                      key={k}
                      className="grid grid-cols-[7rem_1fr] gap-4 border-t py-3 text-sm sm:grid-cols-[8rem_1fr]"
                      style={{ borderColor: "rgba(28,28,28,0.14)" }}
                    >
                      <dt className="uppercase tracking-[0.12em]" style={{ fontFamily: MONO, fontSize: "0.7rem", color: "rgba(28,28,28,0.55)" }}>
                        {k}
                      </dt>
                      <dd className="line-clamp-2 font-medium">{v}</dd>
                    </div>
                  ))}
                  <div className="border-t" style={{ borderColor: "rgba(28,28,28,0.14)" }} />
                </dl>
              )}

              <div data-t className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href={product.href} className="group inline-flex items-center gap-4 font-medium">
                  <span
                    className="flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-500 group-hover:translate-x-1.5"
                    style={{ background: INK, color: AMBER }}
                  >
                    <Arrow dir="next" />
                  </span>
                  <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#1C1C1C]">View product</span>
                </Link>
                <Link
                  href="/products"
                  className="border-b pb-0.5 text-sm font-medium transition-colors hover:border-[#EFA831]"
                  style={{ borderColor: "rgba(28,28,28,0.3)" }}
                >
                  All products
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* thumbnail rail */}
        <div
          ref={railRef}
          data-fade
          className="relative mt-10 flex gap-3 overflow-x-auto pb-3 pt-2 sm:mt-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Choose a product"
        >
          {products.map((p, i) => {
            const active = i === cur;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={p.name}
                onClick={() => goTo(i)}
                className="relative aspect-[4/3] w-[88px] flex-none overflow-hidden transition-all duration-300 sm:w-[112px]"
                style={{
                  background: photoBg(p.image),
                  border: `2px solid ${active ? "#EFA831" : "rgba(28,28,28,0.1)"}`,
                  opacity: active ? 1 : 0.55,
                  transform: active ? "translateY(-4px)" : "none",
                }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.opacity = "0.55";
                }}
              >
                <Image src={p.image} alt="" fill sizes="112px" className="object-contain" draggable={false} />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
