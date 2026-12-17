import AnimatedHeading from "@/components/animations/AnimatedHeading";
import Stagger from "@/components/animations/Stagger";
import { company } from "@/data/company";

const MONO = "var(--font-mono, ui-monospace, monospace)";

/** Dark section listing the founder and partners (names/roles from the company data). */
export default function FoundersSection() {
  return (
    <section style={{ background: "var(--base)", color: "#fff", padding: "var(--space-section) var(--gutter)" }}>
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-5 flex items-center gap-3 text-[0.78rem] uppercase tracking-[0.18em]" style={{ fontFamily: MONO, color: "var(--color-hero)" }}>
          <span aria-hidden="true" className="inline-block h-px w-10" style={{ background: "var(--color-hero)" }} />
          Management
        </p>
        <AnimatedHeading
          style={{ fontSize: "var(--text-display)", lineHeight: 0.95, fontWeight: 700, letterSpacing: "-0.04em" }}
        >
          The people behind JB
        </AnimatedHeading>

        <Stagger className="mt-12 grid gap-5 md:grid-cols-3 sm:mt-16">
          {company.founders.map((f, i) => (
            <article
              key={f.name}
              className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden border p-7 transition-colors duration-500 hover:border-[var(--color-hero)]"
              style={{ borderColor: "rgba(255,255,255,0.16)" }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-full origin-bottom scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100"
                style={{ background: "var(--color-hero)", zIndex: 0 }}
              />
              <div className="relative z-[1] flex items-start justify-between transition-colors duration-500 group-hover:text-[#141414]">
                <span className="text-sm" style={{ fontFamily: MONO }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="border px-3 py-1 text-[0.7rem] uppercase tracking-[0.14em]"
                  style={{ fontFamily: MONO, borderColor: "currentColor" }}
                >
                  {f.role}
                </span>
              </div>
              <div className="relative z-[1] transition-colors duration-500 group-hover:text-[#141414]">
                <h3 className="font-bold" style={{ fontSize: "clamp(1.5rem, 1.1rem + 1.2vw, 2.1rem)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
                  {f.name}
                </h3>
                <p className="mt-3 min-h-[1.25rem] text-sm opacity-70" style={{ fontFamily: MONO }}>
                  {"qualification" in f ? f.qualification : null}
                </p>
              </div>
            </article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
