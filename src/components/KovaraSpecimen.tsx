import React from 'react';

interface KovaraSpecimenProps {
  compact?: boolean;
}

/**
 * Architectural brand & packaging specimen crafted faithfully from Case Study 03 (KŌVARA PDF):
 * Deep Forest Green (#1F3A2E), Warm Champagne Sand (#E8DFCE), Natural Kraft (#B68B59),
 * custom elongated macron wordmark, pinwheel mosaic trim, Ember Roast 250g pouch & café ritual specs.
 */
export const KovaraSpecimen: React.FC<KovaraSpecimenProps> = ({ compact = false }) => {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1F3A2E] text-[#E8DFCE]">
      {/* Geometric Pinwheel Mosaic Top Trim */}
      <div
        aria-hidden="true"
        className="h-3.5 w-full border-b border-[#E8DFCE]/25"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(232,223,206,0.22) 0 6px, transparent 6px 12px), repeating-linear-gradient(-45deg, rgba(182,139,89,0.28) 0 6px, transparent 6px 12px)',
        }}
      />

      <div className={`flex flex-1 flex-col justify-between ${compact ? 'p-6 sm:p-8' : 'p-7 sm:p-10'}`}>
        {/* Top Meta Bar */}
        <div className="flex items-center justify-between font-spec text-[10px] text-[#E8DFCE]/70">
          <span>0-TO-1 BRAND CREATION</span>
          <span>COLOMBIA &amp; ETHIOPIA · 250G</span>
        </div>

        {/* Center Architectural Wordmark + Packaging Grid */}
        <div className="my-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
          {/* Primary Macron Wordmark */}
          <div className="sm:col-span-7">
            <p className="font-spec text-[10px] tracking-[0.22em] text-[#B68B59]">
              CRAFTED FOR THE PAUSE
            </p>
            <div className="mt-2 font-serif text-[clamp(2.6rem,5vw,4.3rem)] leading-none tracking-[0.14em] text-[#E8DFCE]">
              K<span className="relative inline-block">O
                <span
                  aria-hidden="true"
                  className="absolute -top-1 left-[-8%] right-[-8%] h-[2px] bg-[#E8DFCE]"
                />
              </span>
              VARA
            </div>
            <p className="mt-3 font-serif text-lg italic text-[#E8DFCE]/85">
              Slow Brew. Strong Soul.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-spec text-[10px] text-[#E8DFCE]/65">
              <span>#1F3A2E FOREST</span>
              <span>·</span>
              <span>#E8DFCE SAND</span>
              <span>·</span>
              <span>KRAFT BOARD</span>
            </div>
          </div>

          {/* Right Mini Framed Alabaster Café Menu & Pouch Spec Card */}
          <div className="border border-[#E8DFCE]/25 bg-[#E8DFCE] p-4 text-[#1F3A2E] sm:col-span-5">
            <div className="flex items-center justify-between border-b border-[#1F3A2E]/20 pb-2 font-spec text-[9px]">
              <span>EMBER ROAST</span>
              <span>ROAST ●●●●○</span>
            </div>
            <div className="mt-3 space-y-1.5 text-[11px]">
              <div className="flex justify-between font-medium">
                <span>Espresso Ritual</span>
                <span className="font-mono">₹160</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Pour-Over Single Origin</span>
                <span className="font-mono">₹220</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Caramel Espresso Frappe</span>
                <span className="font-mono">₹280</span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-[#1F3A2E]/20 pt-2 font-spec text-[9px] text-[#1F3A2E]/75">
              <span>SCAN &amp; ORDER QR</span>
              <span>FRENCH PRESS GUIDE</span>
            </div>
          </div>
        </div>

        {/* Bottom Specification Strip */}
        <div className="flex items-center justify-between border-t border-[#E8DFCE]/18 pt-3 font-spec text-[10px] text-[#E8DFCE]/65">
          <span>DOUBLE-WALL CUPS · STAMP LOYALTY · MOBILE UX</span>
          <span className="text-[#B68B59]">CASE 01</span>
        </div>
      </div>

      {/* Geometric Pinwheel Mosaic Bottom Trim */}
      <div
        aria-hidden="true"
        className="h-3.5 w-full border-t border-[#E8DFCE]/25"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(232,223,206,0.22) 0 6px, transparent 6px 12px), repeating-linear-gradient(-45deg, rgba(182,139,89,0.28) 0 6px, transparent 6px 12px)',
        }}
      />
    </div>
  );
};
