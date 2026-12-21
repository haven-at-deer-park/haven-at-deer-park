'use client';

import { useEffect, useRef, useState, useCallback } from "react";
import { ArrowDown, ArrowUpRight, Compass } from "lucide-react";
import { TOUR_FRAMES, TOUR_ZONES, type TourZone } from "@/data/tourZones";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackAirbnbClick, getSuiteFromUrl } from "@/hooks/useAnalytics";

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number,
  scale = 1,
  offsetY = 0
) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;
  const imgRatio = iw / ih;
  const canvasRatio = cw / ch;
  let drawW = cw;
  let drawH = ch;
  if (imgRatio > canvasRatio) {
    drawH = ch * scale;
    drawW = drawH * imgRatio;
  } else {
    drawW = cw * scale;
    drawH = drawW / imgRatio;
  }
  const dx = (cw - drawW) * 0.5;
  const dy = (ch - drawH) * 0.5 + offsetY;
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

export default function SpatialAerialTour() {
  const { t } = useLanguage();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const progressRef = useRef(0);
  const overrideFrameRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [dockVisible, setDockVisible] = useState(true);
  const [manualFrame, setManualFrame] = useState<number | null>(null);

  const preloadFrame = useCallback((idx: number) => {
    const frame = TOUR_FRAMES[idx];
    if (!frame || imagesRef.current.has(idx)) return;
    const img = new Image();
    img.decoding = "async";
    img.src = frame.src;
    img.onload = () => {
      imagesRef.current.set(idx, img);
    };
  }, []);

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    if (!cw || !ch) return;

    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = "#0B1410";
    ctx.fillRect(0, 0, cw, ch);

    const maxIdx = TOUR_FRAMES.length - 1;
    const p = overrideFrameRef.current !== null ? overrideFrameRef.current : progressRef.current * maxIdx;
    const baseIdx = Math.max(0, Math.min(maxIdx, Math.floor(p)));
    const nextIdx = Math.min(maxIdx, baseIdx + 1);
    const blend = overrideFrameRef.current !== null ? 0 : Math.max(0, Math.min(1, p - baseIdx));

    // Preload current + nearby frames
    for (let i = Math.max(0, baseIdx - 1); i <= Math.min(maxIdx, nextIdx + 2); i++) {
      preloadFrame(i);
    }

    let baseImg = imagesRef.current.get(baseIdx);
    if (!baseImg) {
      for (let i = baseIdx - 1; i >= 0; i--) {
        if (imagesRef.current.has(i)) {
          baseImg = imagesRef.current.get(i);
          break;
        }
      }
    }
    const nextImg = imagesRef.current.get(nextIdx);
    const driftScale = 1.03 + blend * 0.04;
    const driftY = (blend - 0.5) * -12;

    if (baseImg) {
      ctx.globalAlpha = 1;
      drawCover(ctx, baseImg, cw, ch, driftScale, driftY);
    }

    if (nextImg && nextIdx !== baseIdx && blend > 0.01) {
      ctx.globalAlpha = blend;
      drawCover(ctx, nextImg, cw, ch, 1.07 - blend * 0.03, (1 - blend) * 10);
    }

    ctx.globalAlpha = 1;
    ctx.restore();
  }, [preloadFrame]);

  useEffect(() => {
    // Eagerly preload hero + first zone
    [0, 1, 2, 3, 4].forEach(preloadFrame);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleScroll = () => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, Math.min(totalScrollable, -rect.top));
      const p = scrolled / totalScrollable;

      if (Math.abs(p - progressRef.current) > 0.002) {
        overrideFrameRef.current = null;
        setManualFrame(null);
      }
      progressRef.current = p;

      const belowStage = rect.bottom < window.innerHeight * 0.55;
      setDockVisible(!belowStage);

      const zoneIdx = Math.min(
        TOUR_ZONES.length - 1,
        Math.max(0, Math.floor(p * TOUR_ZONES.length))
      );
      const frameIdx = Math.min(
        TOUR_FRAMES.length - 1,
        Math.max(0, Math.round(p * (TOUR_FRAMES.length - 1)))
      );
      setActiveZoneIdx(zoneIdx);
      setActiveFrameIdx(frameIdx);
      renderCanvas();
    };

    const tick = () => {
      renderCanvas();
      if (!reducedMotion) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [preloadFrame, renderCanvas]);

  const jumpToZone = (idx: number) => {
    const targetEl = document.getElementById(TOUR_ZONES[idx].id);
    if (targetEl) {
      overrideFrameRef.current = null;
      setManualFrame(null);
      targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const selectFrame = (frameIdx: number) => {
    preloadFrame(frameIdx);
    overrideFrameRef.current = frameIdx;
    setManualFrame(frameIdx);
    setActiveFrameIdx(frameIdx);
    renderCanvas();
  };

  const handleCtaClick = (href: string, label: string, location: "hero_cta" | "tour_chapter") => {
    if (href.includes("airbnb.com")) {
      trackAirbnbClick({
        linkUrl: href,
        linkLocation: location,
        suite: getSuiteFromUrl(href),
        linkLabel: label,
      });
    }
  };

  const currentZone: TourZone = TOUR_ZONES[activeZoneIdx] || TOUR_ZONES[0];
  const currentFrame = TOUR_FRAMES[manualFrame ?? activeFrameIdx] || TOUR_FRAMES[0];

  return (
    <section
      ref={stageRef}
      aria-label="Interactive 6-zone property tour"
      className="relative w-full"
    >
      {/* Sticky Full-Bleed Multi-Plane Canvas Backdrop */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#0B1410]">
        <img
          src="/images/tour/zone1_angle_a.webp"
          alt="Okanagan Lake aerial approach to The Haven at Deer Park"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />
        {/* Cinematic vignette for high text legibility in both Light and Dark themes */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,20,16,0.52) 0%, rgba(11,20,16,0.22) 38%, rgba(11,20,16,0.48) 72%, rgba(11,20,16,0.86) 100%)",
          }}
        />
      </div>

      {/* Scrollable Chapter Overlays (Pulled over sticky canvas) */}
      <div className="relative z-10 -mt-[100svh]">
        {TOUR_ZONES.map((zone, zIdx) => {
          const isHero = zIdx === 0;
          const [startF, endF] = zone.frameRange;
          const zoneFrames = TOUR_FRAMES.slice(startF, endF + 1);

          return (
            <article
              key={zone.id}
              id={zone.id}
              className={cn(
                "relative flex min-h-[100svh] w-full items-center px-4 sm:px-6 lg:px-10 py-24 pb-28",
                isHero && "items-end pb-28 sm:pb-32",
                !isHero && zone.alignment === "right" && "justify-end lg:pr-20",
                !isHero && zone.alignment === "center" && "justify-center",
                !isHero && zone.alignment === "left" && "justify-start"
              )}
            >
              {isHero ? (
                <div className="container max-w-6xl mx-auto">
                  <div className="max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#C8B273]/45 bg-[#0B1410]/70 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#DFCA8B] backdrop-blur-md mb-5">
                      <Compass className="h-3.5 w-3.5" />
                      {t.hero.subtitle}
                    </span>
                    <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold leading-[0.98] tracking-tight text-[#FAF7F2] drop-shadow-sm">
                      {t.hero.title}
                    </h1>
                    <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#FAF7F2]/90 leading-relaxed drop-shadow-sm">
                      {t.hero.description}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href="#suites"
                        className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/35 bg-[#0B1410]/55 px-6 py-3 text-sm font-semibold text-[#FAF7F2] backdrop-blur-md transition-colors hover:border-[#C8B273] hover:text-[#DFCA8B]"
                      >
                        {t.hero.exploreApartments}
                        <ArrowDown className="h-4 w-4" />
                      </a>
                      <a
                        href="https://www.airbnb.com/l/ZiLcS9MN"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleCtaClick("https://www.airbnb.com/l/ZiLcS9MN", t.hero.bookStay, "hero_cta")}
                        data-analytics-location="hero_cta"
                        data-suite="entire_place"
                        className="inline-flex items-center gap-2 rounded-full bg-[#C8B273] px-6 py-3 text-sm font-semibold text-[#0B1410] transition-opacity hover:opacity-90"
                      >
                        {t.hero.bookStay}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="container max-w-6xl mx-auto flex justify-start md:justify-auto"
                  style={{
                    justifyContent:
                      zone.alignment === "right"
                        ? "flex-end"
                        : zone.alignment === "center"
                        ? "center"
                        : "flex-start",
                  }}
                >
                  <div className="w-full max-w-[490px] rounded-2xl border border-[#C8B273]/30 bg-[#0B1410]/80 p-5 sm:p-6 text-[#FAF7F2] shadow-2xl backdrop-blur-xl">
                    <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#DFCA8B] mb-2">
                      {zone.kicker}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-[#FAF7F2]">
                      {zone.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-[#FAF7F2]/85 leading-relaxed">
                      {zone.message}
                    </p>

                    {/* Compact Metrics Row */}
                    <div className="mt-4 grid grid-cols-3 gap-2 border-y border-[#C8B273]/20 py-3">
                      {zone.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#C8B273]">
                            {m.label}
                          </p>
                          <p className="mt-0.5 text-xs font-semibold text-[#FAF7F2]">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Interactive 4-Angle Filmstrip */}
                    <div className="mt-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FAF7F2]/60 mb-2">
                        Inspect 4 Real Property Angles
                      </p>
                      <div className="grid grid-cols-4 gap-2">
                        {zoneFrames.map((f, fIdx) => {
                          const isSelected = (manualFrame ?? activeFrameIdx) === f.index;
                          return (
                            <button
                              key={f.src}
                              type="button"
                              onClick={() => selectFrame(f.index)}
                              aria-label={`View ${f.label}`}
                              title={f.label}
                              className={cn(
                                "group relative aspect-[16/10] overflow-hidden rounded-lg border transition-all",
                                isSelected
                                  ? "border-[#C8B273] ring-2 ring-[#C8B273]/50"
                                  : "border-white/20 opacity-80 hover:opacity-100 hover:border-[#C8B273]/60"
                              )}
                            >
                              <img
                                src={f.src}
                                alt={f.label}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                              />
                              <span className="absolute bottom-1 left-1 rounded bg-black/65 px-1 font-mono text-[9px] text-[#DFCA8B]">
                                {["A", "B", "C", "D"][fIdx]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Chapter Actions */}
                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <a
                        href={zone.ctaHref}
                        target={zone.ctaHref.startsWith("http") ? "_blank" : undefined}
                        rel={zone.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                        onClick={() => handleCtaClick(zone.ctaHref, `Zone ${zone.zoneNumber}: ${zone.ctaLabel}`, "tour_chapter")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#C8B273] px-4 py-2 text-xs font-semibold text-[#0B1410] transition-opacity hover:opacity-90"
                      >
                        {zone.ctaLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={zone.secondaryCtaHref}
                        target={zone.secondaryCtaHref.startsWith("http") ? "_blank" : undefined}
                        rel={zone.secondaryCtaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                        onClick={() => handleCtaClick(zone.secondaryCtaHref, `Zone ${zone.zoneNumber}: ${zone.secondaryCtaLabel}`, "tour_chapter")}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/30 bg-white/5 px-4 py-2 text-xs font-medium text-[#FAF7F2] hover:border-[#C8B273]"
                      >
                        {zone.secondaryCtaLabel}
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Right-Edge Elevation Rail (01 to 06) */}
      <nav
        aria-label="Property tour stops"
        className={cn(
          "fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-end gap-2 transition-opacity duration-300",
          dockVisible ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        {TOUR_ZONES.map((z, idx) => {
          const active = idx === activeZoneIdx;
          return (
            <button
              key={z.id}
              type="button"
              onClick={() => jumpToZone(idx)}
              className={cn(
                "group flex items-center gap-2 rounded-full px-2.5 py-1 transition-all border backdrop-blur-md",
                active
                  ? "bg-[#0B1410]/85 border-[#C8B273]/70 text-[#DFCA8B]"
                  : "bg-[#0B1410]/55 border-white/15 text-white/70 hover:text-white hover:border-[#C8B273]/40"
              )}
            >
              <span className="text-[10px] font-medium whitespace-nowrap opacity-0 max-w-0 overflow-hidden transition-all group-hover:opacity-100 group-hover:max-w-[140px]">
                {z.shortTitle}
              </span>
              <span className="font-mono text-[10px] font-bold">{z.zoneNumber}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Centered Spatial Dock (Auto-hides below stage so zero overlap with WhatsApp/Concierge) */}
      <div
        className={cn(
          "fixed bottom-4 left-1/2 -translate-x-1/2 z-30 transition-all duration-300 hidden md:flex items-center gap-4 rounded-full px-5 py-2 border border-[#C8B273]/30 bg-[#0B1410]/85 text-[#FAF7F2] shadow-2xl backdrop-blur-xl",
          dockVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#DFCA8B]">
          <span className="h-2 w-2 rounded-full bg-[#10B981]" />
          Stop {currentZone.zoneNumber} / 06
        </span>
        <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
        <span className="text-xs font-medium whitespace-nowrap max-w-[240px] truncate">
          {currentFrame.label}
        </span>
        <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
        <span className="font-mono text-[10px] text-[#FAF7F2]/75 whitespace-nowrap">
          ALT {currentFrame.altMeters}M · HDG {currentFrame.headingDeg}°
        </span>
      </div>
    </section>
  );
}
