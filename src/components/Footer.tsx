'use client';

import Link from "next/link";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackAirbnbClick } from "@/hooks/useAnalytics";

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const handleFooterBookClick = () => {
    trackAirbnbClick({
      linkUrl: "https://www.airbnb.com/l/ZiLcS9MN",
      linkLocation: "footer_cta",
      suite: "entire_place",
      linkLabel: "Book Entire Place on Airbnb",
    });
  };

  return (
    <footer className="relative bg-card text-card-foreground border-t border-border pt-20 pb-24 sm:pb-12 overflow-hidden">
      <div className="container">
        {/* Monumental Display Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-border/70">
          <div className="max-w-2xl">
            <span className="kicker-pill mb-4">
              50.2547° N · 119.3358° W · Vernon, BC
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] text-foreground">
              The Haven <span className="italic text-primary">at Deer Park</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-xl">
              {t.footer.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.airbnb.com/l/ZiLcS9MN"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleFooterBookClick}
              data-analytics-location="footer_cta"
              data-suite="entire_place"
              className="btn-primary inline-flex items-center gap-2"
            >
              <span>{t.nav.bookNow}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              {t.nav.contact}
            </Link>
          </div>
        </div>

        {/* Links & Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-primary/55 bg-[#0B1410] p-1 shrink-0">
                <img
                  src="/images/haven-stag-gold.png"
                  alt="The Haven at Deer Park emblem"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-serif text-lg font-bold leading-none">Stay+Play</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary mt-1">
                  Okanagan Group Retreat
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-5">
              <a
                href="https://www.facebook.com/havenatdeerpark"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2.5 rounded-full border border-border/70 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/havenatdeerpark/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-full border border-border/70 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@HavenatDeerPark"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-2.5 rounded-full border border-border/70 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/havenatdeerpark"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="p-2.5 rounded-full border border-border/70 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@HavenatDeerPark"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="p-2.5 rounded-full border border-border/70 text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: t.nav.home, path: "/" },
                { name: t.nav.apartments, path: "/booking" },
                { name: t.nav.amenities, path: "/amenities" },
                { name: t.nav.gallery, path: "/gallery" },
                { name: t.nav.contact, path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-4">
              {t.footer.contact}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <span className="text-muted-foreground">
                  9194 Tronson Road
                  <br />
                  Vernon, BC V1H 1E2, Canada
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="tel:+17787739915"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  +1 778-773-9915
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="mailto:info@havenatdeerpark.com"
                  className="text-muted-foreground hover:text-primary transition-colors break-all"
                >
                  info@havenatdeerpark.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/70 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>&copy; {currentYear} The Haven at Deer Park. {t.footer.allRights}</p>
          <p className="font-mono uppercase tracking-[0.12em]">
            Okanagan Landing · Direct Airbnb Superhost Booking
          </p>
        </div>
      </div>
    </footer>
  );
}
