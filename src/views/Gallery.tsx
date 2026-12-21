'use client';

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

type Category = "all" | "exterior" | "rooms" | "amenities";

const galleryImages = [
  { id: 1, src: "/images/ad5dc1b4-1fd6-4709-b15d-9f38ecec3849.webp", alt: "The Haven at Deer Park exterior view with expansive grounds", category: "exterior" },
  { id: 2, src: "/images/5faf3e19-02d0-4534-9cd8-1349e3022106.webp", alt: "Aerial view of The Haven with Okanagan Lake and mountains", category: "exterior" },
  { id: 3, src: "/images/a4c98456-f192-49de-b118-44ecb7d59797.webp", alt: "Aerial perspective near Okanagan Lake", category: "exterior" },
  { id: 4, src: "/images/9de6292a-face-42e4-89d6-e0b33c7bb57a.webp", alt: "Panoramic aerial view of The Haven at Deer Park", category: "exterior" },
  { id: 5, src: "/images/07b8e9d9-02ae-4b74-b563-703629a5958d.webp", alt: "The Haven nestled in the Okanagan mountain landscape", category: "exterior" },
  { id: 6, src: "/images/3ef6bf00-1035-499d-ba5a-42ec81f3289f.webp", alt: "Property exterior with outdoor patio and landscaping", category: "exterior" },
  { id: 7, src: "/images/8a973e44-6d59-4ead-bb67-58d95af90b4b.webp", alt: "Full facade view of The Haven building with hot tub area", category: "exterior" },
  { id: 8, src: "/images/94de21ce-0019-4c33-91c1-9c98b019426e.webp", alt: "Exterior showing covered cedar pergola and outdoor amenities", category: "exterior" },
  { id: 9, src: "/images/0d19ea29-cfae-4399-83de-a8c740508f32.webp", alt: "Adjacent Deer Park tennis and pickleball courts", category: "amenities" },
  { id: 10, src: "/images/bdcf3b99-9cd8-49d9-bb40-df50904a4ccf.webp", alt: "Outdoor hot tub area with covered cedar pergola", category: "amenities" },
  { id: 11, src: "/images/c99a0066-546d-4352-b871-79926026ba23.webp", alt: "Covered dining area with wooden picnic tables", category: "amenities" },
  { id: 12, src: "/images/c62efe57-aee7-48c8-9ca8-89968abeef98.webp", alt: "Hot tub under covered pergola with mountain views", category: "amenities" },
  { id: 13, src: "/images/6568aeef-f611-4f72-a3ed-eeccd879ae42.webp", alt: "Outdoor hot tub with dining and relaxation area", category: "amenities" },
  { id: 14, src: "/images/50808d91-634b-4be9-9f9f-23bd106c20d6.webp", alt: "Close-up of bubbling hot tub jets", category: "amenities" },
  { id: 15, src: "/images/423d3fce-9f6f-4b3b-b63a-1c10f6e26806.webp", alt: "Hot tub relaxation area with mountain backdrop", category: "amenities" },
  { id: 16, src: "/images/72c4929c-81a4-407e-a606-706d82117129.webp", alt: "Outdoor dining area with cedar picnic tables", category: "amenities" },
  { id: 17, src: "/images/49f1f45a-4fc2-4fde-abb4-1c1641d2db10.webp", alt: "Flagstone garden path and landscaping", category: "amenities" },
  { id: 18, src: "/images/a5cb339c-6b01-4ba5-ba12-e65ce3156c74.webp", alt: "Landscape view with mountain backdrop", category: "exterior" },
  { id: 19, src: "/images/6f325914-e2d3-4242-983e-657a4855c302.webp", alt: "Aerial view showing courts and Okanagan Lake", category: "exterior" },
  { id: 20, src: "/images/bfd9760f-bfcd-4a4c-8d62-f4368ea2d969.webp", alt: "Aerial perspective with Okanagan Lake and ridge", category: "exterior" },
  { id: 21, src: "/images/8b8aa90b-3ad6-4fbf-be04-5a7725dbb0e4.webp", alt: "Ground view of The Haven building and lawn", category: "exterior" },
  { id: 22, src: "/images/d5b1a221-67a8-4030-8ca9-8c7281d77054.webp", alt: "Property grounds and landscaped entry", category: "exterior" },
  { id: 23, src: "/images/22d282d7-7533-46be-8972-01c716d28526.webp", alt: "The Haven building with landscaped garden paths", category: "exterior" },
  { id: 24, src: "/images/ba87a842-d428-45c0-87b7-484d1d6a6adc.webp", alt: "Front view with covered pergola and patio", category: "exterior" },
  { id: 25, src: "/images/607521dc-f92d-49cf-b143-c4a4e23cc197.webp", alt: "Building exterior with lawns and trees", category: "exterior" },
  { id: 26, src: "/images/DSC00076hdr.webp", alt: "Suite interior view", category: "rooms" },
  { id: 27, src: "/images/DSC00081hdr.webp", alt: "Suite lounge interior", category: "rooms" },
  { id: 28, src: "/images/DSC00086hdr.webp", alt: "Stay+Play Media Lounge angle", category: "rooms" },
  { id: 29, src: "/images/DSC00096hdr.webp", alt: "Media lounge seating", category: "rooms" },
  { id: 30, src: "/images/DSC00101hdr.webp", alt: "Entertainment room wide view", category: "rooms" },
  { id: 31, src: "/images/DSC00106hdr.webp", alt: "Stay+Play lounge details", category: "rooms" },
  { id: 32, src: "/images/DSC00111hdr.webp", alt: "Vinyl wall and media room", category: "rooms" },
  { id: 33, src: "/images/DSC00116hdr.webp", alt: "Lounge and dance floor view", category: "rooms" },
  { id: 34, src: "/images/DSC00121hdr.webp", alt: "Stay+Play room entry and vinyl wall", category: "rooms" },
  { id: 35, src: "/images/DSC00126hdr.webp", alt: "Classic arcade cabinets and Marshall stack", category: "rooms" },
  { id: 36, src: "/images/DSC00132.webp", alt: "Glowing 3D LED Infinity Floor", category: "rooms" },
  { id: 37, src: "/images/DSC00134hdr.webp", alt: "Vaulted bunk suite", category: "rooms" },
  { id: 38, src: "/images/DSC00139hdr.webp", alt: "Bunk suite with corner desk", category: "rooms" },
  { id: 39, src: "/images/DSC00144hdr.webp", alt: "Suite bedroom interior", category: "rooms" },
  { id: 40, src: "/images/DSC00149hdr.webp", alt: "Suite bedroom with mountain views", category: "rooms" },
  { id: 41, src: "/images/DSC00154hdr.webp", alt: "Suite balcony with mountain views", category: "rooms" },
  { id: 42, src: "/images/DSC00159hdr.webp", alt: "Private balcony with bistro seating", category: "rooms" },
  { id: 43, src: "/images/DSC00164hdr.webp", alt: "Balcony overlooking pergola and ridge", category: "rooms" },
  { id: 44, src: "/images/DSC00169hdr.webp", alt: "Second-floor walkout mountain balcony", category: "rooms" },
  { id: 45, src: "/images/DSC00174hdr.webp", alt: "Outdoor balcony seating area", category: "rooms" },
];

export default function Gallery() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Category>("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const visibleImages =
    filter === "all" ? galleryImages : galleryImages.filter((img) => img.category === filter);

  const selectedIndex =
    selectedId !== null ? visibleImages.findIndex((img) => img.id === selectedId) : -1;
  const activeImage = selectedIndex >= 0 ? visibleImages[selectedIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedId !== null && !dialog.open) {
      dialog.showModal();
    } else if (selectedId === null && dialog.open) {
      dialog.close();
    }
  }, [selectedId]);

  const navigate = (dir: "prev" | "next") => {
    if (visibleImages.length === 0 || selectedIndex < 0) return;
    const nextIdx =
      dir === "prev"
        ? (selectedIndex - 1 + visibleImages.length) % visibleImages.length
        : (selectedIndex + 1) % visibleImages.length;
    setSelectedId(visibleImages[nextIdx].id);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedId === null) return;
      if (e.key === "ArrowLeft") navigate("prev");
      if (e.key === "ArrowRight") navigate("next");
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const filters: { id: Category; label: string }[] = [
    { id: "all", label: t.gallery.filters.all },
    { id: "exterior", label: t.gallery.filters.exterior },
    { id: "rooms", label: t.gallery.filters.rooms },
    { id: "amenities", label: t.gallery.filters.amenities },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 pt-24">
        <section className="py-14 md:py-20 border-b border-border/60">
          <div className="container max-w-4xl text-center">
            <span className="kicker-pill mb-4">Authentic Property Photography</span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground">
              {t.gallery.title}
            </h1>
            <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
              {t.gallery.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id);
                    setSelectedId(null);
                  }}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-medium border transition-colors",
                    filter === f.id
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-secondary/50 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {visibleImages.map((image, idx) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => setSelectedId(image.id)}
                  className={cn(
                    "group relative overflow-hidden rounded-xl border border-border bg-[#0B1410] aspect-[4/3] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    idx % 7 === 0 && "md:col-span-2"
                  )}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1410]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <p className="text-xs text-[#FAF7F2] line-clamp-2">{image.alt}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Native accessible <dialog> lightbox */}
        <dialog
          ref={dialogRef}
          onClose={() => setSelectedId(null)}
          onClick={(e) => {
            if (e.target === dialogRef.current) setSelectedId(null);
          }}
          className="fixed inset-0 m-auto w-[96vw] max-w-5xl rounded-2xl border border-[#C8B273]/35 bg-[#0B1410]/95 p-0 text-[#FAF7F2] shadow-2xl backdrop:bg-black/85 backdrop:backdrop-blur-md"
        >
          {activeImage && (
            <div className="relative flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#DFCA8B]">
                  {selectedIndex + 1} / {visibleImages.length}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close lightbox"
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="relative flex items-center justify-center bg-black/40 p-2 sm:p-4">
                <button
                  type="button"
                  onClick={() => navigate("prev")}
                  aria-label="Previous photo"
                  className="absolute left-3 p-2.5 rounded-full bg-black/60 border border-white/15 hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="max-h-[72vh] max-w-full rounded-lg object-contain"
                />
                <button
                  type="button"
                  onClick={() => navigate("next")}
                  aria-label="Next photo"
                  className="absolute right-3 p-2.5 rounded-full bg-black/60 border border-white/15 hover:bg-white/20 transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <div className="px-5 py-3 border-t border-white/10 text-xs sm:text-sm text-[#FAF7F2]/85">
                {activeImage.alt}
              </div>
            </div>
          )}
        </dialog>
      </main>

      <Footer />
    </div>
  );
}
