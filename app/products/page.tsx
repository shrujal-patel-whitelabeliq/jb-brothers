import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ProductCard from "@/components/ui/ProductCard";
import CategoryNav from "@/components/ui/CategoryNav";
import AnimatedHeading from "@/components/animations/AnimatedHeading";
import Stagger from "@/components/animations/Stagger";
import { getProductsByCategory, productCategories } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Steam sterilizers, ETO sterilizers, fumigation machines, blenders, dryers, filling machines, pumps, conveyors and cold rooms manufactured by JB Brothers, Ahmedabad.",
  alternates: { canonical: "/products" },
};

const MONO = "var(--font-mono, ui-monospace, monospace)";

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Our Products"
        description="Precision-built steam sterilizers and food processing machinery, engineered in Ahmedabad since 1945."
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        ghost="Machines"
        image={{ src: "/images/products/semi-continuous-sterilizer.jpg", background: "#e9e9e9", fit: "contain" }}
      />
      <CategoryNav items={productCategories} />

      {/* category sections alternate light / dark */}
      {productCategories.map((cat, i) => {
        const light = i % 2 === 0;
        const items = getProductsByCategory(cat.slug);
        return (
          <section
            key={cat.slug}
            id={cat.slug}
            className="scroll-mt-32"
            style={{
              background: light ? "var(--paper)" : "var(--base)",
              color: light ? "var(--paper-ink)" : "#fff",
              padding: "var(--space-section) var(--gutter)",
            }}
          >
            <div className="mx-auto max-w-[1400px]">
              <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
                <div>
                  <p
                    className="mb-5 flex items-center gap-3 text-[0.78rem] uppercase tracking-[0.18em]"
                    style={{ fontFamily: MONO, color: light ? "var(--paper-grey)" : "var(--color-hero)" }}
                  >
                    <span aria-hidden="true" className="inline-block h-px w-10" style={{ background: "var(--color-hero)" }} />
                    {String(i + 1).padStart(2, "0")} / {String(productCategories.length).padStart(2, "0")} · {items.length} {items.length === 1 ? "machine" : "machines"}
                  </p>
                  <AnimatedHeading
                    as="h2"
                    style={{ fontSize: "var(--text-display)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 0.95, maxWidth: "16ch" }}
                  >
                    {cat.name}
                  </AnimatedHeading>
                </div>
                <p style={{ maxWidth: "42ch", lineHeight: 1.55, color: light ? "rgba(28,28,28,0.7)" : "rgba(255,255,255,0.7)" }}>
                  {cat.description}
                </p>
              </div>
              <Stagger className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} tone={light ? "light" : "dark"} />
                ))}
              </Stagger>
            </div>
          </section>
        );
      })}
    </>
  );
}
