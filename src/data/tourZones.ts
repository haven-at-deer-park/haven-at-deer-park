export interface TourFrame {
  index: number;
  zoneNumber: string;
  src: string;
  label: string;
  altMeters: number;
  headingDeg: number;
  floatingText: string | null;
}

export interface TourZoneMetric {
  label: string;
  value: string;
}

export interface TourZone {
  id: string;
  zoneNumber: string;
  shortTitle: string;
  kicker: string;
  title: string;
  message: string;
  proof: string;
  alignment: "left" | "right" | "center";
  frameRange: [number, number];
  metrics: TourZoneMetric[];
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export const TOUR_FRAMES: TourFrame[] = [
  // Zone 1: Okanagan Lake Aerial Approach
  { index: 0, zoneNumber: "01", src: "/images/tour/zone1_angle_a.webp", label: "Okanagan Lake Aerial Approach", altMeters: 118, headingDeg: 245, floatingText: "THE HAVEN AT DEER PARK · 9194 TRONSON RD · VERNON BC" },
  { index: 1, zoneNumber: "01", src: "/images/tour/zone1_angle_b.webp", label: "Deer Park & Retreat Overlook", altMeters: 52, headingDeg: 210, floatingText: null },
  { index: 2, zoneNumber: "01", src: "/images/tour/zone1_angle_c.webp", label: "Adjacent Deer Park Pickleball Courts", altMeters: 22, headingDeg: 165, floatingText: null },
  { index: 3, zoneNumber: "01", src: "/images/tour/zone1_angle_d.webp", label: "Octagonal West Wing & Main Lodge", altMeters: 24, headingDeg: 132, floatingText: null },

  // Zone 2: Roadside Sign & Driveway Courtyard
  { index: 4, zoneNumber: "02", src: "/images/tour/zone2_angle_a.webp", label: "Haven Roadside Welcome Sign", altMeters: 2.4, headingDeg: 98, floatingText: "9194 TRONSON ROAD · PRIVATE GROUP DRIVEWAY" },
  { index: 5, zoneNumber: "02", src: "/images/tour/zone2_angle_b.webp", label: "Boulder-Lined Private Driveway", altMeters: 2.8, headingDeg: 84, floatingText: null },
  { index: 6, zoneNumber: "02", src: "/images/tour/zone2_angle_c.webp", label: "Mountain-View Front Courtyard", altMeters: 3.2, headingDeg: 264, floatingText: null },
  { index: 7, zoneNumber: "02", src: "/images/tour/zone2_angle_d.webp", label: "Flagstone Garden Path", altMeters: 4.0, headingDeg: 65, floatingText: null },

  // Zone 3: Covered Cedar Pergola & Outdoor Hot Tub
  { index: 8, zoneNumber: "03", src: "/images/tour/zone3_angle_a.webp", label: "Covered Cedar Pergola Entry", altMeters: 2.2, headingDeg: 45, floatingText: "COVERED CEDAR PERGOLA & OUTDOOR HOT TUB" },
  { index: 9, zoneNumber: "03", src: "/images/tour/zone3_angle_b.webp", label: "Cedar Picnic Patio, BBQ & Hot Tub", altMeters: 2.1, headingDeg: 28, floatingText: null },
  { index: 10, zoneNumber: "03", src: "/images/tour/zone3_angle_c.webp", label: "Pergola Courtyard & Suite Entry", altMeters: 2.0, headingDeg: 208, floatingText: null },
  { index: 11, zoneNumber: "03", src: "/images/tour/zone3_angle_d.webp", label: "Bubbling Outdoor Hot Tub", altMeters: 1.6, headingDeg: 14, floatingText: null },

  // Zone 4: Stay+Play Media Lounge & 3D LED Infinity Floor
  { index: 12, zoneNumber: "04", src: "/images/tour/zone4_angle_a.webp", label: "Stay+Play Lounge & Vinyl Wall", altMeters: 1.9, headingDeg: 320, floatingText: "STAY+PLAY MEDIA LOUNGE · 3D LED INFINITY FLOOR" },
  { index: 13, zoneNumber: "04", src: "/images/tour/zone4_angle_b.webp", label: "3D LED Infinity Floor Lounge View", altMeters: 1.7, headingDeg: 300, floatingText: null },
  { index: 14, zoneNumber: "04", src: "/images/tour/zone4_angle_c.webp", label: "Glowing 3D LED Infinity Floor", altMeters: 0.8, headingDeg: 285, floatingText: "GLOWING 3D LED INFINITY FLOOR & KARAOKE" },
  { index: 15, zoneNumber: "04", src: "/images/tour/zone4_angle_d.webp", label: "Classic Arcade & Marshall Stack", altMeters: 1.6, headingDeg: 275, floatingText: null },

  // Zone 5: Open-Concept Suite Kitchen, Dining & Bath
  { index: 16, zoneNumber: "05", src: "/images/tour/zone5_angle_a.webp", label: "Open-Concept Dining & Kitchen", altMeters: 1.8, headingDeg: 250, floatingText: "FULLY STOCKED SUITE KITCHEN & DINING" },
  { index: 17, zoneNumber: "05", src: "/images/tour/zone5_angle_b.webp", label: "Stocked Kitchen & On-Site Laundry", altMeters: 1.8, headingDeg: 225, floatingText: null },
  { index: 18, zoneNumber: "05", src: "/images/tour/zone5_angle_c.webp", label: "Bright Suite Living & Entry", altMeters: 1.8, headingDeg: 70, floatingText: null },
  { index: 19, zoneNumber: "05", src: "/images/tour/zone5_angle_d.webp", label: "Modern Full Suite Bathroom", altMeters: 1.7, headingDeg: 180, floatingText: null },

  // Zone 6: Vaulted Bunk Suite & Walkout Mountain Balcony
  { index: 20, zoneNumber: "06", src: "/images/tour/zone6_angle_a.webp", label: "Vaulted Bunk Suite", altMeters: 4.5, headingDeg: 150, floatingText: "VAULTED BUNK SUITE & MOUNTAIN BALCONY" },
  { index: 21, zoneNumber: "06", src: "/images/tour/zone6_angle_b.webp", label: "Bunk Suite & Corner Work Desk", altMeters: 4.5, headingDeg: 120, floatingText: null },
  { index: 22, zoneNumber: "06", src: "/images/tour/zone6_angle_c.webp", label: "Glass Walkout Mountain Balcony", altMeters: 4.8, headingDeg: 15, floatingText: null },
  { index: 23, zoneNumber: "06", src: "/images/tour/zone6_angle_d.webp", label: "Balcony Seating & Ponderosa Pines", altMeters: 4.8, headingDeg: 195, floatingText: null },
];

export const TOUR_ZONES: TourZone[] = [
  {
    id: "zone-1-aerial",
    zoneNumber: "01",
    shortTitle: "Okanagan Lake",
    kicker: "01 · OKANAGAN LANDING · 9194 TRONSON RD",
    title: "The Haven at Deer Park",
    message:
      "A 4,000 sq ft Okanagan group retreat moments from Okanagan Lake and directly beside Deer Park's tennis and pickleball courts. Book private suites for 7, 12, or up to 20 guests.",
    proof: "4.99 stars across 77 verified Airbnb reviews.",
    alignment: "left",
    frameRange: [0, 3],
    metrics: [
      { label: "SIZE", value: "4,000 sq ft" },
      { label: "CAPACITY", value: "7, 12, or 20 Guests" },
      { label: "NEXT DOOR", value: "Tennis & Pickleball" },
    ],
    ctaLabel: "Explore Suites",
    ctaHref: "#suites",
    secondaryCtaLabel: "Book on Airbnb",
    secondaryCtaHref: "https://www.airbnb.com/l/ZiLcS9MN",
  },
  {
    id: "zone-2-grounds",
    zoneNumber: "02",
    shortTitle: "Driveway & Grounds",
    kicker: "02 · PRIVATE ARRIVAL · DRIVEWAY & COURTYARD",
    title: "Arrive Down the Tree-Lined Driveway",
    message:
      "Turn past the timber welcome sign at 9194 Tronson Road and follow the boulder-lined asphalt drive beside the split-rail fence into a quiet front courtyard and flagstone garden path.",
    proof: "Multi-vehicle on-site parking and peaceful acreage right beside Vernon's lake parks.",
    alignment: "right",
    frameRange: [4, 7],
    metrics: [
      { label: "ADDRESS", value: "9194 Tronson Rd" },
      { label: "PARKING", value: "Multi-Vehicle" },
      { label: "SETTING", value: "Private Acreage" },
    ],
    ctaLabel: "Check Dates on Airbnb",
    ctaHref: "https://www.airbnb.com/l/ZiLcS9MN",
    secondaryCtaLabel: "Compare Suites",
    secondaryCtaHref: "#suites",
  },
  {
    id: "zone-3-pergola",
    zoneNumber: "03",
    shortTitle: "Pergola & Hot Tub",
    kicker: "03 · OUTDOOR LIVING · COVERED CEDAR PERGOLA",
    title: "Cedar Pergola & Year-Round Hot Tub",
    message:
      "Follow the flagstone path under heavy cedar beams to shaded picnic tables, a covered BBQ grill station, and a bubbling outdoor hot tub built for year-round soaking.",
    proof: "Favorite gathering spot for evening soaks after a day on Okanagan Lake.",
    alignment: "left",
    frameRange: [8, 11],
    metrics: [
      { label: "OUTDOOR SPA", value: "Cedar Hot Tub" },
      { label: "DINING", value: "Picnic Tables & BBQ" },
      { label: "SEASONS", value: "Year-Round" },
    ],
    ctaLabel: "Reserve Your Retreat",
    ctaHref: "https://www.airbnb.com/l/ZiLcS9MN",
    secondaryCtaLabel: "View Amenities",
    secondaryCtaHref: "#amenities-bento",
  },
  {
    id: "zone-4-lounge",
    zoneNumber: "04",
    shortTitle: "Stay+Play Lounge",
    kicker: "04 · STAY+PLAY LOUNGE · 3D LED INFINITY FLOOR",
    title: "3D LED Infinity Floor & Classic Arcade",
    message:
      "Step inside the soundproofed Stay+Play Media Lounge featuring a vintage vinyl record wall, glowing 3D LED Infinity Floor, 4-mic karaoke, Pac-Man, Mortal Kombat II, and a Marshall audio stack.",
    proof: "Built for all-ages nights together with zero noise worry.",
    alignment: "right",
    frameRange: [12, 15],
    metrics: [
      { label: "SIGNATURE", value: "3D LED Infinity Floor" },
      { label: "MUSIC", value: "4-Mic Karaoke & Vinyl" },
      { label: "ARCADE", value: "Pac-Man & MK II" },
    ],
    ctaLabel: "Explore Amenities",
    ctaHref: "#amenities-bento",
    secondaryCtaLabel: "Book Entire Place",
    secondaryCtaHref: "https://www.airbnb.com/l/ZiLcS9MN",
  },
  {
    id: "zone-5-kitchen",
    zoneNumber: "05",
    shortTitle: "Kitchens & Suites",
    kicker: "05 · INTERIORS · KITCHENS, DINING & BATHS",
    title: "Open-Concept Kitchens & Full Baths",
    message:
      "Cook and dine together in bright open-concept kitchens stocked with white shaker cabinetry, stainless steel appliances, large dining tables, stacked laundry, and modern full bathrooms.",
    proof: "Two full kitchens and five bathrooms across the full property keep groups of 20 effortless.",
    alignment: "left",
    frameRange: [16, 19],
    metrics: [
      { label: "KITCHENS", value: "2 Fully Stocked" },
      { label: "BATHROOMS", value: "5 Full Baths" },
      { label: "LAUNDRY", value: "On-Site Stacked" },
    ],
    ctaLabel: "Compare Suites",
    ctaHref: "#suites",
    secondaryCtaLabel: "Check Availability",
    secondaryCtaHref: "https://www.airbnb.com/l/ZiLcS9MN",
  },
  {
    id: "zone-6-balcony",
    zoneNumber: "06",
    shortTitle: "Bunk Suite & Balcony",
    kicker: "06 · SLEEPING & VIEWS · WALKOUT BALCONY",
    title: "Vaulted Bunk Suite & Mountain Balcony",
    message:
      "Unwind in the vaulted bunk suite with twin full-over-full bunks, pull-out trundles, and a quiet desk, then step through glass doors onto the second-floor walkout balcony overlooking the pines and ridge.",
    proof: "Book the 7-person suite, 12-person suite, or entire 20-guest home directly on Airbnb.",
    alignment: "center",
    frameRange: [20, 23],
    metrics: [
      { label: "7-GUEST", value: "2 Bed · 2 Bath · 950 sf" },
      { label: "12-GUEST", value: "2 Bed · 3 Bath · 1,600 sf" },
      { label: "20-GUEST", value: "4 Bed · 5 Bath · 4,000 sf" },
    ],
    ctaLabel: "Book Entire Place (20 Guests)",
    ctaHref: "https://www.airbnb.com/l/ZiLcS9MN",
    secondaryCtaLabel: "Book 12-Person Suite",
    secondaryCtaHref: "https://www.airbnb.com/l/17ciaUP9",
  },
];
