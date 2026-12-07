import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO, STUDIO_ASSETS } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  onOpenAudit: (presetProject?: string) => void;
  onSelectCaseStudy: (id: string) => void;
}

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
  const [istTime, setIstTime] = useState<string>(() => formatISTTime(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setIstTime(formatISTTime(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#120907] text-[#F6F3EC]"
    >
      {/* Full-Bleed Atmospheric Studio Visual Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.48_AM__2__b3fcdd74.jpeg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full scale-[1.03] object-cover object-center opacity-55"
        />
        {/* Deep Espresso & Bronze cinematic lighting veil */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(216,185,148,0.14)_0%,rgba(35,18,15,0.68)_52%,rgba(18,9,7,0.94)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#120907]/90 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#120907] via-[#23120F]/85 to-transparent" />
      </div>

      {/* Top Spacer + Top-Right Floating Founder Widget */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] justify-end px-6 pt-22 lg:px-10 lg:pt-5">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="hidden w-[212px] flex-col gap-2 lg:flex"
        >
          {/* Quick-Action "GET IN TOUCH" Header Card */}
          <button
            type="button"
            onClick={() => onOpenAudit('Free 15-Minute Packaging & Brand Audit')}
            className="group flex items-center justify-between border border-[#D8B994]/35 bg-[#F5F2EB] p-1.5 pr-3 text-[#1C110E] shadow-lg transition-colors hover:bg-[#D8B994]"
          >
            <img
              src={STUDIO_ASSETS.logoStacked}
              alt="Dream Design Studio"
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 object-cover"
            />
            <span className="font-spec text-[10px] font-medium tracking-[0.14em] text-[#1C110E]">
              GET IN TOUCH
            </span>
          </button>

          {/* Compact "THIS IS US" Mini Studio Preview Card */}
          <button
            type="button"
            onClick={() => onOpenAudit('Founder Intro & 2-Min Brand Audit')}
            className="group overflow-hidden border border-[#D8B994]/25 bg-[#120907]/85 p-2.5 text-left shadow-xl backdrop-blur-md transition-colors hover:border-[#D8B994]/65"
          >
            <div className="mb-2 flex items-center justify-between font-spec text-[9px] text-[#F6F3EC]/70">
              <span>THIS IS US</span>
              <span className="text-[#D8B994]">[ · ]</span>
            </div>
            <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#23120F]">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.50_AM__2__82872e6b.jpeg"
                alt="Dream Design tactile studio craft preview"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120907]/90 to-transparent px-2.5 py-2">
                <p className="font-spec text-[8px] text-[#D8B994]">
                  SAMARTH BHATT · FOUNDER
                </p>
              </div>
            </div>
          </button>
        </motion.div>
      </div>

      {/* Bottom-Left & Bottom-Right Split Editorial Copy */}
      <div className="relative z-20 mx-auto mt-auto w-full max-w-[1440px] px-6 pt-16 pb-10 lg:px-10 lg:pt-8 lg:pb-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Bottom-Left: Bracketed Eyebrow + Bold Tight-Leading Headline + CTA */}
          <div className="lg:col-span-8">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="font-spec text-[11px] tracking-[0.16em] text-[#D8B994] sm:text-[12px]"
            >
              [ WE ARE DREAM DESIGN ]
            </motion.p>

            <h1 className="mt-4 font-sans text-[clamp(2.35rem,5.2vw,4.7rem)] leading-[0.94] font-bold tracking-[-0.035em] text-[#F6F3EC] uppercase">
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
            <p className="max-w-[36ch] text-[15px] leading-[1.6] text-[#F6F3EC]/85 sm:text-[16px]">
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
