'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackAirbnbClick } from "@/hooks/useAnalytics";

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.apartments, path: "/booking" },
    { name: t.nav.amenities, path: "/amenities" },
    { name: t.nav.gallery, path: "/gallery" },
    { name: t.nav.contact, path: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 28);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleBookNowClick = (location: "header_book_now" | "mobile_menu") => {
    trackAirbnbClick({
      linkUrl: "https://www.airbnb.com/l/ZiLcS9MN",
      linkLocation: location,
      suite: "entire_place",
      linkLabel: t.nav.bookNow,
    });
  };

  return (
    <>
      <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-5 pointer-events-none">
        <div
          className={cn(
            "header-capsule pointer-events-auto mx-auto flex h-[58px] max-w-[1120px] items-center justify-between gap-2 rounded-full px-2.5 sm:px-3.5",
            scrolled && "is-scrolled"
          )}
        >
          {/* Brand Emblem */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 rounded-full pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-primary/55 bg-[#0B1410] p-1 shrink-0">
              <img
                src="/images/haven-stag-gold.png"
                alt="The Haven at Deer Park stag emblem"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-serif text-base font-bold tracking-tight text-foreground">
                The Haven
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-primary">
                at Deer Park
              </span>
            </span>
          </Link>

          {/* Desktop 5-Route Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={cn(
                    "whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors",
                    active
                      ? "bg-primary/15 text-primary border border-primary/35"
                      : "text-foreground/80 hover:text-primary hover:bg-secondary/60 border border-transparent"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageSelector />
            <ThemeToggle />
            <a
              href="https://www.airbnb.com/l/ZiLcS9MN"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleBookNowClick("header_book_now")}
              data-analytics-location="header_book_now"
              data-suite="entire_place"
              className="hidden sm:inline-flex items-center whitespace-nowrap rounded-full bg-primary px-4 py-2 text-xs font-semibold tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t.nav.bookNow}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-secondary/70 text-foreground hover:border-primary/60"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300",
          mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          className={cn(
            "fixed inset-y-0 right-0 flex h-[100dvh] w-4/5 max-w-sm flex-col justify-between bg-card border-l border-border p-6 pb-safe shadow-2xl transition-transform duration-300",
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="flex items-center justify-between mb-8">
              <span className="font-serif text-xl font-bold text-foreground">The Haven</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="space-y-2">
              {navLinks.map((link) => {
                const active = pathname === link.path;
                return (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                        active
                          ? "bg-primary/15 text-primary border border-primary/35"
                          : "text-foreground/85 hover:bg-secondary hover:text-primary"
                      )}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-3 pt-6 border-t border-border">
            <a
              href="https://www.airbnb.com/l/ZiLcS9MN"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                handleBookNowClick("mobile_menu");
                setMobileMenuOpen(false);
              }}
              data-analytics-location="mobile_menu"
              data-suite="entire_place"
              className="flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              {t.nav.bookNow}
            </a>
            <p className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              9194 Tronson Rd · Vernon, BC
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
