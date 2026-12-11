import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProductCard from "@/components/ui/ProductCard";
import { getProductsByCategory, productCategories } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Steam sterilizers, ETO sterilizers, fumigation machines, blenders, dryers, filling machines, pumps, conveyors and cold rooms manufactured by JB Brothers, Ahmedabad.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Our Products"
        description="Precision-built steam sterilizers and food processing machinery, engineered in Ahmedabad since 1945."
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />
      <div style={{ background: "var(--base)", color: "#fff" }}>
        <nav
          aria-label="Product categories"
          className="max-w-[1400px] mx-auto flex flex-wrap gap-2"
          style={{ padding: "2.5rem var(--gutter) 0" }}
        >
          {productCategories.map((cat) => (
            <a
              key={cat.slug}
              href={`#${cat.slug}`}
              className="border border-[var(--color-border)] px-4 py-2 text-sm hover:border-[var(--color-hero)] hover:text-[var(--color-hero)] transition-colors"
            >
              {cat.name}
            </a>
          ))}
        </nav>
        {productCategories.map((cat) => (
          <section
            key={cat.slug}
            id={cat.slug}
            className="max-w-[1400px] mx-auto scroll-mt-28"
            style={{ padding: "var(--space-section) var(--gutter) 0" }}
          >
            <h2
              style={{
                fontSize: "var(--text-heading)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1,
              }}
            >
              {cat.name}
            </h2>
            <p className="mt-3 mb-10" style={{ maxWidth: "56ch", color: "rgba(255,255,255,0.64)" }}>
              {cat.description}
            </p>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {getProductsByCategory(cat.slug).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
        <div style={{ height: "var(--space-section)" }} />
      </div>
    </>
  );
}
