"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 p-8 text-white">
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
      className="fixed inset-0 z-45 overflow-y-auto overscroll-contain"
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
              <div key={item.label}>
                <button
                  className="block w-full text-left overflow-hidden py-[0.04em] font-bold text-white hover:text-[#EFA831] transition-colors duration-300"
                  style={{
                    fontFamily: 'var(--font-display, "Archivo", sans-serif)',
                    fontSize: "clamp(2.5rem, 1rem + 6.2vw, 6rem)",
                    lineHeight: 1.02,
                    letterSpacing: "-0.02em",
                  }}
                  onClick={() =>
                    setExpandedItem(expandedItem === item.label ? null : item.label)
                  }
                  aria-expanded={expandedItem === item.label}
                >
                  {item.label}
                </button>
                {expandedItem === item.label && item.children && (
                  <div className="pl-1 pb-6 pt-2 grid gap-5">
                    {item.children.map((category) => (
                      <div key={category.label}>
                        <span className="text-xs font-semibold tracking-[0.15em] uppercase text-[#EFA831] block mb-2">
                          {category.label}
                        </span>
                        {category.children && (
                          <ul className="space-y-1 pl-1">
                            {category.children.map((product) => (
                              <li key={product.label}>
                                <Link
                                  href={product.href}
                                  className="text-[0.9375rem] text-white/66 hover:text-[#EFA831] block py-1 transition-colors"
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
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="block overflow-hidden py-[0.04em] font-bold text-white hover:text-[#EFA831] transition-all duration-300 hover:pl-[0.2em]"
                style={{
                  fontFamily: 'var(--font-display, "Archivo", sans-serif)',
                  fontSize: "clamp(2.5rem, 1rem + 6.2vw, 6rem)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.02em",
                }}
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
          <p className="ml-auto font-semibold text-white">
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

  const navColorClass =
    isCompact || isMobileMenuOpen ? "text-white" : "text-[#141414]";
  const hoverColorClass =
    isCompact || isMobileMenuOpen
      ? "hover:text-[#EFA831]"
      : "hover:text-white";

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
            gridTemplateColumns: "1fr auto 1fr",
            maxWidth: isCompact ? "960px" : "1600px",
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
            className="block"
            aria-label="JB Brothers — Home"
          >
            {/* Full logo with text — shown on hero (non-compact) */}
            <Image
              src="/images/logo/logo_white.png"
              alt="JB Brothers"
              width={600}
              height={120}
              className="object-contain"
              style={{
                height: isCompact ? "0px" : "40px",
                width: "auto",
                opacity: isCompact ? 0 : 1,
                filter: isCompact || isMobileMenuOpen ? "none" : "brightness(0)",
                transition:
                  "height 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease, filter 0.4s ease",
                position: isCompact ? "absolute" : "relative",
                pointerEvents: isCompact ? "none" : "auto",
              }}
              priority
            />
            {/* Icon only — shown on sticky compact nav */}
            <Image
              src="/images/logo/icon_white.png"
              alt="JB Brothers"
              width={320}
              height={320}
              className="object-contain"
              style={{
                height: isCompact ? "30px" : "0px",
                width: isCompact ? "30px" : "0px",
                opacity: isCompact ? 1 : 0,
                transition:
                  "height 0.5s cubic-bezier(0.22, 1, 0.36, 1), width 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease",
                position: isCompact ? "relative" : "absolute",
                pointerEvents: isCompact ? "auto" : "none",
              }}
            />
          </Link>

          {/* Desktop nav links - centered */}
          <nav
            className="hidden lg:flex items-center justify-center"
            aria-label="Main navigation"
            style={{
              gap: isCompact
                ? "clamp(16px, 2.2vw, 30px)"
                : "clamp(28px, 3.4vw, 60px)",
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
            className={`justify-self-end grid place-items-center p-0 bg-transparent cursor-pointer border-current ${hoverColorClass}`}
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
