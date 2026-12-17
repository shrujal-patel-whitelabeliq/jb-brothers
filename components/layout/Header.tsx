"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations/gsap";
import { navigation, type NavItem } from "@/data/navigation";

function ProductsMegaMenu({ items, onClose }: { items: NavItem[]; onClose: () => void }) {
  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 w-[min(100vw,1400px)] mt-3"
      role="menu"
    >
      <div
        className="mx-4 rounded-2xl border border-white/[0.12] bg-[rgba(28,28,28,0.97)] backdrop-blur-xl"
        style={{ backdropFilter: "blur(16px) saturate(140%)" }}
      >
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6 p-8 text-white">
          {items.map((category) => (
            <div key={category.label}>
              <Link
                href={category.href}
                className="text-[0.7rem] font-semibold tracking-[0.15em] uppercase !text-[#EFA831] hover:!text-white transition-colors duration-250 mb-3 block"
                onClick={onClose}
              >
                {category.label}
              </Link>
              {category.children && (
                <ul className="space-y-1.5">
                  {category.children.map((product) => (
                    <li key={product.label}>
                      <Link
                        href={product.href}
                        className="text-[0.9rem] !text-white/60 hover:!text-[#EFA831] transition-colors duration-250 block py-0.5"
                        onClick={onClose}
                      >
                        {product.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const MOBILE_LINK_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font-display, "Archivo", sans-serif)',
  fontSize: "clamp(2.5rem, 1rem + 6.2vw, 6rem)",
  lineHeight: 1.02,
  letterSpacing: "-0.02em",
};

function MobileNavGroup({
  item,
  isOpen,
  onToggle,
  onClose,
}: {
  item: NavItem;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<SVGSVGElement>(null);
  const isFirstRun = useRef(true);

  useGSAP(
    () => {
      const panel = panelRef.current;
      const inner = innerRef.current;
      const chevron = chevronRef.current;
      if (!panel || !inner) return;

      const groups = inner.querySelectorAll("[data-group]");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // On mount, jump straight to the resting state — no animation.
      if (isFirstRun.current || reduced) {
        isFirstRun.current = false;
        gsap.set(panel, { height: isOpen ? "auto" : 0 });
        gsap.set(groups, { opacity: isOpen ? 1 : 0, y: 0 });
        gsap.set(chevron, { rotate: isOpen ? 180 : 0 });
        return;
      }

      gsap.to(chevron, { rotate: isOpen ? 180 : 0, duration: 0.45, ease: "power2.out" });

      if (isOpen) {
        gsap.set(panel, { height: "auto" });
        gsap.from(panel, { height: 0, duration: 0.55, ease: "power3.out" });
        gsap.fromTo(
          groups,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.07, ease: "power2.out", delay: 0.1 }
        );
      } else {
        gsap.to(groups, { opacity: 0, y: 8, duration: 0.2, ease: "power2.in" });
        gsap.to(panel, { height: 0, duration: 0.45, ease: "power3.inOut", delay: 0.06 });
      }
    },
    { dependencies: [isOpen] }
  );

  return (
    <div>
      <button
        className="flex w-full items-center justify-between gap-4 py-[0.04em] text-left font-bold text-white hover:text-[#EFA831] transition-colors duration-300"
        style={MOBILE_LINK_STYLE}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="overflow-hidden">{item.label}</span>
        <svg
          ref={chevronRef}
          className="shrink-0 text-[#EFA831]"
          width="0.55em"
          height="0.55em"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 9l7 7 7-7" />
        </svg>
      </button>

      <div ref={panelRef} style={{ overflow: "hidden", height: 0 }} inert={!isOpen || undefined}>
        <div ref={innerRef} className="pl-1 pb-7 pt-3 grid gap-6">
          <div data-group>
            <Link
              href={item.href}
              className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold !text-[#EFA831] hover:!text-white transition-colors"
              onClick={onClose}
            >
              View all {item.label.toLowerCase()}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {item.children?.map((category) => (
            <div key={category.label} data-group>
              <Link
                href={category.href}
                className="block mb-2 text-xs font-semibold tracking-[0.15em] uppercase !text-[#EFA831] hover:!text-white transition-colors"
                onClick={onClose}
              >
                {category.label}
              </Link>
              {category.children && (
                <ul className="space-y-1 pl-1 list-none p-0">
                  {category.children.map((product) => (
                    <li key={product.label}>
                      <Link
                        href={product.href}
                        className="block py-1 text-[0.9375rem] !text-white/70 hover:!text-[#EFA831] transition-colors"
                        onClick={onClose}
                      >
                        {product.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  return (
    <div
      className="fixed inset-0 z-45 overflow-y-auto overscroll-contain lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      style={{
        background: "#1C1C1C",
        visibility: isOpen ? "visible" : "hidden",
        clipPath: isOpen
          ? "circle(160vmax at calc(100% - 52px) 52px)"
          : "circle(0px at calc(100% - 52px) 52px)",
        transition: isOpen
          ? "clip-path 0.9s cubic-bezier(0.76, 0, 0.24, 1), visibility 0s"
          : "clip-path 0.9s cubic-bezier(0.76, 0, 0.24, 1), visibility 0s linear 0.9s",
      }}
      inert={!isOpen || undefined}
    >
      <div className="grid min-h-full px-[clamp(16px,4vw,40px)] pt-[clamp(96px,13vh,130px)] pb-[clamp(24px,4vh,44px)]">
        <nav className="grid content-start">
          {navigation.map((item) =>
            item.children ? (
              <MobileNavGroup
                key={item.label}
                item={item}
                isOpen={expandedItem === item.label}
                onToggle={() =>
                  setExpandedItem(expandedItem === item.label ? null : item.label)
                }
                onClose={onClose}
              />
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="block overflow-hidden py-[0.04em] font-bold text-white hover:text-[#EFA831] transition-all duration-300 hover:pl-[0.2em]"
                style={MOBILE_LINK_STYLE}
                onClick={onClose}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="self-end pt-6 mt-auto border-t border-white/[0.16] flex flex-wrap items-center gap-x-[clamp(20px,3.4vw,56px)] gap-y-2.5 text-[0.9375rem]">
          <a
            href="tel:+919825009661"
            className="text-white/60 hover:text-[#EFA831] transition-colors no-underline"
          >
            +91 98250 09661
          </a>
          <a
            href="mailto:j.b.brothers@hotmail.com"
            className="text-white/60 hover:text-[#EFA831] transition-colors no-underline"
          >
            j.b.brothers@hotmail.com
          </a>
          <p className="sm:ml-auto font-semibold text-white">
            <span className="font-normal text-white/60 mr-1.5">Ahmedabad, IN</span>
            Since 1945
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [isCompact, setIsCompact] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const megaMenuTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsCompact(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMegaMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // The hamburger only exists below the desktop breakpoint, so close the overlay if the
  // window grows past it (e.g. rotating a tablet or resizing a browser).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const close = (e: MediaQueryListEvent) => {
      if (e.matches) setIsMobileMenuOpen(false);
    };
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const productsNav = navigation.find((n) => n.label === "Products");

  const handleProductsEnter = useCallback(() => {
    if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    setIsMegaMenuOpen(true);
  }, []);

  const handleProductsLeave = useCallback(() => {
    megaMenuTimeout.current = setTimeout(() => setIsMegaMenuOpen(false), 200);
  }, []);

  const navColorClass = "text-white";
  const hoverColorClass = "hover:text-[#EFA831]";

  return (
    <>
      <a
        href="#main-content"
        className="fixed left-[clamp(16px,4vw,40px)] -top-[100px] z-[100] px-[18px] py-2.5 rounded-full bg-white text-[#1C1C1C] font-semibold no-underline focus:top-3"
      >
        Skip to content
      </a>

      <header
        ref={headerRef}
        className={`fixed left-0 right-0 z-50 pointer-events-none ${navColorClass}`}
        style={{
          top: isCompact ? "8px" : "10px",
          paddingInline: "clamp(16px, 4vw, 40px)",
          transition:
            "top 0.5s cubic-bezier(0.22, 1, 0.36, 1), color 0.4s ease",
        }}
      >
        <div
          className="pointer-events-auto grid items-center mx-auto"
          style={{
            gridTemplateColumns: "auto 1fr auto",
            maxWidth: isCompact ? "1060px" : "1600px",
            padding: isCompact ? "5px 16px 5px 16px" : "8px 0",
            gap: isCompact ? "12px" : "0",
            borderRadius: isCompact ? "20px" : "22px",
            border: isCompact
              ? "1px solid rgba(255,255,255,0.16)"
              : "1px solid transparent",
            background: isCompact ? "rgba(28, 28, 28, 0.97)" : "transparent",
            backdropFilter: isCompact ? "blur(16px) saturate(140%)" : "none",
            WebkitBackdropFilter: isCompact
              ? "blur(16px) saturate(140%)"
              : "none",
            transition:
              "max-width 0.6s cubic-bezier(0.22, 1, 0.36, 1), padding 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.5s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.4s ease, border-color 0.4s ease",
          }}
        >
          {/* Logo: full logo on hero, icon-only on sticky */}
          <Link
            href="/"
            className="justify-self-start shrink-0"
            aria-label="JB Brothers — Home"
          >
            <Image
              src="/images/logo/logo_white.png"
              alt="JB Brothers"
              width={937}
              height={192}
              priority
              style={{
                height: isCompact ? "28px" : "40px",
                width: "auto",
                transition: "height 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </Link>

          {/* Desktop nav links - centered */}
          <nav
            className="hidden lg:flex items-center justify-end"
            aria-label="Main navigation"
            style={{
              gap: isCompact
                ? "clamp(14px, 2.2vw, 30px)"
                : "clamp(18px, calc(4.2vw - 18px), 60px)",
              transition: "gap 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {navigation.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={handleProductsEnter}
                  onMouseLeave={handleProductsLeave}
                >
                  <button
                    className={`flex items-center gap-1.5 py-2.5 font-medium uppercase tracking-[0.01em] transition-all ${hoverColorClass}`}
                    style={{
                      fontSize: isCompact ? "0.85rem" : "1rem",
                      transition:
                        "color 0.25s ease, font-size 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    aria-expanded={isMegaMenuOpen}
                    aria-haspopup="true"
                    onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                  >
                    {item.label}
                    <svg
                      className={`transition-transform duration-300 ${isMegaMenuOpen ? "rotate-180" : ""}`}
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 4.2l4 4 4-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`py-2.5 font-medium uppercase tracking-[0.01em] no-underline transition-all ${hoverColorClass}`}
                  style={{
                    fontSize: isCompact ? "0.85rem" : "1rem",
                    transition:
                      "color 0.25s ease, font-size 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Menu button — round circle like MAD */}
          <button
            className={`col-start-3 justify-self-end grid lg:hidden place-items-center p-0 bg-transparent cursor-pointer border-current ${hoverColorClass}`}
            style={{
              width: isCompact ? "40px" : "60px",
              height: isCompact ? "40px" : "60px",
              borderWidth: isCompact ? "2px" : "3px",
              borderStyle: "solid",
              borderRadius: "50%",
              color: "inherit",
              transition:
                "width 0.5s cubic-bezier(0.22, 1, 0.36, 1), height 0.5s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease, color 0.3s ease",
            }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1.06)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1)";
            }}
          >
            <span className="sr-only">Menu</span>
            <span
              className="relative block"
              aria-hidden="true"
              style={{
                width: isCompact ? "17px" : "24px",
                height: isCompact ? "13px" : "18px",
                transition:
                  "width 0.5s cubic-bezier(0.22, 1, 0.36, 1), height 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {/* Three hamburger lines that animate to X */}
              <i
                className="absolute left-0 w-full rounded-sm bg-current block"
                style={{
                  height: isCompact ? "2px" : "3px",
                  top: isMobileMenuOpen ? "50%" : "0",
                  marginTop: isMobileMenuOpen
                    ? isCompact
                      ? "-1px"
                      : "-1.5px"
                    : "0",
                  transform: isMobileMenuOpen ? "rotate(45deg)" : "none",
                  transition:
                    "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), top 0.45s cubic-bezier(0.22, 1, 0.36, 1), margin-top 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                  fontStyle: "normal",
                }}
              />
              <i
                className="absolute left-0 w-full rounded-sm bg-current block"
                style={{
                  height: isCompact ? "2px" : "3px",
                  top: "50%",
                  marginTop: isCompact ? "-1px" : "-1.5px",
                  opacity: isMobileMenuOpen ? 0 : 1,
                  transition: "opacity 0.2s ease",
                  fontStyle: "normal",
                }}
              />
              <i
                className="absolute left-0 w-full rounded-sm bg-current block"
                style={{
                  height: isCompact ? "2px" : "3px",
                  top: isMobileMenuOpen ? "50%" : "100%",
                  marginTop: isMobileMenuOpen
                    ? isCompact
                      ? "-1px"
                      : "-1.5px"
                    : isCompact
                      ? "-2px"
                      : "-3px",
                  transform: isMobileMenuOpen ? "rotate(-45deg)" : "none",
                  transition:
                    "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), top 0.45s cubic-bezier(0.22, 1, 0.36, 1), margin-top 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                  fontStyle: "normal",
                }}
              />
            </span>
          </button>
        </div>

        {/* Mega menu (desktop) */}
        {isMegaMenuOpen && productsNav?.children && (
          <div
            onMouseEnter={handleProductsEnter}
            onMouseLeave={handleProductsLeave}
            className="pointer-events-auto"
          >
            <ProductsMegaMenu
              items={productsNav.children}
              onClose={() => setIsMegaMenuOpen(false)}
            />
          </div>
        )}
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
