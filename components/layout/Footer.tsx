import Link from "next/link";
import { company } from "@/data/company";
import { productCategories } from "@/data/products";

export default function Footer() {
  return (
    <footer
      className="relative z-[2] overflow-hidden"
      role="contentinfo"
      style={{
        background: "#fbf9f6",
        color: "#1C1C1C",
        padding:
          "clamp(36px, 5vw, 64px) 0 clamp(28px, 3vw, 40px)",
      }}
    >
      <div className="mx-auto" style={{ padding: "0 clamp(16px, 4vw, 40px)" }}>
        {/* Giant static wordmark — MAD-style viewport-filling text */}
        <p
          className="font-extrabold uppercase leading-[0.82] tracking-[-0.04em]"
          style={{
            fontSize: "clamp(6rem, 2rem + 22vw, 28rem)",
            color: "#1C1C1C",
            marginLeft: "-0.03em",
          }}
        >
          JB
        </p>

        {/* Summary line, right-aligned */}
        <p
          className="text-right font-semibold tracking-[-0.03em]"
          style={{
            margin: "0 0 clamp(8px, 2vw, 20px)",
            fontSize: "clamp(1rem, 0.8rem + 1.2vw, 2.1rem)",
          }}
        >
          Precision-engineered food processing machinery since 1945.
        </p>

        {/* Divider */}
        <div className="border-t border-[rgba(28,28,28,0.16)] my-8" />

        {/* 4-column footer links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Company */}
          <div>
            <h3
              className="font-semibold mb-4 text-[#1C1C1C]"
              style={{
                fontFamily: 'var(--font-mono, "Geist Mono", monospace)',
                fontSize: "0.8rem",
                letterSpacing: "0.01em",
                color: "rgba(28, 28, 28, 0.62)",
              }}
            >
              Company
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="#about"
                  className="text-[0.9375rem] text-[rgba(28,28,28,0.76)] hover:text-[#1C1C1C] transition-colors duration-250 no-underline"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#industries"
                  className="text-[0.9375rem] text-[rgba(28,28,28,0.76)] hover:text-[#1C1C1C] transition-colors duration-250 no-underline"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  href="#infrastructure"
                  className="text-[0.9375rem] text-[rgba(28,28,28,0.76)] hover:text-[#1C1C1C] transition-colors duration-250 no-underline"
                >
                  Infrastructure
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-[0.9375rem] text-[rgba(28,28,28,0.76)] hover:text-[#1C1C1C] transition-colors duration-250 no-underline"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3
              className="font-semibold mb-4"
              style={{
                fontFamily: 'var(--font-mono, "Geist Mono", monospace)',
                fontSize: "0.8rem",
                letterSpacing: "0.01em",
                color: "rgba(28, 28, 28, 0.62)",
              }}
            >
              Products
            </h3>
            <ul className="space-y-2.5">
              {productCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`#products`}
                    className="text-[0.9375rem] text-[rgba(28,28,28,0.76)] hover:text-[#1C1C1C] transition-colors duration-250 no-underline"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div>
            <h3
              className="font-semibold mb-4"
              style={{
                fontFamily: 'var(--font-mono, "Geist Mono", monospace)',
                fontSize: "0.8rem",
                letterSpacing: "0.01em",
                color: "rgba(28, 28, 28, 0.62)",
              }}
            >
              Location
            </h3>
            <address className="text-[0.9375rem] text-[rgba(28,28,28,0.76)] leading-relaxed not-italic max-w-[28ch]">
              {company.contact.address}
            </address>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="font-semibold mb-4"
              style={{
                fontFamily: 'var(--font-mono, "Geist Mono", monospace)',
                fontSize: "0.8rem",
                letterSpacing: "0.01em",
                color: "rgba(28, 28, 28, 0.62)",
              }}
            >
              Get in touch
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`tel:${company.contact.phone[0].replace(/\s/g, "")}`}
                  className="text-[0.9375rem] text-[rgba(28,28,28,0.76)] hover:text-[#1C1C1C] transition-colors duration-250 no-underline"
                >
                  {company.contact.phone[0]}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${company.contact.phone[1].replace(/\s/g, "")}`}
                  className="text-[0.9375rem] text-[rgba(28,28,28,0.76)] hover:text-[#1C1C1C] transition-colors duration-250 no-underline"
                >
                  {company.contact.phone[1]}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.contact.email}`}
                  className="text-[0.9375rem] text-[rgba(28,28,28,0.76)] hover:text-[#1C1C1C] transition-colors duration-250 no-underline"
                >
                  {company.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${company.contact.landline.replace(/\s/g, "")}`}
                  className="text-[0.9375rem] text-[rgba(28,28,28,0.76)] hover:text-[#1C1C1C] transition-colors duration-250 no-underline"
                >
                  Landline: {company.contact.landline}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-5 border-t border-[rgba(28,28,28,0.16)] flex flex-wrap items-center gap-x-[clamp(20px,3.4vw,56px)] gap-y-2.5 text-[0.9375rem]">
          <p className="text-[rgba(28,28,28,0.55)] text-[0.8rem]">
            &copy; 2024 JB Brothers. All rights reserved.
          </p>
          <p className="ml-auto font-semibold text-[#1C1C1C]">
            <span className="font-normal text-[rgba(28,28,28,0.55)] mr-1.5">
              Ahmedabad, IN
            </span>
            Since 1945
          </p>
        </div>
      </div>
    </footer>
  );
}
