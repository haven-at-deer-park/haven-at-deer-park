'use client';

import { Users, Maximize, MapPin, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackAirbnbClick, getSuiteFromUrl } from "@/hooks/useAnalytics";

export interface ApartmentProps {
  id: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  size: number;
  image: string;
  location: string;
  features: string[];
  externalLink?: string;
}

export default function ApartmentCard({ apartment }: { apartment: ApartmentProps }) {
  const { t, language } = useLanguage();

  const descriptions = t.apartmentDescriptions as Record<string, { name: string; description: string }>;
  const translatedName =
    language !== "en" && descriptions[apartment.id]?.name
      ? descriptions[apartment.id].name
      : apartment.name;

  const translatedDescription =
    language !== "en" && descriptions[apartment.id]?.description
      ? descriptions[apartment.id].description
      : apartment.description;

  const handleCardClick = () => {
    if (apartment.externalLink) {
      trackAirbnbClick({
        linkUrl: apartment.externalLink,
        linkLocation: "apartment_card",
        suite: getSuiteFromUrl(apartment.externalLink),
        linkLabel: `${translatedName} - ${t.apartments.filters.viewDetails}`,
      });
    }
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-lg transition-all duration-300 hover:border-primary/50 hover:shadow-2xl">
      <div className="relative h-64 overflow-hidden bg-[#0B1410]">
        <img
          src={apartment.image}
          alt={translatedName}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1410]/90 via-[#0B1410]/20 to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8B273]/45 bg-[#0B1410]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#DFCA8B] backdrop-blur-md">
            <MapPin className="h-3 w-3" />
            {apartment.location}
          </span>
        </div>
        <div className="absolute bottom-4 left-5 right-5 text-[#FAF7F2]">
          <h3 className="font-serif text-2xl font-bold leading-tight">{translatedName}</h3>
          <div className="mt-1.5 flex items-center gap-4 text-xs text-[#FAF7F2]/85">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-[#DFCA8B]" />
              Up to {apartment.capacity} {t.apartments.filters.guests}
            </span>
            <span className="inline-flex items-center gap-1">
              <Maximize className="h-3.5 w-3.5 text-[#DFCA8B]" />
              {apartment.size.toLocaleString()} sq ft
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {translatedDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {apartment.features.slice(0, 4).map((feature) => (
            <span
              key={feature}
              className="rounded-full border border-border/80 bg-secondary/60 px-2.5 py-1 text-[11px] font-medium text-foreground/85"
            >
              {feature}
            </span>
          ))}
          {apartment.features.length > 4 && (
            <span className="rounded-full border border-border/60 px-2.5 py-1 text-[11px] text-muted-foreground">
              +{apartment.features.length - 4} {t.apartments.filters.more}
            </span>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Live rates on Airbnb
          </span>
          <a
            href={apartment.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCardClick}
            data-analytics-location="apartment_card"
            data-suite={getSuiteFromUrl(apartment.externalLink || "")}
            className="btn-primary inline-flex items-center gap-1.5 text-xs px-4 py-2"
          >
            {t.apartments.filters.viewDetails}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
