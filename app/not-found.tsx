import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero
        title="Page not found"
        description="The page you are looking for does not exist or has moved."
        crumbs={[{ label: "Home", href: "/" }, { label: "404" }]}
      />
      <div style={{ background: "var(--base)", padding: "var(--space-section) var(--gutter)" }}>
        <div className="max-w-[1400px] mx-auto">
          <Link href="/products" className="text-[var(--color-hero)] font-semibold underline underline-offset-4">
            Browse our products
          </Link>
        </div>
      </div>
    </>
  );
}
