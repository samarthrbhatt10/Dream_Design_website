import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/studioData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onOpenAudit: (presetProject?: string) => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work', index: '01' },
  { label: 'Services', href: '#services', index: '02' },
  { label: 'About', href: '#about', index: '03' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenAudit }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return isMobile || reduced;
  });

  useEffect(() => {
    const evaluateVisibility = () => {
      const heroEl = document.getElementById('hero-stage');
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (isMobile || reduced || !heroEl) {
        setNavVisible(true);
        return;
      }

      const heroRect = heroEl.getBoundingClientRect();
      // Reveal smoothly once the Hero enters view
      setNavVisible(heroRect.top <= window.innerHeight * 0.55);
    };

    evaluateVisibility();
    window.addEventListener('scroll', evaluateVisibility, { passive: true });
    window.addEventListener('resize', evaluateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', evaluateVisibility);
      window.removeEventListener('resize', evaluateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      {/* Centered Floating Frosted-Glass Pill Navbar (hidden during Opening Ritual, fades in on Hero) */}
      <header
        aria-hidden={!navVisible && !menuOpen}
        className={`pointer-events-none fixed top-4 right-0 left-0 flex justify-center px-4 transition-all duration-500 ease-out sm:top-5 ${
          menuOpen ? 'z-[105]' : 'z-40'
        } ${
          navVisible || menuOpen
            ? 'translate-y-0 opacity-100'
            : '-translate-y-2 opacity-0'
        }`}
      >
        <div
          className={`flex h-13 w-full max-w-[460px] items-center justify-between gap-4 border border-[#D8B994]/28 bg-[#120907]/82 px-4 text-[#F6F3EC] shadow-[0_14px_40px_rgba(10,4,3,0.55)] backdrop-blur-md ${
            navVisible || menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Left: Dream Design Monogram */}
          <a
            href="#hero-stage"
            onClick={() => setMenuOpen(false)}
            aria-label="Dream Design Hero"
            tabIndex={navVisible || menuOpen ? 0 : -1}
            className="flex shrink-0 items-center gap-2 transition-opacity hover:opacity-85"
          >
            <BrandMark className="h-6 w-6 text-[#D8B994]" />
          </a>

          {/* Center: Official Tagline */}
          <span className="font-spec truncate text-[10px] tracking-[0.18em] text-[#F6F3EC]/85 sm:text-[11px]">
            DESIGNED BEFORE IT&apos;S SEEN
          </span>

          {/* Right: Menu / Nav Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            tabIndex={navVisible || menuOpen ? 0 : -1}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[#F6F3EC] transition-colors hover:text-[#D8B994]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Clean Floating Editorial Navigation Drawer (4 Lean Items) */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-20 sm:pt-22">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.nav
              aria-label="Primary Navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-[460px] border border-[#D8B994]/35 bg-[#120907] p-6 text-[#F6F3EC] shadow-[0_28px_80px_rgba(0,0,0,0.85)] sm:p-7"
            >
              <div className="divide-y divide-[#D8B994]/15 border-b border-[#D8B994]/15">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline justify-between py-4 transition-colors hover:text-[#D8B994]"
                  >
                    <span className="font-serif text-3xl font-normal tracking-[-0.02em]">
                      {item.label}
                    </span>
                    <span className="font-spec text-[11px] text-[#D8B994]/70 group-hover:text-[#D8B994]">
                      {item.index}
                    </span>
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAudit('Free 15-Minute Packaging & Brand Audit');
                }}
                className="mt-6 flex w-full cursor-pointer items-center justify-between bg-[#D8B994] px-5 py-4 text-[12px] font-semibold tracking-[0.1em] text-[#120907] uppercase transition-colors hover:bg-[#F6F3EC]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-spec text-[10px] text-[#F6F3EC]/55">
                <span>{CONTACT_INFO.location}</span>
                <span>{CONTACT_INFO.overlapHours}</span>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
