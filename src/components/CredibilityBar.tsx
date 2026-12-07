import React from 'react';
import { CREDIBILITY_CATEGORIES, CREDIBILITY_PROOFS } from '../data/studioData';

export const CredibilityBar: React.FC = () => {
  return (
    <section
      aria-label="Categories served and studio proof points"
      className="border-y border-[#D8B994]/22 bg-[#120907] text-[#F6F3EC]"
    >
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        <div className="grid grid-cols-1 divide-y divide-[#D8B994]/15 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Categories Served */}
          <div className="flex flex-col justify-center py-5 lg:col-span-6 lg:pr-8">
            <span className="font-spec text-[9px] text-[#F6F3EC]/45">
              CATEGORIES SERVED
            </span>
            <p className="font-spec mt-1.5 text-[11px] leading-relaxed text-[#D8B994] sm:text-[12px]">
              {CREDIBILITY_CATEGORIES.join(' · ')}
            </p>
          </div>

          {/* Studio Proof Points */}
          <div className="flex flex-col justify-center py-5 lg:col-span-6 lg:pl-8">
            <span className="font-spec text-[9px] text-[#F6F3EC]/45">
              STUDIO PROOF POINTS
            </span>
            <p className="font-spec mt-1.5 text-[11px] leading-relaxed text-[#F6F3EC]/85 sm:text-[12px]">
              {CREDIBILITY_PROOFS.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
