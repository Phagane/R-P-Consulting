type LogoProps = {
  /** "light" = white text for dark backgrounds; "dark" = black text for light backgrounds. */
  tone?: "light" | "dark";
  className?: string;
};

/** R & P Consulting wordmark (text only). */
export function Logo({ tone = "light", className = "" }: LogoProps) {
  const color = tone === "light" ? "text-white" : "text-neutral-950";
  return (
    <span className={`font-heading text-xl whitespace-nowrap tracking-tight sm:text-[1.35rem] ${color} ${className}`}>
      <span className="font-bold">R &amp; P</span> <span className="font-light">Consulting</span>
    </span>
  );
}
