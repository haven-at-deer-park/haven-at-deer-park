'use client';

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SpatialAerialTour from "@/components/SpatialAerialTour";
import BookingForm from "@/components/BookingForm";
import TestimonialsSection from "@/components/TestimonialsSection";
import UgcGallery from "@/components/UgcGallery";
import ApartmentCard from "@/components/ApartmentCard";
import { suites as featuredApartments } from "@/data/suites";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackAirbnbClick } from "@/hooks/useAnalytics";
import {
  ArrowRight,
  ArrowUpRight,
  Wifi,
  Utensils,
  Flame,
  Music,
  MapPin,
  Mountain,
} from "lucide-react";

export default function Index() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBottomCtaClick = () => {
    trackAirbnbClick({
      linkUrl: "https://www.airbnb.com/l/ZiLcS9MN",
      linkLocation: "bottom_cta",
      suite: "entire_place",
      linkLabel: t.home.cta.bookNow,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        {/* 2026 Spatial 6-Zone / 24-Photo Real Property Scroll Tour */}
        <SpatialAerialTour />

        {/* Suites Section */}
        <section id="suites" className="section bg-background border-t border-border/60">
          <div className="container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <span className="kicker-pill mb-4">{t.home.featuredApartments.subtitle}</span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                  {t.home.featuredApartments.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-muted-foreground">
                  {t.home.featuredApartments.description}
                </p>
              </div>
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                {t.home.featuredApartments.viewAll}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {featuredApartments.map((apartment) => (
                <ApartmentCard key={apartment.id} apartment={apartment} />
              ))}
            </div>
          </div>
        </section>

        {/* Booking Hub Section */}
        <section className="section bg-card/55 border-y border-border/60">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="kicker-pill mb-4">{t.home.booking.subtitle}</span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                  {t.home.booking.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {t.home.booking.description}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {t.home.booking.benefits.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-foreground/90">
                      <span className="h-5 w-5 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                        <ArrowRight className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <BookingForm />
            </div>
          </div>
        </section>

        {/* 12-Column Bento Amenities Grid */}
        <section id="amenities-bento" className="section bg-background">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="kicker-pill mb-4">{t.home.amenities.subtitle}</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                {t.home.amenities.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground">
                {t.home.amenities.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Photo-Backed Card 1: Covered Cedar Hot Tub */}
              <div className="md:col-span-7 relative min-h-[300px] overflow-hidden rounded-2xl border border-border bg-[#0B1410] group">
                <img
                  src="/images/DSC00046hdr.webp"
                  alt="Covered outdoor cedar hot tub at The Haven at Deer Park"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1410]/95 via-[#0B1410]/40 to-transparent" />
                <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 text-[#FAF7F2]">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#C8B273]/45 bg-[#0B1410]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#DFCA8B] mb-3">
                    <Flame className="h-3 w-3" />
                    Year-Round Outdoor Spa
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                    {t.home.amenities.features.hotTub.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#FAF7F2] max-w-lg [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                    {t.home.amenities.features.hotTub.description}
                  </p>
                </div>
              </div>

              {/* Photo-Backed Card 2: Stay+Play Media Lounge */}
              <div className="md:col-span-5 relative min-h-[300px] overflow-hidden rounded-2xl border border-border bg-[#0B1410] group">
                <img
                  src="/images/DSC00132.webp"
                  alt="Stay+Play Media Lounge with 3D LED Infinity Floor"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1410]/95 via-[#0B1410]/45 to-transparent" />
                <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 text-[#FAF7F2]">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#C8B273]/45 bg-[#0B1410]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#DFCA8B] mb-3">
                    <Music className="h-3 w-3" />
                    Soundproofed Recreation
                  </span>
                  <h3 className="font-serif text-2xl font-bold [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                    {t.home.amenities.features.entertainment.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#FAF7F2] [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                    {t.home.amenities.features.entertainment.description}
                  </p>
                </div>
              </div>

              {/* Glass Card 1: Lake & Mountain Views */}
              <div className="md:col-span-4 rounded-2xl border border-border bg-card p-6 flex flex-col justify-between">
                <div className="h-11 w-11 rounded-full bg-primary/15 text-primary flex items-center justify-center mb-4">
                  <Mountain className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    {t.home.amenities.features.lakeViews.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {t.home.amenities.features.lakeViews.description}
                  </p>
                </div>
              </div>

              {/* Glass Card 2: Full Kitchens & BBQ */}
              <div className="md:col-span-4 rounded-2xl border border-border bg-card p-6 flex flex-col justify-between">
                <div className="h-11 w-11 rounded-full bg-primary/15 text-primary flex items-center justify-center mb-4">
                  <Utensils className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    {t.home.amenities.features.kitchenBbq.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {t.home.amenities.features.kitchenBbq.description}
                  </p>
                </div>
              </div>

              {/* Glass Card 3: High-Speed Wi-Fi */}
              <div className="md:col-span-4 rounded-2xl border border-border bg-card p-6 flex flex-col justify-between">
                <div className="h-11 w-11 rounded-full bg-primary/15 text-primary flex items-center justify-center mb-4">
                  <Wifi className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground">
                    {t.home.amenities.features.wifi.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {t.home.amenities.features.wifi.description}
                  </p>
                </div>
              </div>

              {/* Full-Width Coordinates Banner */}
              <div className="md:col-span-12 rounded-2xl border border-primary/30 bg-card px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3">
                  <span className="h-10 w-10 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                      50.2547° N · 119.3358° W · 9194 Tronson Road, Vernon, BC V1H 1E2
                    </p>
                    <p className="text-sm font-medium text-foreground mt-0.5">
                      {t.home.amenities.features.location.description}
                    </p>
                  </div>
                </div>
                <Link
                  href="/amenities"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/70 px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/60 hover:text-primary shrink-0"
                >
                  All Amenities
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials (All 77 Verified Reviews) */}
        <TestimonialsSection />

        {/* Real Guest Video Gallery */}
        <UgcGallery />

        {/* Bottom CTA */}
        <section className="section bg-card/55 border-t border-border/60">
          <div className="container">
            <div className="glass-card p-8 sm:p-14 text-center max-w-4xl mx-auto">
              <span className="kicker-pill mb-4">Vernon · Okanagan Landing</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                {t.home.cta.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
                {t.home.cta.description}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="https://www.airbnb.com/l/ZiLcS9MN"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleBottomCtaClick}
                  data-analytics-location="bottom_cta"
                  data-suite="entire_place"
                  className="btn-primary inline-flex items-center gap-2 px-7 py-3"
                >
                  {t.home.cta.bookNow}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-6 py-3 text-sm font-semibold text-foreground hover:border-primary/60 hover:text-primary"
                >
                  {t.nav.gallery}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
