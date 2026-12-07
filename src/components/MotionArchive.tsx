import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Instagram, Play, Volume2, VolumeX, X } from 'lucide-react';
import { CONTACT_INFO, MOTION_REELS, MotionReel } from '../data/studioData';

interface LiveReelCardProps {
  reel: MotionReel;
  index: number;
  onSelect: (reel: MotionReel) => void;
  reducedMotion: boolean;
}

const LiveReelCard: React.FC<LiveReelCardProps> = ({
  reel,
  index,
  onSelect,
  reducedMotion,
}) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    if (reducedMotion) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {
              // Autoplay may wait for gesture on restrictive browsers
            });
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(card);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [reducedMotion]);

  const eyebrow =
    index % 2 === 0 ? 'DREAM DESIGN REEL' : 'CAMPAIGN MOTION';

  return (
    <button
      ref={cardRef}
      type="button"
      data-cursor="play"
      onClick={() => onSelect(reel)}
      aria-label={`Watch ${reel.project} — ${reel.title} with sound`}
      className="group relative aspect-[9/16] w-[220px] shrink-0 snap-center cursor-pointer overflow-hidden rounded-2xl border border-[#D8B994]/15 bg-[#1B0E0C] text-left shadow-[0_18px_42px_rgba(0,0,0,0.52)] transition-colors duration-300 hover:border-[#D8B994]/55 md:w-[260px]"
    >
      {/* Live Muted Vertical Video */}
      <video
        ref={videoRef}
        src={reel.videoSrc}
        poster={reel.posterSrc}
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />

      {/* Bottom Dark Gradient Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(18,9,7,0.92) 0%, rgba(18,9,7,0.35) 36%, transparent 55%)',
        }}
      />

      {/* Top Subtle Index & Duration */}
      <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-center justify-between font-spec text-[9px] text-[#F6F3EC]/75">
        <span>0{(index % MOTION_REELS.length) + 1}</span>
        <span>{reel.duration}</span>
      </div>

      {/* Centered Champagne Bronze Play Icon Revealed on Hover */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="flex h-13 w-13 scale-90 items-center justify-center rounded-full bg-[#D8B994] text-[#120907] opacity-0 shadow-[0_10px_30px_rgba(18,9,7,0.6)] transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>
      </div>

      {/* Bottom Monospace Eyebrow + Crisp White Title */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4">
        <p className="font-spec text-[9px] tracking-[0.14em] text-[#D8B994]">
          {eyebrow}
        </p>
        <p className="mt-1 font-serif text-xl leading-[1.15] font-normal text-[#F6F3EC]">
          {reel.title}
        </p>
        <p className="font-spec mt-1 text-[8.5px] text-[#F6F3EC]/62">
          {reel.project}
        </p>
      </div>
    </button>
  );
};

export const MotionArchive: React.FC = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeReel, setActiveReel] = useState<MotionReel | null>(null);
  const [muted, setMuted] = useState(false);

  const handleOpenReel = (reel: MotionReel) => {
    setMuted(false);
    setActiveReel(reel);
  };

  useEffect(() => {
    if (!activeReel) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReel(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeReel]);

  const marqueeReels = [...MOTION_REELS, ...MOTION_REELS];

  return (
    <section
      aria-label="Studio Motion Reels and Campaign Archive"
      className="relative overflow-hidden border-t border-[#D8B994]/18 bg-[#120907] py-20 text-[#F6F3EC] lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D8B994]/18 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-spec text-[11px] text-[#D8B994]">
              STUDIO MOTION &amp; CAMPAIGN REELS
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-[#F6F3EC] sm:text-4xl lg:text-5xl">
              Packaging engineered to stop thumbs{' '}
              <span className="italic text-[#D8B994]">in motion.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p className="max-w-[38ch] text-[14px] leading-relaxed text-[#F6F3EC]/65 sm:text-right">
              Hover to pause, or click any vertical reel to watch with sound in our
              studio player.
            </p>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-spec inline-flex items-center gap-2 text-[11px] text-[#D8B994] transition-colors hover:text-[#F6F3EC]"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>Follow {CONTACT_INFO.instagram}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Desktop / Tablet: Seamless Infinite Horizontal 9:16 Video Marquee with Soft Edge Fade Masks */}
      <div
        className="dd-reel-marquee-container relative mt-12 hidden overflow-hidden py-2 md:block"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div className="dd-reel-marquee-track flex gap-6 pr-6">
          {marqueeReels.map((reel, idx) => (
            <LiveReelCard
              key={`${reel.id}-${idx}`}
              reel={reel}
              index={idx}
              onSelect={handleOpenReel}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>

      {/* Mobile: Native Touch-Swipe Horizontal 9:16 Reel Strip */}
      <div className="dd-no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:hidden">
        {MOTION_REELS.map((reel, idx) => (
          <LiveReelCard
            key={`mobile-${reel.id}`}
            reel={reel}
            index={idx}
            onSelect={handleOpenReel}
            reducedMotion={prefersReducedMotion}
          />
        ))}
      </div>

      {/* Click-to-Watch Centered 9:16 Vertical Video Lightbox Modal (With Sound) */}
      <AnimatePresence>
        {activeReel && (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Playing ${activeReel.title}`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveReel(null)}
              className="fixed inset-0 bg-[#120907]/92 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-[390px] overflow-hidden rounded-2xl border border-[#D8B994]/35 bg-[#120907] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#D8B994]/20 px-4 py-3">
                <div className="min-w-0 pr-2">
                  <p className="font-spec truncate text-[9.5px] text-[#D8B994]">
                    {activeReel.project} · {activeReel.category}
                  </p>
                  <p className="truncate font-serif text-lg text-[#F6F3EC]">
                    {activeReel.title}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Unmute video' : 'Mute video'}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#D8B994]/25 text-[#F6F3EC] transition-colors hover:border-[#D8B994] hover:text-[#D8B994]"
                  >
                    {muted ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveReel(null)}
                    aria-label="Close video player"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#D8B994]/25 text-[#F6F3EC] transition-colors hover:border-[#D8B994] hover:text-[#D8B994]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-[9/16] max-h-[72vh] w-full bg-black">
                <video
                  key={activeReel.id}
                  src={activeReel.videoSrc}
                  poster={activeReel.posterSrc}
                  autoPlay
                  loop
                  controls
                  muted={muted}
                  playsInline
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#D8B994]/18 px-4 py-3">
                <span className="font-spec text-[9px] text-[#F6F3EC]/55">
                  DREAM DESIGN REEL
                </span>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-spec inline-flex items-center gap-1.5 text-[10px] text-[#D8B994] transition-colors hover:text-[#F6F3EC]"
                >
                  <span>Follow {CONTACT_INFO.instagram}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
