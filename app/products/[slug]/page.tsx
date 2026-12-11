import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import ProductCard from "@/components/ui/ProductCard";
import {
  getProductBySlug,
  getProductSlug,
  getProductsByCategory,
  products,
} from "@/data/products";
import { company } from "@/data/company";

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

export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getProductsByCategory(product.categorySlug)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);
  const enquirySubject = encodeURIComponent(`Enquiry: ${product.name}`);

  return (
    <>
      <PageHero
        title={product.name}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.category, href: `/products#${product.categorySlug}` },
          { label: product.name },
        ]}
      />
      <div style={{ background: "var(--base)", color: "#fff" }}>
        <div
          className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-10 lg:gap-16"
          style={{ padding: "var(--space-section) var(--gutter)" }}
        >
          <div className="relative aspect-square bg-white overflow-hidden md:sticky md:top-28 md:self-start">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              quality={92}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-4"
            />
          </div>
          <div>
            <p
              className="mb-4"
              style={{
                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                fontSize: "0.8rem",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              {product.category}
            </p>
            <p style={{ fontSize: "1.2rem", lineHeight: 1.55, color: "rgba(255,255,255,0.86)" }}>
              {product.description}
            </p>

            {product.specs && (
              <>
                <h2 className="mt-12 mb-4" style={{ fontSize: "1.5rem", fontWeight: 650, letterSpacing: "-0.02em" }}>
                  Specifications
                </h2>
                <dl className="border-t border-[var(--color-border)]">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-4 border-b border-[var(--color-border)]"
                    >
                      <dt style={{ color: "rgba(255,255,255,0.6)" }}>{key}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={`mailto:${company.contact.email}?subject=${enquirySubject}`}
                className="inline-flex items-center px-6 py-3 font-semibold"
                style={{ background: "var(--color-hero)", color: "var(--color-hero-ink)" }}
              >
                Request a quote
              </a>
              <a
                href={`tel:${company.contact.phone[0].replace(/\s/g, "")}`}
                className="inline-flex items-center px-6 py-3 font-semibold border border-[var(--color-border-hover)] hover:border-[var(--color-hero)] transition-colors"
              >
                Call {company.contact.phone[0]}
              </a>
            </div>
            <p className="mt-4 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
              Specifications can be customised to your requirements.{" "}
              <Link href="/contact" className="underline underline-offset-4">
                Talk to our engineers
              </Link>
              .
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <section
            className="max-w-[1400px] mx-auto"
            style={{ padding: "0 var(--gutter) var(--space-section)" }}
          >
            <h2 className="mb-10" style={{ fontSize: "var(--text-heading)", fontWeight: 700, letterSpacing: "-0.03em" }}>
              More in {product.category}
            </h2>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
