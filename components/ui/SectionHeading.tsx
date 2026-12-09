interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      {label && (
        <p
          className="mb-[18px]"
          style={{
            fontFamily: "var(--font-mono, ui-monospace, 'SF Mono', Menlo, Consolas, monospace)",
            fontSize: "0.8rem",
            fontWeight: 500,
            letterSpacing: "0.01em",
            color: light ? "rgba(28, 28, 28, 0.62)" : "rgba(255, 255, 255, 0.6)",
          }}
        >
          {label}
        </p>
      )}
      <h2
        style={{
          fontSize: "var(--text-heading)",
          lineHeight: 0.94,
          fontWeight: 700,
          letterSpacing: "-0.045em",
          color: light ? "var(--color-text-dark)" : "#ffffff",
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          className="mt-6"
          style={{
            fontSize: "1.0625rem",
            lineHeight: 1.55,
            color: light ? "rgba(28, 28, 28, 0.76)" : "rgba(255, 255, 255, 0.78)",
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
