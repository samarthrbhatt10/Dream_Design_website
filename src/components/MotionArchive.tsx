import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Instagram, Play, Volume2, VolumeX, X } from 'lucide-react';
import { CONTACT_INFO, MOTION_REELS, MotionReel } from '../data/studioData';

export const MotionArchive: React.FC = () => {
  const [activeReel, setActiveReel] = useState<MotionReel | null>(null);
  const [muted, setMuted] = useState(false);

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

  return (
    <section
      aria-label="Studio Motion Reels and Campaign Archive"
      className="relative border-t border-[#D8B994]/18 bg-[#120907] py-20 text-[#F6F3EC] lg:py-28"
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
              Click any reel to preview in our studio player, or follow our latest drops
              on Instagram.
            </p>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-spec inline-flex items-center gap-2 text-[11px] text-[#D8B994] transition-colors hover:text-[#F6F3EC]"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{CONTACT_INFO.instagram}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* 5 Interactive Vertical Studio Reels */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {MOTION_REELS.map((reel, idx) => (
            <button
              key={reel.id}
              type="button"
              data-cursor="play"
              onClick={() => setActiveReel(reel)}
              aria-label={`Play ${reel.project} — ${reel.title}`}
              className="group relative flex flex-col overflow-hidden border border-[#D8B994]/20 bg-[#23120F] text-left transition-colors hover:border-[#D8B994]/70"
            >
              <div className="relative aspect-[9/14] w-full overflow-hidden bg-black">
                <img
                  src={reel.posterSrc}
                  alt={`${reel.project} — ${reel.title}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120907]/90 via-transparent to-[#120907]/25" />

                {/* Top Index + Duration */}
                <div className="absolute inset-x-3 top-3 flex items-center justify-between font-spec text-[10px] text-[#F6F3EC]/80">
                  <span>0{idx + 1}</span>
                  <span>{reel.duration}</span>
                </div>

                {/* Center Play Indicator */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8B994]/70 bg-[#120907]/70 text-[#D8B994] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D8B994] group-hover:text-[#120907]">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute inset-x-3 bottom-3">
                  <p className="font-spec text-[9px] text-[#D8B994]">{reel.project}</p>
                  <p className="mt-0.5 font-serif text-lg leading-tight text-[#F6F3EC]">
                    {reel.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Video Lightbox Modal */}
      <AnimatePresence>
        {activeReel && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Playing ${activeReel.title}`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveReel(null)}
              className="fixed inset-0 bg-[#120907]/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-[440px] overflow-hidden border border-[#D8B994]/35 bg-[#120907] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#D8B994]/20 px-4 py-3">
                <div>
                  <p className="font-spec text-[10px] text-[#D8B994]">
                    {activeReel.project} · {activeReel.category}
                  </p>
                  <p className="font-serif text-lg text-[#F6F3EC]">{activeReel.title}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Unmute video' : 'Mute video'}
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#D8B994]/25 text-[#F6F3EC] hover:border-[#D8B994] hover:text-[#D8B994]"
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
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#D8B994]/25 text-[#F6F3EC] hover:border-[#D8B994] hover:text-[#D8B994]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <video
                key={activeReel.id}
                src={activeReel.videoSrc}
                poster={activeReel.posterSrc}
                autoPlay
                loop
                controls
                muted={muted}
                playsInline
                className="max-h-[70vh] w-full bg-black object-contain"
              />

              <div className="flex items-center justify-between border-t border-[#D8B994]/18 px-4 py-3">
                <span className="font-spec text-[9px] text-[#F6F3EC]/55">
                  DREAM DESIGN MOTION ARCHIVE
                </span>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-spec inline-flex items-center gap-1.5 text-[10px] text-[#D8B994] hover:text-[#F6F3EC]"
                >
                  <span>VIEW ON INSTAGRAM</span>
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
