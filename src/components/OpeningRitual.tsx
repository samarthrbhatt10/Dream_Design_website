import React, { useEffect, useRef, useState } from 'react';
import {
  MotionValue,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface CardCoords {
  x: number;
  y: number;
  rz: number;
  ry: number;
}

interface HaloCardSpec {
  id: string;
  label: string;
  image: string;
  desktopHalo: CardCoords;
  mobileHalo: CardCoords;
  stackIndex: number;
}

// Balanced 6-card dark warm gallery halo using real KŌVARA, Gina Jazira, Nishant, VYORA & VELORA photography
const HALO_CARDS: HaloCardSpec[] = [
  {
    id: 'kovara-cup-beans',
    label: 'KŌVARA · Roasted Bean Cup',
    image: '/assets/extracted/kovara_cup_beans.jpg',
    desktopHalo: { x: -315, y: -165, rz: -7, ry: 12 },
    mobileHalo: { x: -108, y: -200, rz: -9, ry: 8 },
    stackIndex: 0,
  },
  {
    id: 'gina-jazira',
    label: 'Gina Jazira · Spiced Craft',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.48_AM__1__5b160384.jpeg',
    desktopHalo: { x: 315, y: -165, rz: 7, ry: -12 },
    mobileHalo: { x: 0, y: -222, rz: 2, ry: 0 },
    stackIndex: 1,
  },
  {
    id: 'nishant',
    label: 'Nishant · Fine Fragrance',
    image: '/assets/extracted/nishant_1_1536x1024.png',
    desktopHalo: { x: 375, y: 12, rz: 5, ry: -14 },
    mobileHalo: { x: 108, y: -200, rz: 9, ry: -8 },
    stackIndex: 2,
  },
  {
    id: 'kovara-pouches',
    label: 'KŌVARA · Ember Roast Pouches',
    image: '/assets/extracted/kovara_pouches.jpg',
    desktopHalo: { x: 285, y: 185, rz: -5, ry: -10 },
    mobileHalo: { x: 108, y: 192, rz: -8, ry: -8 },
    stackIndex: 3,
  },
  {
    id: 'vyora',
    label: 'VYORA · Fluted Glass',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.40_AM__1__8645c4ec.jpeg',
    desktopHalo: { x: -285, y: 185, rz: 6, ry: 10 },
    mobileHalo: { x: 0, y: 212, rz: -2, ry: 0 },
    stackIndex: 4,
  },
  {
    id: 'velora-stone',
    label: 'VELORA · Stone & Botanical Skincare',
    image: '/assets/extracted/velora_stone_bottle.jpg',
    desktopHalo: { x: -375, y: 12, rz: -5, ry: 14 },
    mobileHalo: { x: -108, y: 192, rz: 8, ry: 8 },
    stackIndex: 5,
  },
];

interface AnimatedHaloCardProps {
  card: HaloCardSpec;
  progress: MotionValue<number>;
  isMobile: boolean;
}

const AnimatedHaloCard: React.FC<AnimatedHaloCardProps> = ({
  card,
  progress,
  isMobile,
}) => {
  const { x: startX, y: startY, rz: startRz, ry: startRy } = isMobile
    ? card.mobileHalo
    : card.desktopHalo;

  // Tight 3D fanned stack below the monogram at 55% scroll; cards hold in outer halo until 20% so text clears first
  const centerOffset = card.stackIndex - 2.5;
  const stackX = centerOffset * (isMobile ? 18 : 28);
  const stackY = (isMobile ? 54 : 66) + Math.abs(centerOffset) * (isMobile ? 4 : 6);
  const stackRz = centerOffset * (isMobile ? 5.5 : 6.5);
  const stackRy = centerOffset * (isMobile ? -7 : -10);

  const x = useTransform(progress, [0, 0.2, 0.55, 0.95], [startX, startX, stackX, stackX * 0.72]);
  const y = useTransform(
    progress,
    [0, 0.2, 0.55, 0.95],
    [startY, startY, stackY, stackY + (isMobile ? 110 : 145)]
  );
  const rotateZ = useTransform(
    progress,
    [0, 0.2, 0.55, 0.95],
    [startRz, startRz, stackRz, stackRz * 0.45]
  );
  const rotateY = useTransform(progress, [0, 0.2, 0.55, 0.95], [startRy, startRy, stackRy, 0]);
  const scale = useTransform(progress, [0, 0.2, 0.55, 0.95], [1, 1, 1.04, 0.88]);
  const opacity = useTransform(progress, [0, 0.55, 0.95], [1, 1, 0]);

  return (
    <motion.div
      style={{
        x,
        y,
        rotateZ,
        rotateY,
        scale,
        opacity,
        zIndex: 10 + card.stackIndex,
        transformStyle: 'preserve-3d',
        willChange: 'transform, opacity',
      }}
      className="pointer-events-none absolute top-1/2 left-1/2 -mt-[54px] -ml-[44px] h-[108px] w-[88px] overflow-hidden rounded-xl border border-[#D8B994]/30 bg-[#120907] shadow-[0_18px_42px_rgba(10,4,3,0.58)] sm:-mt-[62px] sm:-ml-[52px] sm:h-[124px] sm:w-[104px] md:-mt-[74px] md:-ml-[62px] md:h-[148px] md:w-[124px]"
    >
      <img
        src={card.image}
        alt={card.label}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover brightness-[0.93] contrast-[1.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(18,9,7,0.42)_100%)]"
      />
    </motion.div>
  );
};

interface OpeningRitualStageProps {
  isMobile: boolean;
}

const OpeningRitualStage: React.FC<OpeningRitualStageProps> = ({ isMobile }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.3,
  });

  // Fade intro text completely out by 20% scroll strictly BEFORE cards pull inward
  const textOpacity = useTransform(smoothProgress, [0, 0.08, 0.2], [1, 0.8, 0]);
  const textY = useTransform(smoothProgress, [0, 0.2], [0, -18]);

  // Centerpiece monogram glides smoothly up as fanned stack forms below, then dissolves cleanly
  const monogramY = useTransform(
    smoothProgress,
    [0, 0.2, 0.55, 0.92],
    [0, 0, isMobile ? -84 : -104, isMobile ? -108 : -130]
  );
  const monogramScale = useTransform(smoothProgress, [0, 0.55, 0.92], [1, 0.92, 0.85]);
  const monogramOpacity = useTransform(smoothProgress, [0, 0.55, 0.92], [1, 1, 0]);

  const skipOpacity = useTransform(smoothProgress, [0, 0.45, 0.7], [1, 0.8, 0]);

  const handleSkipIntro = () => {
    const heroEl = document.getElementById('hero-stage');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={wrapperRef}
      aria-label="Dream Design Opening Ritual"
      className="relative h-[150vh] bg-[#23120F] md:h-[130vh]"
    >
      <div
        style={{ perspective: '1200px' }}
        className="sticky top-0 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#23120F] text-[#F6F3EC] md:h-screen"
      >
        {/* Subtle warm radial bronze glow centered behind monogram */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,185,148,0.12)_0%,rgba(35,18,15,0)_68%)] md:h-[540px] md:w-[540px]"
        />

        {/* Compact 6-Card Outer Halo (Top/Bottom framing on mobile, Full 360 Halo on desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center md:scale-[0.8] lg:scale-100"
        >
          <div className="relative h-full w-full">
            {HALO_CARDS.map((card) => (
              <AnimatedHaloCard
                key={`${card.id}-${isMobile ? 'm' : 'd'}`}
                card={card}
                progress={smoothProgress}
                isMobile={isMobile}
              />
            ))}
          </div>
        </div>

        {/* Centerpiece Monogram & Intro Copy (Never Overlapped on Mobile or Desktop) */}
        <div className="relative z-30 flex max-w-[300px] flex-col items-center px-4 text-center sm:max-w-[360px]">
          <motion.div
            style={{
              y: monogramY,
              scale: monogramScale,
              opacity: monogramOpacity,
              willChange: 'transform, opacity',
            }}
            className="flex flex-col items-center"
          >
            <BrandMark className="h-10 w-10 text-[#D8B994] sm:h-14 sm:w-14" />
            <p className="font-spec mt-3 text-[9.5px] tracking-[0.2em] text-[#D8B994] sm:mt-4 sm:text-[11px] sm:tracking-[0.22em]">
              DESIGNED BEFORE IT&apos;S SEEN
            </p>
          </motion.div>

          <motion.div
            style={{
              opacity: textOpacity,
              y: textY,
              willChange: 'transform, opacity',
            }}
            className="mt-3 flex flex-col items-center sm:mt-4"
          >
            <p className="font-serif text-[1.75rem] leading-[1.08] font-normal italic text-[#F6F3EC] sm:text-4xl">
              Where brands become rituals.
            </p>

            <div className="mt-4 flex items-center gap-2 font-spec text-[9.5px] tracking-[0.18em] text-[#F6F3EC]/62 sm:mt-6 sm:text-[10px]">
              <span>SCROLL TO ENTER</span>
              <ArrowDown className="h-3 w-3 text-[#D8B994]" />
            </div>
          </motion.div>
        </div>

        {/* Bottom-Right Subtle Skip Intro Button */}
        <motion.button
          type="button"
          onClick={handleSkipIntro}
          style={{ opacity: skipOpacity }}
          className="font-spec absolute right-4 bottom-4 z-40 inline-flex cursor-pointer items-center gap-1.5 border border-[#D8B994]/30 bg-[#120907]/80 px-3.5 py-2 text-[9.5px] tracking-[0.14em] text-[#F6F3EC]/85 backdrop-blur-sm transition-colors hover:border-[#D8B994] hover:text-[#D8B994] sm:right-6 sm:bottom-6 sm:px-4 sm:py-2.5 sm:text-[10px] lg:right-10 lg:bottom-8"
        >
          <span>Skip Intro</span>
          <ArrowDown className="h-3 w-3 text-[#D8B994]" />
        </motion.button>
      </div>
    </section>
  );
};

export const OpeningRitual: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  if (prefersReducedMotion) {
    return null;
  }

  return <OpeningRitualStage isMobile={isMobile} />;
};
