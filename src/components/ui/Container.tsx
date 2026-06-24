import type { ElementType, ReactNode } from "react";

export function Container({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return <Tag className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</Tag>;
}

export function Section({
  id,
  children,
  className = "",
  surface = "default",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  surface?: "default" | "muted" | "brand";
}) {
  const surfaces: Record<string, string> = {
    default: "",
    muted: "bg-black/[0.025]",
    brand: "bg-brand text-on-brand",
  };
  return (
    <section id={id} className={`scroll-mt-20 py-20 sm:py-28 ${surfaces[surface]} ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignment = align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";
  return (
    <div className={`mb-12 ${alignment}`}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-brand-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-ink/70">{description}</p>
      ) : null}
    </div>
  );
}
