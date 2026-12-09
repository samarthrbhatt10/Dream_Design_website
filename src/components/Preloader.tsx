import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BrandMark } from './BrandMark';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 820);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="dd-preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
          }}
          className="pointer-events-none fixed inset-0 z-[140] flex flex-col items-center justify-center bg-[#120907] px-6 text-[#F6F3EC]"
          role="status"
          aria-label="Loading Dream Design studio"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <BrandMark className="h-14 w-14 text-[#D8B994]" />
            <p className="mt-5 font-serif text-xl tracking-[0.22em] text-[#D8B994] uppercase sm:text-2xl">
              DREAM DESIGN
            </p>
            <p className="font-spec mt-2 text-[11px] text-[#F6F3EC]/70">
              DESIGNED BEFORE IT&apos;S SEEN
            </p>

            {/* Thin bronze hairline progress 0% -> 100% */}
            <div className="mt-7 h-px w-48 overflow-hidden bg-[#D8B994]/20 sm:w-56">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-[#D8B994]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
