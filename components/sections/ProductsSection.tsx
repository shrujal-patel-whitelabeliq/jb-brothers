"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/animations/Reveal";
import StaggerReveal from "@/components/animations/StaggerReveal";
import { featuredProducts, productCategories, type Product } from "@/data/products";

function ProductCard({ product, index }: { product: Product; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <Link
      href={product.href}
      className="group block border-t border-[var(--color-border)] pt-8"
      style={{ opacity: 0 }}
    >
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div>
          <span
            className="block mb-4"
            style={{
              fontFamily: "var(--font-mono, ui-monospace, monospace)",
              fontSize: "0.8rem",
              color: "rgba(255,255,255,0.55)",
            }}
          >
            {num}
          </span>
          <h3
            className="mb-4 group-hover:text-[var(--color-hero)] transition-colors duration-300"
            style={{
              fontSize: "clamp(1.5rem, 1.1rem + 1.2vw, 2.25rem)",
              fontWeight: 650,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            {product.name}
          </h3>
          <p
            style={{
              maxWidth: "34ch",
              lineHeight: 1.55,
              color: "rgba(255,255,255,0.64)",
            }}
          >
            {product.description}
          </p>
          {product.specs && (
            <div className="mt-6 flex flex-wrap gap-2">
              {Object.entries(product.specs).slice(0, 3).map(([key, value]) => (
                <span
                  key={key}
                  className="border border-[var(--color-border)] px-[10px] py-[6px]"
                  style={{
                    fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    fontSize: "0.74rem",
                    color: "rgba(255,255,255,0.78)",
                  }}
                >
                  {key}: {value}
                </span>
              ))}
            </div>
          )}
          <span
            className="inline-flex items-center gap-2 mt-6 text-[var(--color-hero)] group-hover:gap-4 transition-all duration-300"
            style={{ fontSize: "0.9375rem", fontWeight: 600 }}
          >
            View product details
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-bg-secondary)]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--base)]/40 via-transparent to-transparent" />
        </div>
      </div>
    </Link>
  );
}

export default function ProductsSection() {
  return (
    <section
      className="relative"
      id="products"
      style={{
        padding: "var(--space-section) var(--gutter) 0",
        background: "var(--base)",
        color: "#ffffff",
      }}
    >
      <div className="relative z-[2] max-w-[1400px] mx-auto">
        <Reveal>
          <p
            className="mb-[18px]"
            style={{
              fontFamily: "var(--font-mono, ui-monospace, monospace)",
              fontSize: "0.8rem",
              fontWeight: 500,
              letterSpacing: "0.01em",
              color: "rgba(255,255,255,0.6)",
            }}
          >
            Our Products
          </p>
          <h2
            style={{
              fontSize: "var(--text-display)",
              lineHeight: 0.95,
              fontWeight: 700,
              letterSpacing: "-0.012em",
              maxWidth: "12ch",
            }}
          >
            Engineered for Performance
          </h2>
          <p
            className="mt-7"
            style={{
              maxWidth: "38ch",
              fontSize: "1.125rem",
              lineHeight: 1.5,
              color: "rgba(255,255,255,0.86)",
            }}
          >
            Precision-built steam sterilizers and food processing machinery for industries worldwide.
          </p>
        </Reveal>

        <StaggerReveal className="grid gap-16 mt-16" stagger={0.15}>
          {featuredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </StaggerReveal>

        <Reveal delay={0.3}>
          <div className="mt-20 pt-10 border-t border-[var(--color-border)]">
            <p
              className="mb-6"
              style={{
                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                fontSize: "0.8rem",
                fontWeight: 500,
                color: "rgba(255,255,255,0.6)",
              }}
            >
              All categories
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px border border-[var(--color-border)]">
              {productCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products#${cat.slug}`}
                  className="group p-5 hover:bg-white/[0.04] transition-colors duration-300 border-r border-b border-[var(--color-border)] last:border-r-0"
                >
                  <span className="block text-sm font-semibold text-white group-hover:text-[var(--color-hero)] transition-colors mb-1">
                    {cat.name}
                  </span>
                  <span className="block text-xs line-clamp-2" style={{ color: "rgba(255,255,255,0.55)" }}>
                    {cat.description}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
