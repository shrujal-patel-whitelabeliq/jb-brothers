import Stagger from "@/components/animations/Stagger";
import { company } from "@/data/company";

const MONO = "var(--font-mono, ui-monospace, monospace)";
const { contact } = company;

const ICON = {
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
};

const tiles = [
  {
    icon: ICON.phone,
    label: "Call us",
    lines: [...contact.phone, contact.landline],
    href: `tel:${contact.phone[0].replace(/\s/g, "")}`,
  },
  { icon: ICON.mail, label: "Email us", lines: [contact.email], href: `mailto:${contact.email}` },
  {
    icon: ICON.pin,
    label: "Visit us",
    lines: [contact.address],
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`,
    external: true,
  },
];

/** Light strip of three large tap targets: call, email, visit. */
export default function QuickContact() {
  return (
    <section style={{ background: "var(--paper)", color: "var(--paper-ink)", padding: "clamp(3.5rem, 2rem + 5vw, 6.5rem) var(--gutter)" }}>
      <Stagger className="mx-auto grid max-w-[1400px] gap-5 md:grid-cols-3">
        {tiles.map((t) => (
          <a
            key={t.label}
            href={t.href}
            {...(t.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden border p-7 transition-colors duration-500 hover:bg-[#1C1C1C]"
            style={{ borderColor: "var(--paper-rule)" }}
          >
            <span className="flex items-center justify-between">
              <span
                className="flex h-14 w-14 items-center justify-center rounded-full transition-colors duration-500 group-hover:bg-[var(--color-hero)]"
                style={{ background: "#1C1C1C", color: "var(--color-hero)" }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-colors duration-500 group-hover:text-[#141414]">
                  <path d={t.icon} />
                </svg>
              </span>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="-rotate-45 text-[#1C1C1C] transition-all duration-500 group-hover:rotate-0 group-hover:text-white">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
            <span className="mt-8 block">
              <span className="block text-[0.75rem] uppercase tracking-[0.16em] transition-colors duration-500 group-hover:text-white/60" style={{ fontFamily: MONO, color: "var(--paper-grey)" }}>
                {t.label}
              </span>
              <span className="mt-3 grid gap-1 text-[clamp(1.05rem,0.9rem+0.6vw,1.35rem)] font-semibold leading-snug transition-colors duration-500 group-hover:text-white">
                {t.lines.map((l) => (
                  <span key={l} className="break-words">
                    {l}
                  </span>
                ))}
              </span>
            </span>
          </a>
        ))}
      </Stagger>
    </section>
  );
}
