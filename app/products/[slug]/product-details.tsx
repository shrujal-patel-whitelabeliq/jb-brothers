import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import ProductCard from "@/components/ui/ProductCard";
import AnimatedHeading from "@/components/animations/AnimatedHeading";
import Stagger from "@/components/animations/Stagger";
import { getProductBySlug, getProductsByCategory } from "@/data/products";
import { company } from "@/data/company";
import { photoBg } from "@/lib/product-photo";

const MONO = "var(--font-mono, ui-monospace, monospace)";

/**
 * Everything that depends on the URL's `slug`. It receives the `params` promise
 * un-awaited and reads it here, so the page can wrap it in <Suspense> and keep the
 * route's App Shell independent of any single product URL.
 */
export async function ProductDetails({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getProductsByCategory(product.categorySlug)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);
  const enquirySubject = encodeURIComponent(`Enquiry: ${product.name}`);
  const specs = Object.entries(product.specs ?? {});

  return (
    <>
      <PageHero
        title={product.name}
        ghost={product.category.split(/[\s&]+/)[0]}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.category, href: `/products#${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      {/* light: the machine */}
      <div style={{ background: "var(--paper)", color: "var(--paper-ink)" }}>
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-2 lg:gap-16" style={{ padding: "var(--space-section) var(--gutter)" }}>
          <div className="md:sticky md:top-28 md:self-start">
            <div className="relative">
              <span aria-hidden="true" className="pointer-events-none absolute -left-3 -top-3 z-[2] h-9 w-9 border-l-2 border-t-2" style={{ borderColor: "var(--color-hero)" }} />
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-3 -right-3 z-[2] h-9 w-9 border-b-2 border-r-2" style={{ borderColor: "var(--color-hero)" }} />
              <div className="relative aspect-square overflow-hidden" style={{ background: photoBg(product.image), boxShadow: "0 30px 60px -30px rgba(28,28,28,0.28)" }}>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  quality={92}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-4"
                />
                <span
                  className="absolute left-0 top-0 px-4 py-2 text-[0.7rem] uppercase tracking-[0.16em]"
                  style={{ background: "#1C1C1C", color: "var(--color-hero)", fontFamily: MONO }}
                >
                  {product.category}
                </span>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-6 flex items-center gap-3 text-[0.78rem] uppercase tracking-[0.18em]" style={{ fontFamily: MONO, color: "var(--paper-grey)" }}>
              <span aria-hidden="true" className="inline-block h-px w-10" style={{ background: "var(--color-hero)" }} />
              Overview
            </p>
            <p style={{ fontSize: "clamp(1.15rem, 1rem + 0.5vw, 1.4rem)", lineHeight: 1.55, letterSpacing: "-0.01em" }}>{product.description}</p>

            {specs.length > 0 && (
              <>
                <AnimatedHeading as="h2" className="mb-6 mt-14" style={{ fontSize: "var(--text-heading)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>
                  Specifications
                </AnimatedHeading>
                <Stagger className="grid gap-3 sm:grid-cols-2" stagger={0.07}>
                  {specs.map(([key, value]) => (
                    <div
                      key={key}
                      className="relative border bg-white/60 p-5 transition-colors duration-300 hover:bg-white"
                      style={{ borderColor: "var(--paper-rule)" }}
                    >
                      <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[3px]" style={{ background: "var(--color-hero)" }} />
                      <dt className="text-[0.7rem] uppercase tracking-[0.16em]" style={{ fontFamily: MONO, color: "var(--paper-grey)" }}>
                        {key}
                      </dt>
                      <dd className="mt-2 text-[1.0625rem] font-semibold leading-snug">{value}</dd>
                    </div>
                  ))}
                </Stagger>
              </>
            )}

            <div className="mt-10 flex flex-wrap gap-3.5">
              <a
                href={`mailto:${company.contact.email}?subject=${enquirySubject}`}
                className="cta cta-solid"
              >
                <span className="cta-fill" />
                <span className="cta-label">Request a quote</span>
                <svg className="cta-arrow" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href={`tel:${company.contact.phone[0].replace(/\s/g, "")}`} className="cta cta-ghost">
                <span className="cta-fill" />
                <span className="cta-label">Call {company.contact.phone[0]}</span>
              </a>
            </div>
            <p className="mt-5 text-sm" style={{ color: "var(--paper-grey)" }}>
              Specifications can be customised to your requirements.{" "}
              <Link href="/contact" className="underline underline-offset-4 hover:text-[#c98412]">
                Talk to our engineers
              </Link>
              .
            </p>
          </div>
        </div>
      </div>

      {/* dark: related machines */}
      {related.length > 0 && (
        <section style={{ background: "var(--base)", color: "#fff", padding: "var(--space-section) var(--gutter)" }}>
          <div className="mx-auto max-w-[1400px]">
            <p className="mb-5 flex items-center gap-3 text-[0.78rem] uppercase tracking-[0.18em]" style={{ fontFamily: MONO, color: "var(--color-hero)" }}>
              <span aria-hidden="true" className="inline-block h-px w-10" style={{ background: "var(--color-hero)" }} />
              Related
            </p>
            <AnimatedHeading as="h2" className="mb-12" style={{ fontSize: "var(--text-heading)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>
              {`More in ${product.category}`}
            </AnimatedHeading>
            <Stagger className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} tone="dark" />
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </>
  );
}
