import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import '@/index.css';
import { Providers } from './providers';
import { GoogleAnalytics } from '@next/third-parties/google';
import { GoogleAnalyticsRouteTracker } from '@/components/GoogleAnalyticsRouteTracker';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-TNENVMES1N';
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://emvrkeolbpynxkcjpahk.supabase.co';
const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVtdnJrZW9sYnB5bnhrY2pwYWhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUwODE3OTQsImV4cCI6MjA5MDY1Nzc5NH0.CSGVadHLvn-d_CM8MsJFchscBWFFNdjRpg9F7-yy0wY';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://havenatdeerpark.com'),
  title: {
    default: 'The Haven at Deer Park | Luxury Vacation Rental in Vernon, BC',
    template: '%s | The Haven at Deer Park',
  },
  description:
    'The Haven at Deer Park is a spacious 4,000 sq ft mountain and lake retreat in Vernon, BC, steps from Deer Park courts and Okanagan Lake. Book suites for 7, 12, or up to 20 guests.',
  openGraph: {
    title: 'The Haven at Deer Park | Luxury Vacation Rental in Vernon, BC',
    description:
      'Spacious 4,000 sq ft Okanagan group retreat at 9194 Tronson Road, Vernon, BC with covered cedar hot tub, Stay+Play Media Lounge, 3D LED Infinity Floor, and suites for 7, 12, or 20 guests.',
    url: 'https://havenatdeerpark.com',
    siteName: 'The Haven at Deer Park',
    images: [
      {
        url: '/images/DJI_0206hdr.JPG',
        width: 1200,
        height: 630,
        alt: 'The Haven at Deer Park aerial view in Vernon, BC',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Haven at Deer Park | Luxury Vacation Rental in Vernon, BC',
    description:
      'Okanagan Lake mountain retreat at 9194 Tronson Road, Vernon, BC. Suites for 7, 12, or up to 20 guests.',
    images: ['/images/DJI_0206hdr.JPG'],
  },
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/favicon.png',
  },
};

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('theme');
      var theme = saved === 'light' ? 'light' : 'dark';
      var root = document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
        root.style.colorScheme = 'dark';
      } else {
        root.classList.remove('dark');
        root.style.colorScheme = 'light';
      }
    } catch (e) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    }
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <Providers>
          {children}
        </Providers>

        <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
        <GoogleAnalyticsRouteTracker />
        <Script
          id="sienvi-web-analytics"
          src="https://mhuxrnxajtiwxauhlhlv.supabase.co/functions/v1/track-analytics"
          data-client-id="b6c39651-9259-4930-af6e-b744a5a191ad"
          strategy="afterInteractive"
        />

        {/* Outbound Click Analytics (Airbnb clicks are handled exclusively by trackAirbnbClick to prevent duplicate logging) */}
        <Script id="outbound-analytics" strategy="afterInteractive">{`
          (function() {
            var SUPABASE_URL = '${SUPABASE_URL}';
            var SUPABASE_ANON_KEY = '${SUPABASE_ANON_KEY}';
            function getVisitorId() {
              var vid = localStorage.getItem('_vid');
              if (!vid) { vid = 'v_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36); localStorage.setItem('_vid', vid); }
              return vid;
            }
            function getSessionId() {
              var now = Date.now();
              var sid = sessionStorage.getItem('_sid');
              var lastActive = parseInt(sessionStorage.getItem('_lastActive') || '0');
              if (!sid || (now - lastActive) > 30 * 60 * 1000) { sid = 's_' + Math.random().toString(36).substr(2, 9) + now.toString(36); sessionStorage.setItem('_sid', sid); }
              sessionStorage.setItem('_lastActive', now.toString());
              return sid;
            }
            var visitorId = getVisitorId();
            var sessionId = getSessionId();
            document.addEventListener('click', function(e) {
              var link = e.target.closest('a');
              if (!link) return;
              var href = link.href;
              if (!href) return;
              try {
                var url = new URL(href);
                var host = url.hostname.toLowerCase();
                if (host === window.location.hostname.toLowerCase()) return;
                if (host === 'airbnb.com' || host.endsWith('.airbnb.com') || host === 'airbnb.ca' || host.endsWith('.airbnb.ca')) return;
                fetch(SUPABASE_URL + '/rest/v1/analytics_outbound_clicks', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + SUPABASE_ANON_KEY, 'Prefer': 'return=minimal' },
                  body: JSON.stringify({ visitor_id: visitorId, session_id: sessionId, destination_url: href, link_text: (link.innerText || link.textContent || '').substring(0, 200), page_path: window.location.pathname, device_type: /mobile|android|iphone/i.test(navigator.userAgent) ? 'mobile' : 'desktop', timestamp: new Date().toISOString() }),
                  keepalive: true
                }).catch(function(){});
              } catch (err) {}
            }, true);
          })();
        `}</Script>
      </body>
    </html>
  );
}
