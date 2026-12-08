"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { Logo } from "./Logo";
import { ServiceMark, type ProductLogo } from "./ServiceMark";

type Child = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  logos?: ProductLogo[];
};
type NavItem = { href: string; label: string; children?: Child[]; allLabel?: string };

const nav: NavItem[] = [
  { href: "/about/", label: "About Us" },
  {
    href: "/services/",
    label: "Services",
    allLabel: "View all services",
    children: services.map((s) => ({ href: `/services/${s.slug}/`, label: s.name, icon: s.icon, logos: s.logos })),
  },
  {
    href: "/industries/",
    label: "Industries",
    allLabel: "View all industries",
    children: industries.map((i) => ({ href: `/industries/${i.slug}/`, label: i.name, icon: i.icon })),
  },
  { href: "/contact/", label: "Contact Us" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  // Escape closes menus; clicking outside closes dropdowns.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Lock page scroll behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Every menu link closes the menus. If it points at the page we're already on,
  // Next.js won't navigate, so scroll back to the top instead of appearing to do nothing.
  const onNavClick = (href: string) => {
    setMobileOpen(false);
    setOpenMenu(null);
    if (pathname === href || pathname === href.replace(/\/$/, "")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);
  const linkState = (href: string) =>
    isActive(href) ? "text-white underline decoration-2 underline-offset-[10px]" : "text-neutral-200";
  const solid = scrolled || mobileOpen || openMenu !== null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        solid ? "bg-neutral-950 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)]" : "bg-gradient-to-b from-neutral-950/80 to-transparent"
      }`}
    >
      <nav ref={navRef} aria-label="Main" className="container-site flex h-20 items-center justify-between gap-6 lg:h-24">
        <Link href="/" onClick={() => onNavClick("/")} aria-label="R & P Consulting home" className="rounded-md">
          <Logo />
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <div className="flex items-center">
                  <Link href={item.href} onClick={() => onNavClick(item.href)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative py-3 pl-4 font-heading text-[0.95rem] font-semibold transition-colors duration-200 hover:text-white ${linkState(item.href)}`}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={openMenu === item.label}
                    aria-controls={`menu-${item.label}`}
                    aria-label={`${item.label} menu`}
                    onClick={() => setOpenMenu((m) => (m === item.label ? null : item.label))}
                    className="inline-flex h-11 w-8 cursor-pointer items-center justify-center text-white hover:text-neutral-300"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${openMenu === item.label ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div
                  id={`menu-${item.label}`}
                  hidden={openMenu !== item.label}
                  className="absolute top-full left-1/2 w-[34rem] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-lg bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/5">
                    <ul className="grid grid-cols-2 gap-1 p-4">
                      {item.children.map(({ href, label, icon, logos }) => (
                        <li key={href}>
                          <Link href={href} onClick={() => onNavClick(href)}
                            aria-current={pathname === href ? "page" : undefined}
                            className="flex min-h-12 items-center gap-3 rounded-md px-3 py-2.5 font-heading text-[0.92rem] font-semibold text-neutral-900 transition-colors duration-150 hover:bg-neutral-50"
                          >
                            <span className="inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-md bg-neutral-50 px-1.5 text-neutral-700">
                              <ServiceMark icon={icon} logos={logos} logoClass="h-5" iconClass="h-[1.1rem] w-[1.1rem]" />
                            </span>
                            {label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link href={item.href} onClick={() => onNavClick(item.href)}
                      className="flex items-center justify-between bg-ivory px-7 py-4 font-heading text-sm font-semibold text-neutral-600 hover:text-neutral-900"
                    >
                      {item.allLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </li>
            ) : (
              <li key={item.href}>
                <Link href={item.href} onClick={() => onNavClick(item.href)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`px-4 py-3 font-heading text-[0.95rem] font-semibold transition-colors duration-200 hover:text-white ${linkState(item.href)}`}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-2">
          <Link href="/contact/" onClick={() => onNavClick("/contact/")} className="btn btn-white hidden sm:inline-flex">
            Book a consultation
          </Link>
          <button
            type="button"
            className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-md text-white hover:bg-white/10 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto overscroll-contain border-t border-white/10 bg-neutral-950 lg:hidden"
      >
        <ul className="container-site py-4">
          {nav.map((item) =>
            item.children ? (
              <li key={item.href} className="border-b border-white/10">
                <details className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-heading text-lg font-semibold text-white [&::-webkit-details-marker]:hidden">
                    {item.label}
                    <ChevronDown className="h-5 w-5 text-white transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <ul className="pb-3 pl-2">
                    <li>
                      <Link href={item.href} onClick={() => onNavClick(item.href)} className="flex min-h-11 items-center font-semibold text-neutral-300">
                        {item.allLabel}
                      </Link>
                    </li>
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} onClick={() => onNavClick(c.href)} className="flex min-h-11 items-center text-neutral-100 hover:text-white">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ) : (
              <li key={item.href} className="border-b border-white/10">
                <Link href={item.href} onClick={() => onNavClick(item.href)} className="flex min-h-14 items-center font-heading text-lg font-semibold text-white">
                  {item.label}
                </Link>
              </li>
            ),
          )}
          <li className="pt-5 sm:hidden">
            <Link href="/contact/" onClick={() => onNavClick("/contact/")} className="btn btn-white w-full">
              Book a consultation
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
