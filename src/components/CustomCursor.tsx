import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

type CursorMode = 'default' | 'case' | 'play' | 'interactive';

function resolveMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof HTMLElement)) return 'default';
  if (target.closest('[data-cursor="case"]')) return 'case';
  if (target.closest('[data-cursor="play"]')) return 'play';
  if (target.closest('a, button, [role="button"], input, textarea, select')) {
    return 'interactive';
  }
  return 'default';
}

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 34, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 34, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const updateEnabled = () => setEnabled(finePointer.matches);
    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    return () => finePointer.removeEventListener('change', updateEnabled);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible((prev) => (prev ? prev : true));
      setMode(resolveMode(e.target));
    };

    const handleMouseOut = (e: MouseEvent) => {
      const fromEl = e.target as HTMLElement | null;
      const toEl = e.relatedTarget as HTMLElement | null;
      if (fromEl?.closest('[data-cursor]') && !toEl?.closest('[data-cursor]')) {
        setMode(resolveMode(toEl));
      }
      if (!toEl) {
        setMode('default');
        setVisible(false);
      }
    };

    const resetToDefault = () => {
      setMode('default');
    };

    const handleLeave = () => {
      setMode('default');
      setVisible(false);
    };

    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseout', handleMouseOut, { passive: true });
    window.addEventListener('scroll', resetToDefault, { passive: true, capture: true });
    window.addEventListener('pointerdown', resetToDefault, { passive: true });
    window.addEventListener('blur', handleLeave);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('scroll', resetToDefault, true);
      window.removeEventListener('pointerdown', resetToDefault);
      window.removeEventListener('blur', handleLeave);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const isPill = mode === 'case' || mode === 'play';

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: isPill ? 104 : mode === 'interactive' ? 22 : 10,
        height: isPill ? 34 : mode === 'interactive' ? 22 : 10,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none fixed top-0 left-0 z-[130] flex items-center justify-center rounded-full ${
        isPill
          ? 'bg-[#D8B994] text-[#120907] shadow-[0_8px_24px_rgba(18,9,7,0.35)]'
          : mode === 'interactive'
            ? 'border border-[#D8B994] bg-[#D8B994]/15'
            : 'bg-[#D8B994]'
      }`}
    >
      {isPill && (
        <span className="font-spec text-[10px] font-medium tracking-[0.12em] whitespace-nowrap">
          {mode === 'case' ? 'VIEW CASE' : 'PLAY REEL'}
        </span>
      )}
    </motion.div>
  );
};
