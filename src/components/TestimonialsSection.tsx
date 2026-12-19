'use client';

import { useState, useEffect, useMemo } from "react";
import { ChevronLeft, ChevronRight, Star, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { airbnbReviews, type ReviewSuite } from "@/data/reviews";
import { Button } from "@/components/ui/button";

type SuiteFilter = "All" | ReviewSuite;

function ReviewerAvatar({ name, avatar }: { name: string; avatar?: string }) {
  if (avatar) {
    return (
      <div className="rounded-full overflow-hidden w-16 h-16 sm:w-20 sm:h-20 mb-3 border-2 border-primary shrink-0">
        <img
          src={avatar}
          alt={name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="rounded-full w-16 h-16 sm:w-20 sm:h-20 mb-3 border-2 border-primary bg-primary/10 text-primary font-bold text-xl flex items-center justify-center shrink-0">
      {initials}
    </div>
  );
}

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const [selectedSuite, setSelectedSuite] = useState<SuiteFilter>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const suiteCounts = useMemo(() => {
    return {
      All: airbnbReviews.length,
      "Entire Place": airbnbReviews.filter((r) => r.suite === "Entire Place").length,
      "7-Person Suite": airbnbReviews.filter((r) => r.suite === "7-Person Suite").length,
      "12-Person Suite": airbnbReviews.filter((r) => r.suite === "12-Person Suite").length,
    };
  }, []);

  const filteredReviews = useMemo(() => {
    if (selectedSuite === "All") return airbnbReviews;
    return airbnbReviews.filter((r) => r.suite === selectedSuite);
  }, [selectedSuite]);

  const safeIndex = activeIndex < filteredReviews.length ? activeIndex : 0;
  const activeReview = filteredReviews[safeIndex];

  const handleSuiteChange = (suite: SuiteFilter) => {
    setSelectedSuite(suite);
    setActiveIndex(0);
  };

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextTestimonial();
      } else {
        prevTestimonial();
      }
    }
    setTouchStartX(null);
  };

  useEffect(() => {
    if (showAllReviews) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filteredReviews.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [filteredReviews.length, showAllReviews]);

  const filterOptions: SuiteFilter[] = [
    "All",
    "Entire Place",
    "7-Person Suite",
    "12-Person Suite",
  ];

  return (
    <section className="section bg-muted py-16 md:py-20 overflow-hidden">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
              ))}
            </div>
            <span>{airbnbReviews.length} Five-Star Airbnb Reviews</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t.testimonials.title}
          </h2>
          <p className="text-muted-foreground">
            {t.testimonials.description}
          </p>
        </div>

        {/* Suite Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {filterOptions.map((suite) => (
            <button
              key={suite}
              onClick={() => handleSuiteChange(suite)}
              className={cn(
                "px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors border",
                selectedSuite === suite
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
              )}
            >
              {suite} ({suiteCounts[suite]})
            </button>
          ))}
        </div>

        {/* Featured Carousel */}
        {activeReview && (
          <div className="relative max-w-4xl mx-auto">
            <div
              className="glass-card p-6 sm:p-8 md:p-10 transition-all duration-300"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="flex flex-col md:flex-row gap-4 sm:gap-6 items-center md:items-start">
                <div className="flex flex-col items-center md:items-start shrink-0 md:w-44">
                  <ReviewerAvatar name={activeReview.name} avatar={activeReview.avatar} />
                  <div className="flex mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <h4 className="text-lg font-semibold text-center md:text-left">
                    {activeReview.name}
                  </h4>
                  <p className="text-sm text-muted-foreground text-center md:text-left">
                    {activeReview.location}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 text-center md:text-left">
                    {activeReview.date} · {activeReview.suite}
                  </p>
                </div>

                <div className="flex-1 flex items-center">
                  <blockquote className="italic text-sm sm:text-base leading-relaxed text-muted-foreground text-center md:text-left">
                    &ldquo;{activeReview.content}&rdquo;
                  </blockquote>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-6">
              <button
                onClick={prevTestimonial}
                className="p-2.5 sm:p-2 rounded-full bg-card hover:bg-muted border border-border transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <span className="text-sm font-medium text-muted-foreground">
                {safeIndex + 1} / {filteredReviews.length}
              </span>

              <button
                onClick={nextTestimonial}
                className="p-2.5 sm:p-2 rounded-full bg-card hover:bg-muted border border-border transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}

        {/* Toggle All Reviews Grid */}
        <div className="text-center mt-8">
          <Button
            variant="outline"
            onClick={() => setShowAllReviews((prev) => !prev)}
            className="rounded-full px-6"
          >
            {showAllReviews ? (
              <>
                Hide All Reviews <ChevronUp className="ml-2 h-4 w-4" />
              </>
            ) : (
              <>
                View All {filteredReviews.length} Five-Star Reviews <ChevronDown className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>

        {showAllReviews && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in">
            {filteredReviews.map((review) => (
              <article
                key={review.id}
                className="glass-card p-5 rounded-xl flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
                      ))}
                    </div>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                      {review.suite}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    &ldquo;{review.content}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold text-sm text-foreground">{review.name}</p>
                    <p className="text-muted-foreground">{review.location}</p>
                  </div>
                  <span className="text-muted-foreground shrink-0">{review.date}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
