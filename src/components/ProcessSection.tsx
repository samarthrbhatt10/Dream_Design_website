import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROCESS_STEPS } from '../data/studioData';

const STEP_VISUALS: Record<string, { src: string; caption: string }> = {
  '01': {
    src: '/assets/extracted/gina_1_1376x768.png',
    caption: 'Gina Jazira · Before & After Perception-Gap Diagnostic',
  },
  '02': {
    src: '/assets/extracted/nishant_1_1536x1024.png',
    caption: 'Nishant · Cultural Positioning & Visual Identity Architecture',
  },
  '03': {
    src: '/assets/extracted/gina_2_1024x1536.png',
    caption: 'Gina Jazira · Typography Spec, Color Tokens & Print Dielines',
  },
  '04': {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.50_AM_32c47b1d.jpeg',
    caption: 'Market Launch · Macro Print Quality & High-Converting Rollout Assets',
  },
};

export const ProcessSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      aria-label="Four-step editorial process"
      className="relative border-t border-[#1C110E]/12 bg-[#F5F2EB] py-20 text-[#1C110E] lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        {/* Editorial Header */}
        <div className="max-w-2xl pb-12">
          <p className="font-spec text-[11px] text-[#8E6D47] sm:text-[12px]">
            03 / THE 4-STEP PROCESS
          </p>
          <h2 className="mt-4 font-sans text-[clamp(2.3rem,4.4vw,3.85rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-[#1C110E]">
            How we take you{' '}
            <span className="font-serif font-normal italic text-[#6A4A2E]">
              from audit to shelf.
            </span>
          </h2>
          <p className="mt-3 text-[15px] text-[#1C110E]/68">
            Clear weekly turnaround milestones. Direct founder checkpoints at every step.
          </p>
        </div>

        {/* 4-Step Editorial Numbered Rows with Rounded Previews & Dotted Dividers */}
        <ol className="border-t border-dotted border-[#1C110E]/25">
          {PROCESS_STEPS.map((item, idx) => {
            const visual = STEP_VISUALS[item.step];
            return (
              <motion.li
                key={item.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{
                  duration: 0.68,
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
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <p className="mt-2.5 text-[11.5px] text-[#1C110E]/55">
                    {visual.caption}
                  </p>
                </div>

                {/* Right Column: Oversized Champagne Bronze Numeral + Title + 2-Line Turnaround & Outcome Copy */}
                <div className="md:col-span-6">
                  <div className="flex items-baseline gap-4">
                    <span className="font-sans text-5xl leading-none font-light tracking-[-0.04em] text-[#D8B994] drop-shadow-[0_1px_0_rgba(28,17,14,0.12)] sm:text-6xl">
                      {item.step}
                    </span>
                    <span className="font-spec text-[11px] text-[#7D5E3B]">
                      {item.timeframe}
                    </span>
                  </div>

                  <h3 className="mt-3 font-sans text-2xl font-semibold tracking-[-0.02em] text-[#1C110E] sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.65] text-[#1C110E]/75">
                    {item.description}
                  </p>

                  <p className="font-spec mt-4 text-[10px] text-[#8E6D47]">
                    KEY DELIVERABLE · {item.artifact}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
