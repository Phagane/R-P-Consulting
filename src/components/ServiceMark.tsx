import type { LucideIcon } from "lucide-react";

export type ProductLogo = { src: string; name: string };

type Props = {
  icon: LucideIcon | React.ComponentType<{ className?: string }>;
  logos?: ProductLogo[];
  /** Height classes for the product logos, e.g. "h-8". */
  logoClass?: string;
  /** Size and colour classes for the fallback line icon. */
  iconClass?: string;
};

/**
 * A service's visual mark: the product logos of the Microsoft products it covers,
 * or its line icon when the service isn't tied to a specific product.
 * The logos only identify the products; they don't imply any partnership.
 * They're decorative (alt="") because the service name always sits next to them.
 */
export function ServiceMark({ icon: Icon, logos, logoClass = "h-8", iconClass = "h-7 w-7" }: Props) {
  if (logos?.length) {
    return (
      <span className="inline-flex items-center gap-2">
        {logos.map((l) => (
          // eslint-disable-next-line @next/next/no-img-element -- small static SVGs, no optimisation needed
          <img key={l.src} src={l.src} alt="" title={l.name} className={`${logoClass} w-auto`} />
        ))}
      </span>
    );
  }
  return <Icon className={iconClass} aria-hidden="true" />;
}
