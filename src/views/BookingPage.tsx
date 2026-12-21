'use client';

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { suites } from "@/data/suites";
import { trackAirbnbClick, getSuiteFromUrl } from "@/hooks/useAnalytics";
import {
  Users,
  Maximize,
  Check,
  ArrowUpRight,
  CalendarCheck,
  ShieldCheck,
  Bus,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const suiteDetails: Record<string, { heading: string; summary: string; idealFor: string }> = {
  "1": {
    heading: "7-Person Suite",
    summary:
      "Our 7-person suite has 2 bedrooms, 2 bathrooms, and a full kitchen, with modern amenities and mountain views. It has its own private entrance, air conditioning, and a smart TV.",
    idealFor: "Families, couples travelling together, and small groups of friends.",
  },
  "2": {
    heading: "12-Person Suite",
    summary:
      "The 12-person suite adds space for larger groups: 2 bedrooms, 3 bathrooms, a full kitchen, plus the Stay+Play Media Lounge guest suite and a walkout patio. On-site laundry included.",
    idealFor: "Extended families, reunions, and groups who want room to spread out.",
  },
  "3": {
    heading: "Entire Place",
    summary:
      "Book the whole 4,000 sq ft property exclusively: 4 bedrooms, 5 bathrooms, 2 full kitchens, Stay+Play Media Lounge with 3D LED Infinity Floor, walkout patio, and covered cedar hot tub for up to 20 guests.",
    idealFor: "Wellness retreats, family reunions, celebrations, and group getaways.",
  },
};

const benefits = [
  "Instant confirmation via Airbnb",
  "Family-run Okanagan hospitality",
  "Flexible 7, 12, or 20-guest layouts",
  "Covered cedar hot tub & 3D LED Infinity Floor",
  "Fully permitted and insured",
  "Superhost status with 77 five-star reviews",
  "Transportation services for up to 20 people available",
];

export default function BookingPage() {
  const handleBookClick = (link: string, label: string) => {
    trackAirbnbClick({
      linkUrl: link,
      linkLocation: "apartment_card",
      suite: getSuiteFromUrl(link),
      linkLabel: label,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 pt-24">
        <section className="py-14 md:py-20 border-b border-border/60">
          <div className="container max-w-4xl text-center">
            <span className="kicker-pill mb-4">Direct Airbnb Booking</span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground">
              Choose Your Suite
            </h1>
            <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
              Select the layout that fits your group at 9194 Tronson Road, Vernon, BC: 7-person
              suite, 12-person suite, or the entire 4,000 sq ft home for up to 20 guests.
            </p>
          </div>
        </section>

        {/* How Booking Works */}
        <section className="py-14">
          <div className="container max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  icon: <Users className="h-5 w-5" />,
                  title: "1. Pick your suite",
                  desc: "Compare the three options below by group size, bedrooms, bathrooms, and amenities.",
                },
                {
                  icon: <CalendarCheck className="h-5 w-5" />,
                  title: "2. Check dates on Airbnb",
                  desc: "Each suite links directly to its official Airbnb listing with live rates and availability.",
                },
                {
                  icon: <ShieldCheck className="h-5 w-5" />,
                  title: "3. Reserve securely",
                  desc: "Complete your booking securely through Airbnb for instant confirmation.",
                },
              ].map((step) => (
                <div key={step.title} className="glass-card p-6">
                  <div className="mb-4 p-2.5 w-fit rounded-full bg-primary/15 text-primary">
                    {step.icon}
                  </div>
                  <h2 className="font-serif text-xl font-bold mb-2">{step.title}</h2>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Suites List */}
        <section className="py-14 bg-card/55 border-y border-border/60">
          <div className="container max-w-5xl space-y-8">
            {suites.map((suite) => {
              const details = suiteDetails[suite.id];
              const label = `Book ${details.heading}`;
              return (
                <article
                  key={suite.id}
                  className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg flex flex-col md:flex-row"
                >
                  <div className="md:w-2/5 h-64 md:h-auto bg-[#0B1410]">
                    <img
                      src={suite.image}
                      alt={`${details.heading} at The Haven at Deer Park, Vernon BC`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:p-8 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                        {details.heading}
                      </h2>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">
                        {suite.location}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-primary" /> Up to {suite.capacity} guests
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Maximize className="h-3.5 w-3.5 text-primary" /> {suite.size.toLocaleString()} sq ft
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {details.summary}
                    </p>
                    <p className="text-xs text-foreground/85 mb-4">
                      <span className="font-semibold text-primary">Ideal for:</span> {details.idealFor}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {suite.features.map((feature) => (
                        <li key={feature} className="flex items-center text-xs text-foreground/85">
                          <Check className="h-3.5 w-3.5 mr-2 text-primary shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto">
                      <a
                        href={suite.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleBookClick(suite.externalLink!, label)}
                        data-analytics-location="apartment_card"
                        data-suite={getSuiteFromUrl(suite.externalLink!)}
                        className="btn-primary inline-flex items-center gap-2"
                      >
                        Check availability on Airbnb
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Benefits & Group Transport */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-center mb-8">
              Why Guests Book The Haven at Deer Park
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start rounded-xl border border-border bg-card p-4 text-sm">
                  <Check className="h-4 w-4 mr-3 mt-0.5 text-primary shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="glass-card p-7 sm:p-9 text-center">
              <Bus className="h-7 w-7 text-primary mx-auto mb-3" />
              <h3 className="font-serif text-2xl font-bold mb-3">
                Group Bookings and Transportation
              </h3>
              <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                Planning a family reunion, wellness retreat, or group getaway? Booking the Entire
                Place gives up to 20 guests access to every suite, both kitchens, the Stay+Play Media
                Lounge, and the covered cedar hot tub. Reach out before booking to discuss group
                logistics and transportation options.
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl border border-border bg-secondary/50 p-3 flex flex-col items-center">
                  <MapPin className="h-4 w-4 mb-1.5 text-primary" />
                  9194 Tronson Rd, Vernon, BC V1H 1E2
                </div>
                <a
                  href="tel:+17787739915"
                  className="rounded-xl border border-border bg-secondary/50 p-3 flex flex-col items-center hover:border-primary/60 hover:text-primary"
                >
                  <Phone className="h-4 w-4 mb-1.5 text-primary" />
                  +1 778-773-9915
                </a>
                <a
                  href="mailto:info@havenatdeerpark.com"
                  className="rounded-xl border border-border bg-secondary/50 p-3 flex flex-col items-center hover:border-primary/60 hover:text-primary break-all"
                >
                  <Mail className="h-4 w-4 mb-1.5 text-primary" />
                  info@havenatdeerpark.com
                </a>
              </div>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-border bg-secondary/70 px-6 py-2.5 text-sm font-semibold hover:border-primary/60 hover:text-primary"
                >
                  Send us a message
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
