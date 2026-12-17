"use client";

import { useState } from "react";
import Reveal from "@/components/animations/Reveal";
import AnimatedHeading from "@/components/animations/AnimatedHeading";
import Button from "@/components/ui/Button";
import { company } from "@/data/company";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${company.contact.email}?subject=${encodeURIComponent(formData.subject || "Website Inquiry")}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\n${formData.message}`
    )}`;
    window.open(mailtoLink);
  };

  return (
    <section
      className="relative"
      id="contact"
      style={{
        padding: "var(--space-section) var(--gutter)",
        background: "var(--base)",
        color: "#ffffff",
      }}
    >
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-10">
        <div className="md:sticky md:top-32 md:self-start">
          <Reveal>
            <p
              className="mb-[18px]"
              style={{
                fontFamily: "var(--font-mono, ui-monospace, monospace)",
                fontSize: "0.8rem",
                fontWeight: 500,
                color: "rgba(255,255,255,0.6)",
              }}
            >
              Get In Touch
            </p>
            <AnimatedHeading
              style={{
                fontSize: "var(--text-display)",
                lineHeight: 0.95,
                fontWeight: 700,
                letterSpacing: "-0.045em",
                maxWidth: "10ch",
              }}
            >
              Let&apos;s Talk
            </AnimatedHeading>
            <p
              className="mt-6 mb-10"
              style={{
                maxWidth: "38ch",
                fontSize: "1.0625rem",
                lineHeight: 1.55,
                color: "rgba(255,255,255,0.78)",
              }}
            >
              Ready to discuss your sterilization and processing needs? Our team of engineers is here to help.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid gap-6">
              <div className="pt-4 border-t border-white/[0.14]">
                <span
                  className="block mb-1"
                  style={{
                    fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    fontSize: "0.74rem",
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  Email
                </span>
                <a
                  href={`mailto:${company.contact.email}`}
                  className="text-white hover:text-[var(--color-hero)] transition-colors"
                  style={{ fontSize: "1.0625rem" }}
                >
                  {company.contact.email}
                </a>
              </div>
              <div className="pt-4 border-t border-white/[0.14]">
                <span
                  className="block mb-1"
                  style={{
                    fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    fontSize: "0.74rem",
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  Phone
                </span>
                <div className="grid gap-1.5">
                  {company.contact.phone.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s/g, "")}`}
                      className="text-white hover:text-[var(--color-hero)] transition-colors block"
                      style={{ fontSize: "1.0625rem" }}
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-white/[0.14]">
                <span
                  className="block mb-1"
                  style={{
                    fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    fontSize: "0.74rem",
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  Address
                </span>
                <p style={{ fontSize: "1.0625rem", lineHeight: 1.45, color: "rgba(255,255,255,0.86)" }}>
                  {company.contact.address}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <form
            onSubmit={handleSubmit}
            className="md:border-l md:border-white/[0.14] md:pl-10"
          >
            <div className="grid gap-8">
              {[
                { name: "name", label: "Full Name", type: "text" },
                { name: "email", label: "Email", type: "email" },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "subject", label: "Subject", type: "text" },
              ].map((field) => (
                <div key={field.name} className="relative">
                  <label
                    htmlFor={field.name}
                    className="block mb-2"
                    style={{
                      fontFamily: "var(--font-mono, ui-monospace, monospace)",
                      fontSize: "0.74rem",
                      color: "rgba(255,255,255,0.5)",
                    }}
                  >
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    id={field.name}
                    name={field.name}
                    value={formData[field.name as keyof typeof formData]}
                    onChange={handleChange}
                    required={field.name !== "phone"}
                    className="w-full bg-transparent pb-3 text-white text-[1.0625rem] border-b border-white/20 focus:border-[var(--color-hero)] outline-none transition-colors duration-300 placeholder:text-white/25"
                    placeholder={`Your ${field.label.toLowerCase()}`}
                  />
                </div>
              ))}
              <div className="relative">
                <label
                  htmlFor="message"
                  className="block mb-2"
                  style={{
                    fontFamily: "var(--font-mono, ui-monospace, monospace)",
                    fontSize: "0.74rem",
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full bg-transparent pb-3 text-white text-[1.0625rem] border-b border-white/20 focus:border-[var(--color-hero)] outline-none transition-colors duration-300 resize-none placeholder:text-white/25"
                  placeholder="Tell us about your requirements"
                />
              </div>
            </div>
            <div className="mt-10">
              <Button type="submit" variant="solid">
                Send Message
              </Button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
