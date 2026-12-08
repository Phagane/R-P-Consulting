import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { Logo } from "./Logo";

const socialIcons = {
  linkedin: {
    label: "LinkedIn",
    path: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  },
  facebook: {
    label: "Facebook",
    path: "M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.62 23.1 24 18.1 24 12.07z",
  },
  instagram: {
    label: "Instagram",
    // Rounded camera outline, lens ring and viewfinder dot (drawn with the even-odd fill rule).
    path: "M7 0h10a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7zM7 2.2A4.8 4.8 0 0 0 2.2 7v10A4.8 4.8 0 0 0 7 21.8h10a4.8 4.8 0 0 0 4.8-4.8V7A4.8 4.8 0 0 0 17 2.2zM12 6.2a5.8 5.8 0 1 1 0 11.6a5.8 5.8 0 1 1 0-11.6zM12 8.4a3.6 3.6 0 1 0 0 7.2a3.6 3.6 0 1 0 0-7.2zM18.3 4.3a1.4 1.4 0 1 1 0 2.8a1.4 1.4 0 1 1 0-2.8z",
    evenOdd: true,
  },
  x: {
    label: "X (Twitter)",
    path: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z",
  },
} as const;

const linkCls = "inline-flex min-h-9 items-center text-neutral-100 transition-colors duration-150 hover:text-neutral-300";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = (Object.keys(socialIcons) as (keyof typeof socialIcons)[]).filter((k) => site.social[k]);

  return (
    <footer className="bg-neutral-950 text-neutral-100">
      <div className="h-1 bg-gradient-to-r from-neutral-800 via-neutral-500 to-neutral-800" />
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs">
            Independent IT consultancy specialising in Microsoft, cloud and AI, built around your business.
          </p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {socials.map((k) => (
                <li key={k}>
                  <a
                    href={site.social[k]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${socialIcons[k].label}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-white transition-colors duration-200 hover:border-white hover:text-neutral-300"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                      <path d={socialIcons[k].path} fillRule={"evenOdd" in socialIcons[k] ? "evenodd" : undefined} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="eyebrow text-xs text-neutral-300">Services</h2>
          <ul className="mt-5 space-y-1">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className={linkCls}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className="eyebrow text-xs text-neutral-300">Industries</h2>
          <ul className="mt-5 space-y-1">
            {industries.map((i) => (
              <li key={i.slug}>
                <Link href={`/industries/${i.slug}/`} className={linkCls}>{i.name}</Link>
              </li>
            ))}
          </ul>
          <h2 className="eyebrow mt-8 text-xs text-neutral-300">Company</h2>
          <ul className="mt-5 space-y-1">
            <li><Link href="/about/" className={linkCls}>About us</Link></li>
            <li><Link href="/contact/" className={linkCls}>Contact us</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow text-xs text-neutral-300">Find us here</h2>
          <address className="mt-5 space-y-4 not-italic">
            <p className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
              {site.contact.address}
            </p>
            <p className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
              <a href={`tel:${site.contact.phoneLink}`} className="hover:text-neutral-300">
                {site.contact.phone}
              </a>
            </p>
            <p className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
              <a href={`mailto:${site.contact.email}`} className="break-all hover:text-neutral-300">
                {site.contact.email}
              </a>
            </p>
          </address>
          <Link href="/contact/" className="btn btn-white mt-7">
            Book a consultation
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-start justify-between gap-4 py-6 text-sm sm:flex-row sm:items-center">
          <p>&copy; {year} {site.name}. All rights reserved.</p>
          <a href="#main" className="inline-flex min-h-11 items-center gap-2 hover:text-neutral-300">
            Back to top <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
