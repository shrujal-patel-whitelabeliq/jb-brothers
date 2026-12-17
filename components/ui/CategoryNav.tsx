"use client";

import { useEffect, useState } from "react";

interface CategoryNavProps {
  items: ReadonlyArray<{ slug: string; name: string }>;
}

/** Sticky category bar; highlights the category currently in view and smooth-scrolls on click. */
export default function CategoryNav({ items }: CategoryNavProps) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const i of items) {
        const el = document.getElementById(i.slug);
        if (el && el.getBoundingClientRect().top <= line) current = i.slug;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav
      aria-label="Product categories"
      className="sticky top-[72px] z-30 border-b"
      style={{
        padding: "0 var(--gutter)",
        background: "rgba(28,28,28,0.94)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderColor: "rgba(255,255,255,0.1)",
      }}
    >
      <div className="mx-auto flex max-w-[1400px] gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((cat) => {
          const on = active === cat.slug;
          return (
            <a
              key={cat.slug}
              href={`#${cat.slug}`}
              aria-current={on ? "true" : undefined}
              className="flex-none whitespace-nowrap border px-4 py-2 text-sm transition-colors duration-300"
              style={{
                borderColor: on ? "var(--color-hero)" : "rgba(255,255,255,0.22)",
                background: on ? "var(--color-hero)" : "transparent",
                color: on ? "#141414" : "#ffffff",
                fontWeight: on ? 600 : 400,
              }}
            >
              {cat.name}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
