"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { TechunivLogo } from "./TechunivLogo";

const CENTER_LINKS = [
  { href: "/realisations", label: "Réalisations" },
  { href: "/rd", label: "R&D" },
  { href: "/blog", label: "Blog" },
  { href: "/mot-du-freelancer", label: "Mot du freelancer" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-3 z-50 px-3 sm:px-6 lg:px-8 pointer-events-none">
      <header
        className={`pointer-events-auto mx-auto w-full max-w-7xl rounded-full border transition-all duration-300 ease-out backdrop-blur-md ${
          scrolled
            ? "border-slate-200/95 bg-white/95 shadow-lg shadow-slate-900/5"
            : "border-slate-200/85 bg-white/85 shadow-sm"
        }`}
      >
        <nav
          className="relative flex h-16 w-full items-center justify-between px-4 md:h-14 md:px-6 rounded-full"
          aria-label="Navigation principale"
        >
          {/* Left: Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 hover:opacity-90 transition-opacity z-10"
          >
            <div className="inline-flex items-center gap-2.5 select-none">
              <TechunivLogo className="h-8 w-8 shrink-0" />
              <span className="font-black text-xl sm:text-2xl tracking-tight text-slate-950">
                TECH<span className="text-sky-600">UNIV</span>
              </span>
            </div>
          </Link>

          {/* Center: Floating Pill Links */}
          <div className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {CENTER_LINKS.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap px-3.5 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                    active
                      ? "bg-sky-50 text-sky-700 font-semibold"
                      : "text-slate-700 hover:text-sky-700 hover:bg-slate-100/80"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right: Dual Pill CTAs */}
          <div className="hidden lg:flex items-center gap-2.5 z-10">
            <Link
              href="/e-learning"
              className={`inline-flex items-center justify-center whitespace-nowrap tracking-tight border backdrop-blur-xs h-10 rounded-full px-5 text-sm font-semibold transition-all shadow-xs active:scale-[0.98] ${
                pathname.startsWith("/e-learning")
                  ? "border-sky-500 bg-sky-50 text-sky-700"
                  : "border-slate-200 bg-white/80 hover:bg-white text-slate-800 hover:text-sky-700 hover:border-slate-300"
              }`}
            >
              E-learning
            </Link>
            <Link
              href="/besoins-clients"
              className="inline-flex items-center justify-center whitespace-nowrap tracking-tight h-10 bg-sky-600 hover:bg-sky-700 text-white rounded-full px-5 text-sm font-semibold shadow-md shadow-sky-600/20 hover:shadow-lg hover:shadow-sky-600/25 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] transition-all"
            >
              Démarrer un projet
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Ouvrir le menu"
              aria-expanded={mobileOpen}
              className="p-2 text-slate-700 hover:text-sky-700 hover:bg-slate-100 rounded-full transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Floating Dropdown Card */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 w-full max-w-7xl rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                pathname === "/"
                  ? "bg-sky-50 text-sky-700"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              Accueil
            </Link>
            {CENTER_LINKS.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-sky-50 text-sky-700"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-slate-100 pt-3">
              <Link
                href="/e-learning"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center h-10 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                E-learning
              </Link>
              <Link
                href="/besoins-clients"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center h-10 rounded-full bg-sky-600 px-5 text-sm font-semibold text-white shadow-md shadow-sky-600/20 hover:bg-sky-700"
              >
                Démarrer un projet
              </Link>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
