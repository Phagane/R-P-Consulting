import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Keeps "R & P" together so a heading never wraps between "R" and "& P". */
export function keepName(text: string) {
  return text.replace(/R & P/g, "R & P");
}

type HeadingProps = {
  eyebrow?: string;
  light?: string;
  bold: string;
  /** Put the bold part on its own line. */
  stacked?: boolean;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

/**
 * Signature heading: a light + bold title, then a short rule.
 * `tone="dark"` is for use on dark or photo backgrounds.
 */
export function SectionHeading({
  eyebrow,
  light,
  bold,
  stacked,
  intro,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  id,
  className = "",
}: HeadingProps) {
  const center = align === "center";
  const onDark = tone === "dark";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow mb-4 ${onDark ? "text-neutral-300" : "text-neutral-600"}`}>{eyebrow}</p>
      )}
      <Tag
        id={id}
        className={`text-3xl font-light sm:text-4xl lg:text-[2.75rem] ${onDark ? "text-white" : "text-neutral-900"}`}
      >
        {light && <>{keepName(light)}{stacked ? <br /> : " "}</>}
        <span className="font-bold">{keepName(bold)}</span>
      </Tag>
      <span className={`rule mt-6 ${center ? "mx-auto" : ""}`} aria-hidden="true" />
      {intro && (
        <div className={`mt-6 text-lg ${onDark ? "text-neutral-100" : "text-stone"}`}>{intro}</div>
      )}
    </div>
  );
}

export type Crumb = { href?: string; label: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-neutral-100">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-white" aria-hidden="true" />}
            {c.href ? (
              <Link href={c.href} className="underline-offset-4 hover:text-white hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-white">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
