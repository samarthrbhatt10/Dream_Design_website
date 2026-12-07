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

interface HaloCardSpec {
  id: string;
  label: string;
  image: string;
  desktopHalo: { x: number; y: number; rz: number; ry: number };
  stackIndex: number;
}

// Balanced 6-card dark warm gallery halo using real KŌVARA, Gina Jazira, Nishant, VYORA & VELORA photography
const HALO_CARDS: HaloCardSpec[] = [
  {
    id: 'kovara-cup-beans',
    label: 'KŌVARA · Roasted Bean Cup',
    image: '/assets/extracted/kovara_cup_beans.jpg',
    desktopHalo: { x: -315, y: -165, rz: -7, ry: 12 },
    stackIndex: 0,
  },
  {
    id: 'gina-jazira',
    label: 'Gina Jazira · Spiced Craft',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.48_AM__1__5b160384.jpeg',
    desktopHalo: { x: 315, y: -165, rz: 7, ry: -12 },
    stackIndex: 1,
  },
  {
    id: 'nishant',
    label: 'Nishant · Fine Fragrance',
    image: '/assets/extracted/nishant_1_1536x1024.png',
    desktopHalo: { x: 375, y: 12, rz: 5, ry: -14 },
    stackIndex: 2,
  },
  {
    id: 'kovara-pouches',
    label: 'KŌVARA · Ember Roast Pouches',
    image: '/assets/extracted/kovara_pouches.jpg',
    desktopHalo: { x: 285, y: 185, rz: -5, ry: -10 },
    stackIndex: 3,
  },
  {
    id: 'vyora',
    label: 'VYORA · Fluted Glass',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_3.36.40_AM__1__8645c4ec.jpeg',
    desktopHalo: { x: -285, y: 185, rz: 6, ry: 10 },
    stackIndex: 4,
  },
  {
    id: 'velora-stone',
    label: 'VELORA · Stone & Botanical Skincare',
    image: '/assets/extracted/velora_stone_bottle.jpg',
    desktopHalo: { x: -375, y: 12, rz: -5, ry: 14 },
    stackIndex: 5,
  },
];

interface AnimatedHaloCardProps {
  card: HaloCardSpec;
  progress: MotionValue<number>;
}

const AnimatedHaloCard: React.FC<AnimatedHaloCardProps> = ({ card, progress }) => {
  const { x: startX, y: startY, rz: startRz, ry: startRy } = card.desktopHalo;

  // Tight 3D fanned stack below the monogram at 55% scroll; cards hold in outer halo until 20% so text clears first
  const centerOffset = card.stackIndex - 2.5;
  const stackX = centerOffset * 28;
  const stackY = 66 + Math.abs(centerOffset) * 6;
  const stackRz = centerOffset * 6.5;
  const stackRy = centerOffset * -10;

  const x = useTransform(progress, [0, 0.2, 0.55, 0.95], [startX, startX, stackX, stackX * 0.72]);
  const y = useTransform(progress, [0, 0.2, 0.55, 0.95], [startY, startY, stackY, stackY + 145]);
  const rotateZ = useTransform(progress, [0, 0.2, 0.55, 0.95], [startRz, startRz, stackRz, stackRz * 0.45]);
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
      className="pointer-events-none absolute top-1/2 left-1/2 -mt-[74px] -ml-[62px] h-[148px] w-[124px] overflow-hidden rounded-xl border border-[#D8B994]/30 bg-[#120907] shadow-[0_18px_42px_rgba(10,4,3,0.58)]"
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

const OpeningRitualStage: React.FC = () => {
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
  const monogramY = useTransform(smoothProgress, [0, 0.2, 0.55, 0.92], [0, 0, -104, -130]);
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
      className="relative h-[130vh] bg-[#23120F]"
    >
      <div
        style={{ perspective: '1200px' }}
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#23120F] text-[#F6F3EC]"
      >
        {/* Subtle warm radial bronze glow centered behind monogram */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,185,148,0.12)_0%,rgba(35,18,15,0)_68%)]"
        />

        {/* Compact 6-Card Outer Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center md:scale-[0.8] lg:scale-100"
        >
          <div className="relative h-full w-full">
            {HALO_CARDS.map((card) => (
              <AnimatedHaloCard
                key={card.id}
                card={card}
                progress={smoothProgress}
              />
            ))}
          </div>
        </div>

        {/* Centerpiece Monogram & Intro Copy (Never Overlapped) */}
        <div className="relative z-30 flex max-w-[360px] flex-col items-center px-4 text-center">
          <motion.div
            style={{
              y: monogramY,
              scale: monogramScale,
              opacity: monogramOpacity,
              willChange: 'transform, opacity',
            }}
            className="flex flex-col items-center"
          >
            <BrandMark className="h-12 w-12 text-[#D8B994] sm:h-14 sm:w-14" />
            <p className="font-spec mt-4 text-[10px] tracking-[0.22em] text-[#D8B994] sm:text-[11px]">
              DESIGNED BEFORE IT&apos;S SEEN
            </p>
          </motion.div>

          <motion.div
            style={{
              opacity: textOpacity,
              y: textY,
              willChange: 'transform, opacity',
            }}
            className="mt-4 flex flex-col items-center"
          >
            <p className="font-serif text-3xl leading-[1.08] font-normal italic text-[#F6F3EC] sm:text-4xl">
              Where brands become rituals.
            </p>

            <div className="mt-6 flex items-center gap-2 font-spec text-[10px] tracking-[0.18em] text-[#F6F3EC]/62">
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
          className="font-spec absolute right-6 bottom-6 z-40 inline-flex items-center gap-1.5 border border-[#D8B994]/30 bg-[#120907]/70 px-4 py-2.5 text-[10px] tracking-[0.14em] text-[#F6F3EC]/80 backdrop-blur-sm transition-colors hover:border-[#D8B994] hover:text-[#D8B994] lg:right-10 lg:bottom-8"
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

  // Disable pinned scroll intro on mobile (<768px) or reduced-motion so visitors land directly on Hero
  if (prefersReducedMotion || isMobile) {
    return null;
  }

  return <OpeningRitualStage />;
};
