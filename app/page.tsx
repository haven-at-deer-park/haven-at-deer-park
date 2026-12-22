import type { Metadata } from 'next';
import Index from '@/views/Index';

export const metadata: Metadata = {
  title: 'The Haven at Deer Park | Okanagan Group Retreat, Vernon BC',
  description:
    'Stay+Play at The Haven at Deer Park (9194 Tronson Road, Vernon, BC). A 4,000 sq ft Okanagan Lake retreat with covered cedar hot tub, Stay+Play Media Lounge, 3D LED Infinity Floor, and suites for 7, 12, or up to 20 guests.',
  keywords: [
    'The Haven at Deer Park',
    'Stay+Play at The Haven at Deer Park',
    'Vernon BC group vacation rental',
    'Okanagan Lake retreat',
    '9194 Tronson Road Vernon',
    'Vernon vacation home hot tub',
    'Okanagan family reunion rental',
  ],
  alternates: {
    canonical: 'https://havenatdeerpark.com',
  },
  openGraph: {
    title: 'The Haven at Deer Park | Okanagan Group Retreat, Vernon BC',
    description:
      'A 4,000 sq ft Okanagan Lake retreat at 9194 Tronson Road, Vernon, BC with covered cedar hot tub, Stay+Play Media Lounge, 3D LED Infinity Floor, and suites for 7, 12, or up to 20 guests.',
    url: 'https://havenatdeerpark.com',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  name: 'The Haven at Deer Park',
  alternateName: [
    'Stay+Play @ The Haven at Deer Park',
    'The Haven at Deer Park Vernon',
  ],
  description:
    'A spacious 4,000 sq ft luxury group vacation rental in Vernon, BC near Okanagan Lake and Deer Park tennis and pickleball courts, offering suites for 7, 12, or up to 20 guests.',
  url: 'https://havenatdeerpark.com',
  telephone: '+1-778-773-9915',
  email: 'info@havenatdeerpark.com',
  image: 'https://havenatdeerpark.com/images/DJI_0206hdr.JPG',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '9194 Tronson Road',
    addressLocality: 'Vernon',
    addressRegion: 'BC',
    postalCode: 'V1H 1E2',
    addressCountry: 'CA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 50.2547,
    longitude: -119.3358,
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.99',
    reviewCount: '77',
  },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Covered Outdoor Cedar Hot Tub', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Free High-Speed Wi-Fi', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Okanagan Lake & Mountain Views', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Entertainment Room with 3D LED Infinity Floor', value: true },
    { '@type': 'LocationFeatureSpecification', name: '4-Mic Karaoke & Classic Arcade Cabinets', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Two Full Stocked Kitchens', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Adjacent Deer Park Tennis & Pickleball Courts', value: true },
  ],
  numberOfRooms: 4,
  maximumAttendeeCapacity: 20,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Index />
    </>
  );
}
