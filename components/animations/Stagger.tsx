"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";

interface StaggerProps {
  children: ReactNode;
  className?: string;
  y?: number;
  stagger?: number;
  start?: string;
}

/** Fades and lifts each direct child in turn when the group scrolls into view. */
export default function Stagger({ children, className, y = 40, stagger = 0.1, start = "top 88%" }: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(el.children, {
        y,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger,
        scrollTrigger: { trigger: el, start, once: true },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
