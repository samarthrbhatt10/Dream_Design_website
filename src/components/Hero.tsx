import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO, STUDIO_ASSETS } from '../data/studioData';
import { BrandMark } from './BrandMark';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  onOpenAudit: (presetProject?: string) => void;
  onSelectCaseStudy: (id: string) => void;
}

const HERO_VIDEO_SRC =
  '/assets/aistudio/gemini_generated_video_c81a8da7_gwr_video_mvp_71443035.mp4';
const HERO_POSTER_SRC = '/assets/posters/hero_dream_design.jpg';

const HEADLINE_LINES = [
  'PACKAGING & BRAND',
  'WORLDS THAT WIN THE',
  'SHELF IN 2 SECONDS.',
];

function formatISTTime(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

export const Hero: React.FC<HeroProps> = ({ onOpenAudit }) => {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [istTime, setIstTime] = useState<string>(() => formatISTTime(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setIstTime(formatISTTime(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = 0.85;
    if (prefersReducedMotion) {
      video.pause();
    } else {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay may be deferred by browser policy until interaction
        });
      }
    }
  }, [prefersReducedMotion]);

  return (
    <section
      id="hero-stage"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#23120F] text-[#F6F3EC]"
    >
      {/* Full-Bleed 16:9 Ambient Dream Design Hero Motion Video */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <video
          ref={videoRef}
          src={HERO_VIDEO_SRC}
          poster={HERO_POSTER_SRC}
          autoPlay={!prefersReducedMotion}
          muted
          loop
          playsInline
          preload="auto"
          onLoadedMetadata={(e) => {
            e.currentTarget.playbackRate = 0.85;
          }}
          onPlay={(e) => {
            e.currentTarget.playbackRate = 0.85;
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_30%]"
        />

        {/* Strengthened Bottom-Up Vignette for crisp WCAG AA headline contrast */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, #23120F 18%, rgba(35,18,15,0.82) 48%, rgba(35,18,15,0.35) 100%)',
          }}
        />

        {/* 180px Top Feather Gradient eliminating any horizontal seam from Opening Ritual */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[180px]"
          style={{
            background: 'linear-gradient(to bottom, #23120F 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Top-Right Floating Founder Widget — Aligned to Navbar Top Baseline (lg:top-5) for Z-Pattern Eye Flow */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-30 mx-auto mt-20 flex w-full max-w-[1440px] justify-end px-6 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:top-20 sm:mt-0 lg:top-5 lg:px-10"
      >
        <div className="pointer-events-auto flex w-[166px] flex-col gap-2 md:w-[180px] lg:w-[196px] xl:w-[212px]">
          {/* Quick-Action "GET IN TOUCH" Header Bar (Opens 15-Min Audit Modal) */}
          <button
            type="button"
            onClick={() => onOpenAudit('Free 15-Minute Packaging & Brand Audit')}
            className="group flex h-11 cursor-pointer items-center justify-between border border-[#D8B994]/40 bg-[#F5F2EB] p-1.5 pr-3 text-[#1C110E] shadow-[0_12px_32px_rgba(10,4,3,0.45)] transition-all duration-300 hover:border-[#F6F3EC] hover:bg-[#D8B994] lg:h-13 lg:pr-3.5"
          >
            <img
              src={STUDIO_ASSETS.logoStacked}
              alt="Dream Design Studio"
              referrerPolicy="no-referrer"
              className="h-8 w-8 shrink-0 object-cover lg:h-10 lg:w-10"
            />
            <span className="font-spec text-[9px] font-medium tracking-[0.14em] text-[#1C110E] lg:text-[10px]">
              GET IN TOUCH
            </span>
          </button>

          {/* Candid Founder Portrait Card ("THIS IS US") — Smooth-Scrolls to Founder Proof (#founder) */}
          <button
            type="button"
            onClick={() => {
              const founderEl = document.getElementById('founder');
              if (founderEl) {
                founderEl.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            aria-label="Scroll to Founder Proof — About Samarth Bhatt"
            className="group cursor-pointer overflow-hidden border border-[#D8B994]/32 bg-[#120907]/90 p-2.5 text-left shadow-[0_18px_48px_rgba(0,0,0,0.62)] backdrop-blur-md transition-colors hover:border-[#D8B994]/80"
          >
            <div className="mb-2 flex items-center justify-between font-spec text-[8.5px] text-[#F6F3EC]/75 lg:text-[9px]">
              <span>THIS IS US</span>
              <span className="text-[#D8B994] transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </div>

            {/* Candid Editorial Founder Portrait Slot */}
            <div className="relative aspect-[4/3.55] w-full overflow-hidden border border-[#D8B994]/25 bg-[#120907]">
              <img
                src={STUDIO_ASSETS.founderPortrait}
                alt="Samarth Bhatt — Founder, Dream Design Studio"
                referrerPolicy="no-referrer"
                className="h-full w-full scale-[1.08] object-cover object-[50%_15%] sepia-[0.14] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.13]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120907]/95 via-[#120907]/22 to-transparent"
              />

              <div className="absolute top-2 right-2">
                <BrandMark className="h-4 w-4 text-[#D8B994]/90" />
              </div>

              <div className="absolute inset-x-2.5 bottom-2 border-t border-[#D8B994]/30 pt-1.5">
                <p className="font-spec text-[7.5px] leading-snug text-[#F6F3EC] lg:text-[8px]">
                  SAMARTH BHATT · FOUNDER
                </p>
                <p className="font-spec text-[6.8px] text-[#D8B994] lg:text-[7.2px]">
                  AHMEDABAD · 6–10 PM IST
                </p>
              </div>
            </div>
          </button>
        </div>
      </motion.div>

      {/* Bottom-Left & Bottom-Right Split Editorial Copy (Guaranteed Vertical Clearance Below Top-Right Card) */}
      <div className="relative z-20 mx-auto mt-auto w-full max-w-[1440px] px-6 pt-8 pb-8 sm:pt-32 lg:px-10 lg:pt-[285px] lg:pb-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Bottom-Left: Bracketed Eyebrow + Bold Tight-Leading Headline + CTA */}
          <div className="sm:pr-[188px] md:pr-[204px] lg:col-span-8 lg:pr-0">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="font-spec text-[11px] tracking-[0.16em] text-[#D8B994] sm:text-[12px]"
            >
              [ WE ARE DREAM DESIGN ]
            </motion.p>

            <h1 className="mt-4 font-sans text-[clamp(2.35rem,5.2vw,4.7rem)] leading-[0.94] font-bold tracking-[-0.035em] text-[#F6F3EC] uppercase drop-shadow-[0_2px_18px_rgba(18,9,7,0.65)]">
              {HEADLINE_LINES.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-0.5">
                  <motion.span
                    initial={prefersReducedMotion ? false : { y: '112%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 0.85,
                      delay: 0.24 + index * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`block ${index === 2 ? 'text-[#D8B994]' : ''}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => onOpenAudit('Free 15-Minute Packaging & Brand Audit')}
                className="inline-flex items-center gap-2.5 bg-[#D8B994] px-7 py-3.5 text-[12px] font-semibold tracking-[0.1em] text-[#120907] uppercase transition-colors duration-300 hover:bg-[#F6F3EC]"
              >
                <span>Book a Brand Audit</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <a
                href="#showcase"
                className="font-spec inline-flex items-center gap-2 border border-[#D8B994]/35 bg-[#120907]/50 px-5 py-3.5 text-[11px] text-[#F6F3EC] backdrop-blur-sm transition-colors hover:border-[#D8B994] hover:text-[#D8B994]"
              >
                <span>EXPLORE WORK</span>
              </a>
            </motion.div>
          </div>

          {/* Bottom-Right: Concise 4-Line Studio Statement */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:pb-1"
          >
            <p className="max-w-[36ch] text-[15px] leading-[1.6] text-[#F6F3EC]/88 sm:text-[16px]">
              We partner with D2C, F&amp;B, and lifestyle founders in India and
              worldwide—turning everyday products into tactile packaging, shelf-winning
              identities, and high-converting Next.js &amp; Shopify stores under one
              roof.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom Architectural Status Bar */}
      <div className="relative z-20 border-t border-[#D8B994]/25 bg-[#120907]/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-6 py-3.5 font-spec text-[10px] tracking-[0.14em] text-[#F6F3EC]/75 lg:px-10 sm:text-[11px]">
          <span>AHMEDABAD • WORKING WORLDWIDE</span>

          <span className="text-[#D8B994]" aria-label="Current studio time in IST">
            [ • {istTime} IST ]
          </span>

          <div className="flex items-center gap-6">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#D8B994]"
            >
              INSTAGRAM +
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#D8B994]"
            >
              LINKEDIN +
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
