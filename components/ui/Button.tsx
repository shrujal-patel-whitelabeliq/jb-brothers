"use client";

import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "solid" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
  light?: boolean;
}

function Arrow() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="cta-arrow"
      aria-hidden="true"
    >
      <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

function RollerText({ text, rollColor }: { text: string; rollColor?: string }) {
  return (
    <span className="roller-wrap">
      {text.split("").map((char, i) =>
        char === " " ? (
          <span key={i} className="roller-ch roller-sp" />
        ) : (
          <span
            key={i}
            className="roller-ch"
            style={{ "--i": i } as React.CSSProperties}
          >
            <i data-c={char}>{char}</i>
          </span>
        )
      )}
    </span>
  );
}

export default function Button({
  children,
  href,
  variant = "solid",
  className = "",
  onClick,
  type = "button",
  ariaLabel,
  light = false,
}: ButtonProps) {
  const text = typeof children === "string" ? children : null;

  const base = "cta";
  const variantClass =
    variant === "solid"
      ? light
        ? "cta-solid cta-light"
        : "cta-solid"
      : light
        ? "cta-ghost cta-light"
        : "cta-ghost";

  const inner = (
    <>
      <span className="cta-fill" />
      {text ? <RollerText text={text} /> : <span className="cta-label">{children}</span>}
      <Arrow />
    </>
  );

  const classes = `${base} ${variantClass} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}
