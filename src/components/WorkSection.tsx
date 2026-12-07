import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, CaseStudy, ProjectCategory } from '../data/studioData';
import { KovaraSpecimen } from './KovaraSpecimen';

interface WorkSectionProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

type FilterOption = 'All' | ProjectCategory;

const FILTERS: FilterOption[] = ['All', 'Brand & Packaging', 'Strategy & Web'];

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectCaseStudy }) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredStudies = useMemo(() => {
    if (activeFilter === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="work"
      className="relative bg-[#23120F] py-24 text-[#F6F3EC] lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#D8B994]/20 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-spec text-[11px] text-[#D8B994] sm:text-[12px]">
              01 / SELECTED WORK
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[1.02] font-normal tracking-[-0.03em] text-[#F6F3EC]">
              Shelf presence engineered for{' '}
              <span className="italic text-[#D8B994]">commercial outcomes.</span>
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`font-spec whitespace-nowrap border px-4 py-2.5 text-[11px] transition-colors duration-300 ${
                    isActive
                      ? 'border-[#D8B994] bg-[#D8B994] text-[#120907]'
                      : 'border-[#D8B994]/25 bg-transparent text-[#F6F3EC]/75 hover:border-[#D8B994]/70 hover:text-[#F6F3EC]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-12 lg:gap-y-20">
          {filteredStudies.map((study, idx) => {
            const isLead = idx === 0 && activeFilter === 'All';
            return (
              <article
                key={study.id}
                className={isLead ? 'lg:col-span-12' : 'lg:col-span-6'}
              >
                <button
                  type="button"
                  data-cursor="case"
                  onClick={() => onSelectCaseStudy(study)}
                  className={`group block w-full text-left focus-visible:outline-2 focus-visible:outline-[#D8B994] ${
                    isLead
                      ? 'grid grid-cols-1 items-center gap-8 border-b border-[#D8B994]/18 pb-14 lg:grid-cols-12 lg:gap-12'
                      : ''
                  }`}
                >
                  {/* Visual Frame with Scroll Clip-Path Unclip + Macro Texture Strip */}
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? false
                        : { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.72 }
                    }
                    whileInView={
                      prefersReducedMotion
                        ? undefined
                        : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                    }
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative overflow-hidden border border-[#D8B994]/22 bg-[#120907] ${
                      isLead
                        ? 'aspect-[16/10] lg:col-span-7'
                        : 'aspect-[4/4.5] sm:aspect-[4/4.1]'
                    }`}
                  >
                    {study.isKovaraSpecimen ? (
                      <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                        <KovaraSpecimen />
                      </div>
                    ) : (
                      <motion.img
                        initial={prefersReducedMotion ? false : { scale: 1.07 }}
                        whileInView={prefersReducedMotion ? undefined : { scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                        src={study.coverImage}
                        alt={`${study.title} — ${study.subtitle}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    )}

                    {/* Subtle Macro Material & Foil Texture Callout on Bottom Edge */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120907]/90 via-[#120907]/45 to-transparent px-4 pt-10 pb-3.5">
                      <p className="font-spec text-[10px] text-[#D8B994]/92">
                        {study.macroTextureBadge}
                      </p>
                    </div>
                  </motion.div>

                  {/* Editorial Meta Block with Bold 1-Line Business Outcome */}
                  <div className={isLead ? 'lg:col-span-5' : 'mt-6'}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-spec text-[11px] text-[#D8B994]">
                        {study.index} / {study.clientOrigin}
                      </span>
                      <div className="flex items-center gap-3">
                        {study.labBadge && (
                          <span className="font-spec border border-[#D8B994]/40 bg-[#120907] px-2.5 py-1 text-[9px] text-[#D8B994]">
                            {study.labBadge}
                          </span>
                        )}
                        <span className="font-spec text-[11px] text-[#F6F3EC]/50">
                          {study.year}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-3xl font-normal text-[#F6F3EC] transition-colors duration-300 group-hover:text-[#D8B994] sm:text-4xl">
                        {study.title}
                      </h3>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-[#D8B994]/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D8B994]" />
                    </div>

                    <p className="mt-1 font-serif text-lg italic text-[#D8B994]/85">
                      {study.subtitle}
                    </p>

                    {/* Bold 1-line business outcome bridging shelf & digital performance */}
                    <p className="mt-4 text-[15px] leading-[1.58] font-semibold text-[#F6F3EC] sm:text-[16px]">
                      {study.businessOutcome}
                    </p>

                    {/* Clean unboxed monospace discipline metadata */}
                    <p className="font-spec mt-5 border-t border-[#D8B994]/15 pt-4 text-[10px] leading-relaxed text-[#F6F3EC]/55">
                      {study.tags.join(' · ')}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
