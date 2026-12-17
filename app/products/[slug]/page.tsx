import type { Metadata } from "next";
import { Suspense } from "react";
import { getProductBySlug, getProductSlug, products } from "@/data/products";
import { ProductDetails } from "./product-details";

export function generateStaticParams() {
  return products.map((p) => ({ slug: getProductSlug(p) }));
}

export async function generateMetadata(
  props: PageProps<"/products/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${slug}` },
    openGraph: { title: product.name, description: product.description },
  };
}

function ProductSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div style={{ background: "var(--base)", minHeight: "clamp(18rem, 40vh, 26rem)", borderBottom: "1px solid rgba(255,255,255,0.1)" }} />
      <div style={{ background: "var(--base)", padding: "var(--space-section) var(--gutter)" }}>
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-2 lg:gap-16">
          <div className="aspect-square bg-white/10" />
          <div className="grid content-start gap-4">
            <div className="h-4 w-32 bg-white/10" />
            <div className="h-24 w-full bg-white/10" />
            <div className="h-48 w-full bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
