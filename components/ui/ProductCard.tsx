import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={product.href}
      className="group block border-t border-[var(--color-border)] pt-5"
    >
      <div className="relative aspect-square overflow-hidden bg-white mb-5">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          quality={90}
          className="object-contain p-2 group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <h3
        className="mb-2 group-hover:text-[var(--color-hero)] transition-colors duration-300"
        style={{
          fontSize: "1.375rem",
          fontWeight: 650,
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
          color: "#fff",
        }}
      >
        {product.name}
      </h3>
      <p
        className="line-clamp-3"
        style={{ lineHeight: 1.5, fontSize: "0.95rem", color: "rgba(255,255,255,0.64)" }}
      >
        {product.description}
      </p>
      <span
        className="inline-flex items-center gap-2 mt-4 text-[var(--color-hero)] group-hover:gap-4 transition-all duration-300"
        style={{ fontSize: "0.9rem", fontWeight: 600 }}
      >
        View details
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </span>
    </Link>
  );
}
