import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { OUTCOME_PILLARS, STARTER_PATHS } from '../data/studioData';

interface CapabilitiesProps {
  onOpenAudit: (presetProject?: string) => void;
}

const PILLAR_VISUALS: Record<string, { src: string; caption: string }> = {
  '01': {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.41_AM__2__d2edcb22.jpeg',
    caption: 'VYORA · Custom Monogram, Wordmark & Blind-Embossed Carton',
  },
  '02': {
    src: '/assets/extracted/gina_3_1024x1536.png',
    caption: 'Gina Jazira · Sensory Flat-Lay & Launch Campaign Direction',
  },
  '03': {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.51_AM__3__fb973fe8.jpeg',
    caption: 'Cinderworks · Custom D2C Ecosystem, Merch & Storefront Experience',
  },
};

export const Capabilities: React.FC<CapabilitiesProps> = ({ onOpenAudit }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative bg-[#F5F2EB] pt-24 pb-20 text-[#1C110E] lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        {/* Editorial Reference-Style Section Header */}
        <div className="max-w-2xl pb-12">
          <p className="font-spec text-[11px] text-[#8E6D47] sm:text-[12px]">
            02 / CORE CAPABILITIES
          </p>
          <h2 className="mt-4 font-sans text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-[#1C110E]">
            Crafted systems{' '}
            <span className="font-serif font-normal italic text-[#6A4A2E]">
              built to convert.
            </span>
          </h2>
          <p className="mt-3 text-[15px] text-[#1C110E]/68">
            Three focused outcome pillars. Zero handoff decay between shelf and screen.
          </p>
        </div>

        {/* Numbered 2-Column Editorial Rows with Dotted Dividers */}
        <div className="border-t border-dotted border-[#1C110E]/25">
          {OUTCOME_PILLARS.map((pillar, idx) => {
            const visual = PILLAR_VISUALS[pillar.index];
            return (
              <motion.article
                key={pillar.index}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="grid grid-cols-1 items-center gap-8 border-b border-dotted border-[#1C110E]/25 py-11 md:grid-cols-12 md:gap-12 lg:py-14"
              >
                {/* Left Column: Crisp Rounded Preview Visual */}
                <div className="md:col-span-6">
                  <div className="overflow-hidden rounded-xl border border-[#1C110E]/12 bg-[#EAE4D7] shadow-[0_14px_36px_rgba(28,17,14,0.08)]">
                    <img
                      src={visual.src}
                      alt={visual.caption}
                      referrerPolicy="no-referrer"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-[11.5px] text-[#1C110E]/55">
                    {visual.caption}
                  </p>
                </div>

                {/* Right Column: Oversized Champagne Bronze Numeral + Title + 2-Line Copy */}
                <div className="md:col-span-6">
                  <span className="block font-sans text-5xl leading-none font-light tracking-[-0.04em] text-[#D8B994] drop-shadow-[0_1px_0_rgba(28,17,14,0.12)] sm:text-6xl">
                    {pillar.index}
                  </span>

                  <h3 className="mt-3 font-sans text-2xl font-semibold tracking-[-0.02em] text-[#1C110E] sm:text-3xl">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.65] text-[#1C110E]/75">
                    {pillar.summary}
                  </p>

                  <p className="font-spec mt-5 text-[10px] text-[#7D5E3B]">
                    {pillar.deliverables.slice(0, 3).join(' · ')}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* 3 Starter Engagement Paths (Zero Public Price Tags) */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-spec text-[11px] text-[#8E6D47]">
                STARTER ENGAGEMENT PATHS
              </p>
              <h3 className="mt-2 font-serif text-3xl font-normal text-[#1C110E] sm:text-4xl">
                Three ways founders partner with Dream Design.
              </h3>
            </div>
            <p className="font-spec text-[10px] text-[#1C110E]/58">
              CUSTOM SCOPED AFTER YOUR 15-MIN AUDIT · 50/50 MILESTONES
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {STARTER_PATHS.map((path, idx) => {
              const isFeatured = idx === 1;
              return (
                <div
                  key={path.title}
                  className={`flex flex-col justify-between rounded-xl border p-7 transition-colors duration-300 sm:p-8 ${
                    isFeatured
                      ? 'border-[#23120F] bg-[#23120F] text-[#F6F3EC]'
                      : 'border-[#1C110E]/16 bg-[#EAE4D7]/55 text-[#1C110E]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`font-spec whitespace-nowrap shrink-0 text-[10px] ${
                          isFeatured ? 'text-[#D8B994]' : 'text-[#7D5E3B]'
                        }`}
                      >
                        {path.index}
                      </span>
                      <span
                        className={`font-spec text-right text-[10px] ${
                          isFeatured ? 'text-[#F6F3EC]/55' : 'text-[#1C110E]/55'
                        }`}
                      >
                        {path.cadence}
                      </span>
                    </div>

                    <h4
                      className={`mt-4 font-serif text-3xl font-normal ${
                        isFeatured ? 'text-[#F6F3EC]' : 'text-[#1C110E]'
                      }`}
                    >
                      {path.title}
                    </h4>

                    <p
                      className={`mt-2 text-[14px] font-medium ${
                        isFeatured ? 'text-[#D8B994]' : 'text-[#6A4A2E]'
                      }`}
                    >
                      {path.audience}
                    </p>

                    <p
                      className={`mt-3.5 text-[14px] leading-[1.65] ${
                        isFeatured ? 'text-[#F6F3EC]/76' : 'text-[#1C110E]/74'
                      }`}
                    >
                      {path.scope}
                    </p>

                    <ul
                      className={`mt-5 space-y-2 border-t border-dotted pt-4 ${
                        isFeatured
                          ? 'border-[#D8B994]/25'
                          : 'border-[#1C110E]/20'
                      }`}
                    >
                      {path.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className={`flex items-center gap-2.5 text-[13.5px] ${
                            isFeatured ? 'text-[#F6F3EC]/88' : 'text-[#1C110E]/85'
                          }`}
                        >
                          <span
                            className={`h-1 w-1 shrink-0 ${
                              isFeatured ? 'bg-[#D8B994]' : 'bg-[#6A4A2E]'
                            }`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenAudit(path.title)}
                    className={`mt-7 inline-flex w-full items-center justify-between border px-5 py-3.5 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                      isFeatured
                        ? 'border-[#D8B994] bg-[#D8B994] text-[#120907] hover:bg-[#F6F3EC]'
                        : 'border-[#1C110E]/30 text-[#1C110E] hover:border-[#23120F] hover:bg-[#23120F] hover:text-[#F6F3EC]'
                    }`}
                  >
                    <span>Discuss This Path</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
