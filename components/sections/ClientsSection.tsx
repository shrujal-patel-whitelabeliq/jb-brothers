"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import Reveal from "@/components/animations/Reveal";
import AnimatedHeading from "@/components/animations/AnimatedHeading";

const clients = [
  { name: "Bhagwati", logo: "/images/clients/transparent/bhagwati.png" },
  { name: "Dan Organics", logo: "/images/clients/transparent/dan-organics.png" },
  { name: "Geo Fresh", logo: "/images/clients/transparent/geo-fresh.png" },
  { name: "ITC Spices", logo: "/images/clients/transparent/itc-spices.png" },
  { name: "Jayanti", logo: "/images/clients/transparent/jayanti.png" },
  { name: "Kitchen Xpress", logo: "/images/clients/transparent/kitchen-xpress.png" },
  { name: "Paras Spices", logo: "/images/clients/transparent/paras-spices.png" },
  { name: "Plant Lipids", logo: "/images/clients/transparent/plant-lipids.png" },
  { name: "Ramdev", logo: "/images/clients/transparent/ramdev.png" },
  { name: "RC Enterprise", logo: "/images/clients/transparent/rc-enterprise.png" },
  { name: "Satnam Industries", logo: "/images/clients/transparent/satnam-industries.png" },
  { name: "Satvam", logo: "/images/clients/transparent/satvam.png" },
  { name: "Spice Board", logo: "/images/clients/transparent/spiceboard.png" },
  { name: "Suruchi", logo: "/images/clients/transparent/suruchi.png" },
  { name: "Synthite", logo: "/images/clients/transparent/synthite.png" },
];

const rows = [clients.slice(0, 8), clients.slice(8)];

function Logo({ name, logo }: { name: string; logo: string }) {
  return (
    <div className="client-logo relative h-14 w-32 shrink-0 md:h-20 md:w-48">
      <Image
        src={logo}
        alt={name}
        fill
        sizes="(max-width: 768px) 128px, 192px"
        className="object-contain grayscale opacity-70"
      />
    </div>
  );
}

export default function ClientsSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const counter = root.current?.querySelector<HTMLElement>("[data-count]");
      if (counter) {
        const state = { v: 0 };
        gsap.to(state, {
          v: clients.length,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            counter.textContent = String(Math.round(state.v));
          },
          scrollTrigger: { trigger: counter, start: "top 90%", once: true },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, i) => {
        const track = row.querySelector<HTMLElement>("[data-track]");
        if (!track) return;
        const logos = row.querySelectorAll<HTMLElement>(".client-logo");

        gsap.fromTo(
          logos,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.04,
            ease: "power2.out",
            scrollTrigger: { trigger: row, start: "top 90%", once: true },
          }
        );

        const loop = gsap.fromTo(
          track,
          { xPercent: i % 2 === 0 ? 0 : -50 },
          {
            xPercent: i % 2 === 0 ? -50 : 0,
            duration: 38 + i * 6,
            ease: "none",
            repeat: -1,
          }
        );

        const slow = () => gsap.to(loop, { timeScale: 0.15, duration: 0.5, overwrite: true });
        const resume = () => gsap.to(loop, { timeScale: 1, duration: 0.5, overwrite: true });
        row.addEventListener("mouseenter", slow);
        row.addEventListener("mouseleave", resume);

        logos.forEach((logo) => {
          const img = logo.querySelector("img");
          const on = () => {
            gsap.to(img, { opacity: 1, filter: "grayscale(0)", duration: 0.4 });
            gsap.to(logo, { scale: 1.12, duration: 0.4, ease: "power2.out" });
          };
          const off = () => {
            gsap.to(img, { opacity: 0.7, filter: "grayscale(1)", duration: 0.4 });
            gsap.to(logo, { scale: 1, duration: 0.4, ease: "power2.out" });
          };
          logo.addEventListener("mouseenter", on);
          logo.addEventListener("mouseleave", off);
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden"
      id="clients"
      style={{
        padding: "var(--space-section) 0",
        background: "var(--paper)",
        color: "var(--paper-ink)",
      }}
    >
      <div
        className="max-w-[1400px] mx-auto grid md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-end gap-8"
        style={{ padding: "0 var(--gutter)" }}
      >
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
            Our Clients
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
            Trusted By Industry Leaders
          </AnimatedHeading>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="md:text-right">
            <span
              data-count
              className="block font-bold leading-none"
              style={{ fontSize: "clamp(4rem, 2rem + 6vw, 8rem)", letterSpacing: "-0.05em" }}
            >
              {clients.length}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                fontSize: "0.8rem",
                color: "var(--paper-grey)",
              }}
            >
              clients featured
            </span>
          </div>
        </Reveal>
      </div>

      <div
        className="mt-12 grid gap-0"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
        }}
      >
        {rows.map((row, i) => (
          <div key={i} data-row className="overflow-hidden py-5 motion-reduce:overflow-visible">
            <div
              data-track
              className="flex w-max items-center gap-12 md:gap-20 motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-[var(--gutter)]"
              style={{ paddingInline: "calc(var(--gutter) / 2)" }}
            >
              {row.map((c) => (
                <Logo key={c.name} {...c} />
              ))}
              {row.map((c) => (
                <div key={`dup-${c.name}`} aria-hidden="true" className="motion-reduce:hidden">
                  <Logo {...c} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
