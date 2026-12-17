"use client";

import { Fragment, useRef, type CSSProperties, type ElementType } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";

interface AnimatedHeadingProps {
  children: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  delay?: number;
}

export default function AnimatedHeading({
  children,
  as: Tag = "h2",
  className,
  style,
  delay = 0,
}: AnimatedHeadingProps) {
  const ref = useRef<HTMLElement>(null);
  const words = children.split(" ");

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = el.querySelectorAll("[data-w]");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(targets, { opacity: 1 });
        return;
      }

      gsap.fromTo(
        targets,
        { yPercent: 115, rotate: 5, opacity: 0 },
        {
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          duration: 1,
          delay,
          stagger: 0.07,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    },
    { scope: ref, dependencies: [delay] }
  );

  return (
    <Tag ref={ref} className={className} style={style} aria-label={children}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden align-top"
            style={{ paddingBlock: "0.04em 0.14em", marginBlock: "-0.04em -0.14em", paddingInline: "0.04em", marginInline: "-0.04em" }}
          >
            <span data-w className="inline-block will-change-transform" style={{ opacity: 0, transformOrigin: "0 100%" }}>
              {word}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
