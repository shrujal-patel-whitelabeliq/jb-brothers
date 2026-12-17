import Link from "next/link";
import AnimatedHeading from "@/components/animations/AnimatedHeading";

const MONO = "var(--font-mono, ui-monospace, monospace)";

interface CtaBandProps {
  eyebrow: string;
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}

const Arrow = () => (
  <svg className="cta-arrow" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

/** Dark call-to-action band. */
export default function CtaBand({ eyebrow, title, text, primary, secondary }: CtaBandProps) {
  return (
    <section className="relative isolate overflow-hidden" style={{ background: "var(--base)", color: "#fff", padding: "var(--space-section) var(--gutter)" }}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(60% 90% at 85% 100%, rgba(239,168,49,0.22), rgba(239,168,49,0) 70%)" }}
      />
      <div className="mx-auto grid max-w-[1400px] items-end gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div>
          <p className="mb-5 flex items-center gap-3 text-[0.78rem] uppercase tracking-[0.18em]" style={{ fontFamily: MONO, color: "var(--color-hero)" }}>
            <span aria-hidden="true" className="inline-block h-px w-10" style={{ background: "var(--color-hero)" }} />
            {eyebrow}
          </p>
          <AnimatedHeading style={{ fontSize: "var(--text-display)", lineHeight: 0.95, fontWeight: 700, letterSpacing: "-0.04em", maxWidth: "14ch" }}>
            {title}
          </AnimatedHeading>
        </div>
        <div>
          <p className="mb-8 max-w-[40ch] text-[1.0625rem] leading-relaxed" style={{ color: "rgba(255,255,255,0.78)" }}>
            {text}
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link href={primary.href} className="cta cta-solid cta-light">
              <span className="cta-fill" />
              <span className="cta-label">{primary.label}</span>
              <Arrow />
            </Link>
            {secondary && (
              <Link href={secondary.href} className="cta cta-ghost cta-light">
                <span className="cta-fill" />
                <span className="cta-label">{secondary.label}</span>
                <Arrow />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
