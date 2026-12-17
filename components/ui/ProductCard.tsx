import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { photoBg } from "@/lib/product-photo";

interface ProductCardProps {
  product: Product;
  /** "dark" for black sections, "light" for paper sections. */
  tone?: "dark" | "light";
}

export default function ProductCard({ product, tone = "dark" }: ProductCardProps) {
  const light = tone === "light";
  const ink = light ? "#1C1C1C" : "#ffffff";
  const muted = light ? "rgba(28,28,28,0.68)" : "rgba(255,255,255,0.64)";
  const rule = light ? "rgba(28,28,28,0.16)" : "rgba(255,255,255,0.16)";

  return (
    <Link href={product.href} className="group relative block pt-5" style={{ borderTop: `1px solid ${rule}` }}>
      {/* amber line draws across the top on hover */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-[-1px] h-[3px] w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
        style={{ background: "var(--color-hero)" }}
      />

      <div className="relative mb-5 aspect-[4/3] overflow-hidden" style={{ background: photoBg(product.image) }}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          quality={90}
          className="object-contain p-2 transition-transform duration-700 group-hover:scale-[1.07]"
        />
        <span
          className="absolute left-0 top-0 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.14em]"
          style={{ background: "#1C1C1C", color: "var(--color-hero)", fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
        >
          {product.category}
        </span>
        {/* corner brackets fade in on hover */}
        <span aria-hidden="true" className="absolute left-2 top-9 h-6 w-6 border-l-2 border-t-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ borderColor: "var(--color-hero)" }} />
        <span aria-hidden="true" className="absolute bottom-2 right-2 h-6 w-6 border-b-2 border-r-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ borderColor: "var(--color-hero)" }} />
      </div>

      <h3
        className="mb-2 transition-colors duration-300 group-hover:text-[var(--color-hero)]"
        style={{ fontSize: "1.375rem", fontWeight: 650, lineHeight: 1.1, letterSpacing: "-0.02em", color: ink }}
      >
        {product.name}
      </h3>
      <p className="line-clamp-3" style={{ lineHeight: 1.5, fontSize: "0.95rem", color: muted }}>
        {product.description}
      </p>
      <span className="mt-5 inline-flex items-center gap-3" style={{ fontSize: "0.9rem", fontWeight: 600, color: ink }}>
        <span
          className="flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-500 group-hover:translate-x-1.5"
          style={{ background: "#1C1C1C", color: "var(--color-hero)", boxShadow: light ? "none" : "0 0 0 1px rgba(255,255,255,0.18)" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </span>
        View details
      </span>
    </Link>
  );
}
