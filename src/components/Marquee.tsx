import React from 'react';
import { MARQUEE_ITEMS } from '../data/studioData';

export const Marquee: React.FC = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="dd-marquee-container overflow-hidden border-y border-[#D8B994]/20 bg-[#120907] py-4 select-none"
      aria-label="Dream Design disciplines ticker"
    >
      <div className="dd-marquee-track">
        {repeated.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex shrink-0 items-center whitespace-nowrap"
          >
            <span className="font-spec px-7 text-[11px] tracking-[0.18em] text-[#D8B994]/90 sm:text-[12px]">
              {item}
            </span>
            <span aria-hidden="true" className="text-[#D8B994]/40">
              •
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
