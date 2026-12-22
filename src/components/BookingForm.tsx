'use client';

import { Users, Maximize, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { suites } from "@/data/suites";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackAirbnbClick, getSuiteFromUrl } from "@/hooks/useAnalytics";

export default function BookingForm() {
  const { t } = useLanguage();

  const handleSuiteClick = (url: string, label: string) => {
    trackAirbnbClick({
      linkUrl: url,
      linkLocation: "booking_form",
      suite: getSuiteFromUrl(url),
      linkLabel: label,
    });
  };

  return (
    <div className="glass-card p-6 sm:p-8 space-y-5">
      <div>
        <span className="kicker-pill mb-3">Live Airbnb Availability</span>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
          {t.bookingForm.title}
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Select your group size to view live rates, dates, and instant confirmation directly on Airbnb.
        </p>
      </div>

      <div className="space-y-3">
        {suites.map((suite) => {
          const suiteKey = getSuiteFromUrl(suite.externalLink || "");
          return (
            <a
              key={suite.id}
              href={suite.externalLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleSuiteClick(suite.externalLink || "", suite.name)}
              data-analytics-location="booking_form"
              data-suite={suiteKey}
              className="group flex items-center justify-between gap-4 rounded-xl border border-border/80 bg-secondary/45 p-4 transition-all hover:border-primary/60 hover:bg-secondary/80"
            >
              <div className="min-w-0">
                <p className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {suite.name === "Entire Place" ? "Entire Place (Up to 20)" : suite.name}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-primary" />
                    Up to {suite.capacity} guests
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Maximize className="h-3.5 w-3.5 text-primary" />
                    {suite.size.toLocaleString()} sq ft
                  </span>
                </div>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-opacity group-hover:opacity-90">
                Check Dates
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          );
        })}
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground border-t border-border/60">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
          Superhost Verified
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
          77 Five-Star Reviews
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
          Instant Booking
        </span>
      </div>
    </div>
  );
}
