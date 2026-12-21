'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Volume2, VolumeX, Instagram, Facebook, Youtube } from 'lucide-react';

const UGC_VIDEOS = [
  { id: 1, src: '/vids/ugc-1.mp4', poster: '/vids/ugc-1-poster.webp', title: 'Guest stay highlight 1' },
  { id: 2, src: '/vids/ugc-2.mp4', poster: '/vids/ugc-2-poster.webp', title: 'Guest stay highlight 2' },
  { id: 3, src: '/vids/ugc-3.mp4', poster: '/vids/ugc-3-poster.webp', title: 'Guest stay highlight 3' },
];

function VideoCard({ src, poster, title }: { src: string; poster: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
    } else {
      document.querySelectorAll('video').forEach((v) => {
        if (v !== video && !v.paused) v.pause();
      });
      video.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);
    video.addEventListener('pause', handlePause);
    video.addEventListener('play', handlePlay);
    return () => {
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('play', handlePlay);
    };
  }, []);

  return (
    <div
      className="relative aspect-[9/16] rounded-2xl overflow-hidden border border-border bg-[#0B1410] cursor-pointer group shadow-xl transition-all duration-300 hover:border-primary/50"
      onClick={togglePlay}
      role="button"
      tabIndex={0}
      aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          togglePlay();
        }
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="none"
        className="w-full h-full object-cover"
        loop
        playsInline
        muted={isMuted}
      />

      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors">
          <div className="w-16 h-16 rounded-full bg-[#0B1410]/70 backdrop-blur-md flex items-center justify-center border border-[#C8B273]/55 shadow-2xl transition-transform group-hover:scale-105">
            <Play className="w-7 h-7 text-[#DFCA8B] ml-1" />
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={toggleMute}
        className="absolute bottom-4 right-4 p-2.5 rounded-full bg-[#0B1410]/70 backdrop-blur-md text-[#FAF7F2] hover:bg-[#0B1410] transition-colors z-10 border border-white/15"
        aria-label={isMuted ? "Unmute video" : "Mute video"}
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>

      <div className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full bg-[#0B1410]/75 border border-[#C8B273]/40 text-[#DFCA8B] font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-md">
        Real Guest
      </div>
    </div>
  );
}

export default function UgcGallery() {
  return (
    <section className="section bg-background relative overflow-hidden">
      <div className="container relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="kicker-pill mb-4">Guest Moments</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            See It to Believe It
          </h2>
          <p className="mt-4 text-muted-foreground text-sm sm:text-base">
            Watch real moments captured by guests during their stay at The Haven at Deer Park.
          </p>
        </div>

        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-4 sm:pb-0 no-scrollbar">
          {UGC_VIDEOS.map((video) => (
            <div key={video.id} className="w-[74vw] max-w-[300px] sm:w-auto sm:max-w-none shrink-0 snap-center">
              <VideoCard src={video.src} poster={video.poster} title={video.title} />
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {[
            { href: "https://www.instagram.com/havenatdeerpark/", label: "Instagram", desc: "Behind-the-scenes and guest stories.", icon: <Instagram className="w-5 h-5" /> },
            {
              href: "https://www.tiktok.com/@HavenatDeerPark",
              label: "TikTok",
              desc: "Explore our property walkthrough clips.",
              icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.16-3.44-3.37-3.46-5.7-.02-3.33 2.61-6.23 5.9-6.48l.01 4c-1.05.08-2.1.8-2.45 1.77-.41.97-.04 2.11.83 2.73.91.63 2.22.61 3.12-.05.9-.66 1.34-1.74 1.34-2.81V.02z" />
                </svg>
              ),
            },
            { href: "https://www.facebook.com/havenatdeerpark", label: "Facebook", desc: "Updates and Okanagan travel tips.", icon: <Facebook className="w-5 h-5" /> },
            { href: "https://www.youtube.com/@HavenatDeerPark", label: "YouTube", desc: "Watch full walkthrough tours.", icon: <Youtube className="w-5 h-5" /> },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-center p-5 gap-2.5 rounded-2xl bg-card border border-border transition-all hover:border-primary/50 hover:-translate-y-0.5"
            >
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                {item.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">{item.label}</h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
