import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/studioData';
import { KovaraSpecimen } from './KovaraSpecimen';

interface FannedShowcaseProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

const FEATURED_IDS = ['kovara', 'gina-jazira', 'nishant-soo-rich'];

export const FannedShowcase: React.FC<FannedShowcaseProps> = ({
  onSelectCaseStudy,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(1); // Start with Gina Jazira centered, KŌVARA left, Nishant right

  const featuredStudies = useMemo(
    () =>
      FEATURED_IDS.map((id) => CASE_STUDIES.find((item) => item.id === id)).filter(
        (item): item is CaseStudy => Boolean(item)
      ),
    []
  );

  const count = featuredStudies.length;
  const activeStudy = featuredStudies[activeIndex];

  const getRelativeOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > 1) diff -= count;
    if (diff < -1) diff += count;
    return diff; // -1 (left), 0 (center), 1 (right)
  };

  const stepPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const stepNext = () => setActiveIndex((prev) => (prev + 1) % count);

  return (
    <section
      id="showcase"
      aria-label="Interactive 3D Fanned Packaging Showcase"
      className="relative overflow-hidden bg-[#120907] py-24 text-[#F6F3EC] lg:py-32"
    >
      {/* Subtle bronze spotlight behind center card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,185,148,0.16)_0%,rgba(35,18,15,0.22)_46%,rgba(18,9,7,0)_74%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Centered Editorial Title mirroring reference */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-spec text-[11px] text-[#D8B994]">
            TACTILE FLAGSHIPS · INTERACTIVE 3D PREVIEW
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[1.02] font-normal tracking-[-0.03em] text-[#F6F3EC]">
            Designed before{' '}
            <span className="block italic text-[#D8B994]/90 sm:inline">
              it&apos;s seen.
            </span>
          </h2>
        </div>

        {/* 3-Card Perspective Carousel (perspective: 1200px) */}
        <div
          style={{ perspective: '1200px' }}
          className="relative mx-auto mt-14 flex h-[430px] max-w-[1080px] items-center justify-center sm:h-[490px] lg:h-[520px]"
        >
          {featuredStudies.map((study, idx) => {
            const offset = getRelativeOffset(idx); // -1, 0, 1
            const isCenter = offset === 0;

            return (
              <motion.button
                key={study.id}
                type="button"
                data-cursor={isCenter ? 'case' : undefined}
                onClick={() => {
                  if (isCenter) {
                    onSelectCaseStudy(study);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                aria-label={
                  isCenter
                    ? `Open ${study.title} case study`
                    : `Bring ${study.title} to center`
                }
                animate={
                  prefersReducedMotion
                    ? {
                        x: offset * 280,
                        scale: isCenter ? 1 : 0.88,
                        opacity: isCenter ? 1 : 0.55,
                      }
                    : {
                        x: offset * 295,
                        y: isCenter ? 0 : 12,
                        rotateY: offset === -1 ? 14 : offset === 1 ? -14 : 0,
                        rotateZ: offset === -1 ? -3.5 : offset === 1 ? 3.5 : 0,
                        scale: isCenter ? 1 : 0.88,
                        opacity: isCenter ? 1 : 0.56,
                      }
                }
                transition={{
                  type: 'spring',
                  stiffness: 210,
                  damping: 26,
                  mass: 0.85,
                }}
                style={{
                  zIndex: isCenter ? 30 : 10,
                  filter: isCenter ? 'blur(0px)' : 'blur(2px)',
                  transformStyle: 'preserve-3d',
                }}
                className={`group absolute h-[390px] w-[min(84vw,350px)] overflow-hidden rounded-2xl border text-left shadow-[0_32px_90px_rgba(0,0,0,0.68)] transition-colors sm:h-[450px] sm:w-[390px] lg:h-[475px] lg:w-[420px] ${
                  isCenter
                    ? 'border-[#D8B994]/55 bg-[#23120F]'
                    : 'border-[#D8B994]/18 bg-[#1B0E0C] hover:opacity-80'
                }`}
              >
                {/* Media Layer */}
                <div className="relative h-full w-full">
                  {study.isKovaraSpecimen ? (
                    <KovaraSpecimen compact />
                  ) : (
                    <img
                      src={study.coverImage}
                      alt={`${study.title} — ${study.subtitle}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  )}

                  {/* Bottom Atmospheric Overlay with Title & 1-Line Business Outcome */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120907]/96 via-[#120907]/82 to-transparent px-6 pt-20 pb-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-spec text-[10px] text-[#D8B994]">
                        {study.index} · {study.clientOrigin}
                      </span>
                      {isCenter && (
                        <span className="font-spec inline-flex items-center gap-1 text-[10px] text-[#D8B994]">
                          <span>OPEN CASE</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-serif text-3xl font-normal italic text-[#F6F3EC]">
                      {study.title}
                    </h3>

                    <p className="mt-2 text-[13.5px] leading-[1.55] font-medium text-[#F6F3EC]/86">
                      {study.businessOutcome}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Bottom Caption & Tactile Carousel Controls */}
        <div className="mx-auto mt-8 flex max-w-xl flex-col items-center gap-4 text-center">
          <p className="font-spec text-[10px] text-[#D8B994]/85">
            {activeStudy.macroTextureBadge}
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous featured project"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#D8B994]/30 text-[#F6F3EC] transition-colors hover:border-[#D8B994] hover:text-[#D8B994]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {featuredStudies.map((study, idx) => (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`font-spec px-3 py-1.5 text-[10px] transition-colors ${
                    idx === activeIndex
                      ? 'bg-[#D8B994] text-[#120907]'
                      : 'text-[#F6F3EC]/60 hover:text-[#D8B994]'
                  }`}
                >
                  {study.title}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={stepNext}
              aria-label="Next featured project"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#D8B994]/30 text-[#F6F3EC] transition-colors hover:border-[#D8B994] hover:text-[#D8B994]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
