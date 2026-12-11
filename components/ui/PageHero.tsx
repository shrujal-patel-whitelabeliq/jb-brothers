import Link from "next/link";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  description?: string;
  crumbs: Crumb[];
}

export default function PageHero({ title, description, crumbs }: PageHeroProps) {
  return (
    <section
      className="relative isolate overflow-hidden"
      style={{
        padding:
          "clamp(130px, 20vh, 200px) var(--gutter) clamp(40px, 7vh, 80px)",
        background: "var(--color-hero)",
        color: "var(--color-hero-ink)",
      }}
    >
      <div className="max-w-[1400px] mx-auto">
        <nav aria-label="Breadcrumb">
          <ol
            className="flex flex-wrap items-center gap-2 mb-6"
            style={{
              fontFamily: "var(--font-mono, ui-monospace, monospace)",
              fontSize: "0.8rem",
            }}
          >
            {crumbs.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="underline-offset-4 hover:underline">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" style={{ opacity: 0.7 }}>
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1
          className="font-bold uppercase"
          style={{
            fontFamily: "var(--font-space-grotesk), var(--font-inter), sans-serif",
            fontSize: "clamp(2.5rem, 0.5rem + 6.5vw, 8.5rem)",
            lineHeight: 0.92,
            letterSpacing: "-0.012em",
            maxWidth: "16ch",
          }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="mt-6"
            style={{
              maxWidth: "48ch",
              fontSize: "clamp(1.05rem, 0.8rem + 0.8vw, 1.4rem)",
              lineHeight: 1.45,
            }}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
