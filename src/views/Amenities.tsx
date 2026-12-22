'use client';

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Dumbbell,
  Coffee,
  Utensils,
  Wine,
  Clock,
  Plane,
  Car as CarIcon,
  MapPin,
  Sparkles,
  Users,
  Music,
  BookOpen,
  Heart,
} from "lucide-react";

export default function Amenities() {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getIcon = (categoryName: string, index: number) => {
    const icons = {
      wellness: [<Heart key={0} className="h-5 w-5" />, <Dumbbell key={1} className="h-5 w-5" />, <Sparkles key={2} className="h-5 w-5" />, <Users key={3} className="h-5 w-5" />],
      dining: [<Utensils key={0} className="h-5 w-5" />, <Coffee key={1} className="h-5 w-5" />, <Wine key={2} className="h-5 w-5" />, <Clock key={3} className="h-5 w-5" />],
      services: [<Clock key={0} className="h-5 w-5" />, <Plane key={1} className="h-5 w-5" />, <CarIcon key={2} className="h-5 w-5" />, <MapPin key={3} className="h-5 w-5" />],
      entertainment: [<Sparkles key={0} className="h-5 w-5" />, <Users key={1} className="h-5 w-5" />, <Music key={2} className="h-5 w-5" />, <BookOpen key={3} className="h-5 w-5" />],
    };
    return icons[categoryName as keyof typeof icons]?.[index] || <Coffee className="h-5 w-5" />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 pt-24">
        <section className="py-14 md:py-20 border-b border-border/60">
          <div className="container max-w-4xl text-center">
            <span className="kicker-pill mb-4">The Haven at Deer Park</span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground">
              {t.amenitiesPage.title}
            </h1>
            <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
              {t.amenitiesPage.subtitle}
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="container max-w-3xl text-center">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t.amenitiesPage.description}
            </p>
          </div>
        </section>

        {Object.keys(t.amenitiesPage.categories).map((category, categoryIndex) => {
          const categoryData =
            t.amenitiesPage.categories[category as keyof typeof t.amenitiesPage.categories];
          const isEven = categoryIndex % 2 === 0;

          return (
            <section
              key={category}
              className={isEven ? "py-14 bg-card/55 border-y border-border/60" : "py-14"}
            >
              <div className="container">
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-3">
                    {categoryData.title}
                  </h2>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    {categoryData.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {categoryData.items.map((item, index) => (
                    <div key={index} className="glass-card p-6 flex flex-col items-start">
                      <div className="mb-4 p-2.5 rounded-full bg-primary/15 text-primary">
                        {getIcon(category, index)}
                      </div>
                      <h3 className="font-serif text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        {/* Photo Strip */}
        <section className="py-16">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-3">{t.gallery.title}</h2>
              <p className="text-sm sm:text-base text-muted-foreground">{t.gallery.subtitle}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { src: "/images/DSC00046hdr.webp", alt: "Covered outdoor hot tub" },
                { src: "/images/DSC00076hdr.webp", alt: "Suite interior living area" },
                { src: "/images/DSC00086hdr.webp", alt: "Stay+Play Media Lounge" },
                { src: "/images/DSC00096hdr.webp", alt: "Suite lounge seating" },
                { src: "/images/DSC00106hdr.webp", alt: "Entertainment space" },
                { src: "/images/DSC00116hdr.webp", alt: "Vintage vinyl lounge" },
                { src: "/images/DSC00121hdr.webp", alt: "3D LED Infinity Floor room" },
                { src: "/images/DSC00139hdr.webp", alt: "Vaulted bunk suite" },
              ].map((img) => (
                <div
                  key={img.src}
                  className="aspect-[4/3] rounded-xl overflow-hidden border border-border bg-[#0B1410]"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
