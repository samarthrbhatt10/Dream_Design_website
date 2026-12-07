import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MoveHorizontal,
  X,
} from 'lucide-react';
import { BeforeAfterMedia, CaseStudy } from '../data/studioData';
import { KovaraSpecimen } from './KovaraSpecimen';

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  onClose: () => void;
  onBuildSimilar: (projectTitle: string) => void;
}

const BeforeAfterSlider: React.FC<{ media: BeforeAfterMedia }> = ({ media }) => {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPos(50);
  }, [media.beforeSrc, media.afterSrc]);

  const updateFromClientX = useCallback((clientX: number) => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(8, Math.min(92, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="mt-8 border-b border-[#D8B994]/18 pb-8">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-spec text-[11px] text-[#D8B994]">
          INTERACTIVE BEFORE / AFTER TRANSFORMATION
        </p>
        <p className="font-spec text-[10px] text-[#F6F3EC]/55">
          DRAG SLIDER TO COMPARE
        </p>
      </div>

      <div
        ref={boxRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-[420px] w-full cursor-ew-resize overflow-hidden border border-[#D8B994]/25 bg-white select-none touch-none sm:h-[470px]"
        role="group"
        aria-label="Interactive Before and After packaging comparison"
      >
        {/* Base Layer: AFTER */}
        <div className="absolute inset-0 flex items-center justify-center bg-white">
          <img
            src={media.afterSrc}
            alt={media.afterLabel}
            referrerPolicy="no-referrer"
            className="h-full w-auto max-w-full object-contain py-6"
            draggable={false}
          />
          <span className="font-spec absolute top-4 right-4 bg-[#23120F] px-3 py-1.5 text-[10px] text-[#D8B994]">
            {media.afterLabel}
          </span>
        </div>

        {/* Clipped Layer: BEFORE */}
        <div
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          className="absolute inset-0 flex items-center justify-center bg-[#F8F6F2]"
        >
          <img
            src={media.beforeSrc}
            alt={media.beforeLabel}
            referrerPolicy="no-referrer"
            className="h-full w-auto max-w-full object-contain py-6"
            draggable={false}
          />
          <span className="font-spec absolute top-4 left-4 bg-[#1C110E]/85 px-3 py-1.5 text-[10px] text-[#F6F3EC]">
            {media.beforeLabel}
          </span>
        </div>

        {/* Vertical Bronze Divider & Drag Handle */}
        <div
          style={{ left: `${pos}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
        >
          <div className="h-full w-0.5 bg-[#23120F] shadow-[0_0_12px_rgba(35,18,15,0.45)]" />
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8B994] bg-[#23120F] text-[#D8B994] shadow-xl">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        <input
          type="range"
          min={8}
          max={92}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare legacy bottle with redesigned craft packaging"
          className="sr-only"
        />
      </div>

      <p className="mt-3 text-[13px] text-[#F6F3EC]/65">{media.caption}</p>
    </div>
  );
};

export const CaseStudyDrawer: React.FC<CaseStudyDrawerProps> = ({
  study,
  onClose,
  onBuildSimilar,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setLightboxIndex(null);
  }, [study?.id]);

  useEffect(() => {
    if (!study) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') {
          e.stopPropagation();
          setLightboxIndex(null);
        } else if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % study.gallery.length
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + study.gallery.length) % study.gallery.length
          );
        }
        return;
      }

      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [study, onClose, lightboxIndex]);

  const activeLightboxItem =
    study && lightboxIndex !== null ? study.gallery[lightboxIndex] : null;

  return (
    <AnimatePresence>
      {study && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#120907]/75 backdrop-blur-sm"
          />

          {/* Slide-Over Panel: width min(92vw, 880px) */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: 'min(92vw, 880px)' }}
            className="relative z-10 flex h-full flex-col border-l border-[#D8B994]/25 bg-[#1B0E0C] text-[#F6F3EC] shadow-2xl"
          >
            {/* Top Sticky Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#D8B994]/20 bg-[#120907]/95 px-6 py-5 sm:px-8">
              <div>
                <p className="font-spec text-[10px] text-[#D8B994]">
                  CASE STUDY {study.index} · {study.clientOrigin}
                  {study.labBadge ? ` · ${study.labBadge}` : ''}
                </p>
                <h2
                  id="case-study-drawer-title"
                  className="mt-1 font-serif text-2xl font-normal text-[#F6F3EC] sm:text-3xl"
                >
                  {study.title} —{' '}
                  <span className="italic text-[#D8B994]">{study.subtitle}</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#D8B994]/30 text-[#F6F3EC] transition-colors hover:border-[#D8B994] hover:text-[#D8B994]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Editorial Body */}
            <div className="dd-drawer-scroll flex-1 overflow-y-auto px-6 py-8 sm:px-8 sm:py-10">
              {/* Lead Visual */}
              <div className="overflow-hidden border border-[#D8B994]/20 bg-[#120907]">
                {study.isKovaraSpecimen ? (
                  <div className="aspect-[16/10] w-full">
                    <KovaraSpecimen compact />
                  </div>
                ) : (
                  <img
                    src={study.coverImage}
                    alt={`${study.title} hero visual`}
                    referrerPolicy="no-referrer"
                    className="max-h-[480px] w-full object-cover"
                  />
                )}
              </div>

              {/* Outcome Banner + Hook */}
              <div className="mt-8 border-b border-[#D8B994]/18 pb-8">
                <p className="font-spec text-[11px] text-[#D8B994]/85">
                  {study.tags.join(' · ')}
                </p>
                <p className="mt-4 text-[17px] leading-[1.55] font-semibold text-[#F6F3EC] sm:text-[19px]">
                  {study.businessOutcome}
                </p>
                <p className="mt-4 font-serif text-xl leading-[1.38] font-normal italic text-[#D8B994]/90 sm:text-2xl">
                  {study.hook}
                </p>
              </div>

              {/* Tactile & Digital Proof Strip */}
              <div className="mt-8 border border-[#D8B994]/25 bg-[#120907] p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D8B994]/18 pb-4">
                  <p className="font-spec text-[11px] text-[#D8B994]">
                    TACTILE &amp; DIGITAL PROOF
                  </p>
                  <p className="font-spec text-[10px] text-[#F6F3EC]/60">
                    {study.tactileProof.textureHighlight}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="font-spec text-[10px] text-[#D8B994]/80">
                      PHYSICAL MATERIAL &amp; PRINT SPECS
                    </p>
                    <ul className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-[#F6F3EC]/82">
                      {study.tactileProof.materialSpecs.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-[#D8B994]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#D8B994]/15 pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                    <p className="font-spec text-[10px] text-[#D8B994]/80">
                      SOCIAL ADS · RETAIL SELL-THROUGH · MOBILE CONVERSION
                    </p>
                    <ul className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-[#F6F3EC]/82">
                      {study.tactileProof.digitalTranslation.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-[#D8B994]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Interactive Before / After Slider (Gina Jazira) */}
              {study.beforeAfter && <BeforeAfterSlider media={study.beforeAfter} />}

              {/* 01. Friction / 02. Craft / 03. Impact */}
              <div className="mt-8 divide-y divide-[#D8B994]/15 border-b border-[#D8B994]/15">
                <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                  <h3 className="font-spec text-[11px] text-[#D8B994] sm:col-span-4">
                    01. THE FRICTION
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#F6F3EC]/80 sm:col-span-8">
                    {study.friction}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                  <h3 className="font-spec text-[11px] text-[#D8B994] sm:col-span-4">
                    02. THE CRAFT
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#F6F3EC]/80 sm:col-span-8">
                    {study.craft}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                  <h3 className="font-spec text-[11px] text-[#D8B994] sm:col-span-4">
                    03. THE IMPACT
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#F6F3EC]/80 sm:col-span-8">
                    {study.impact}
                  </p>
                </div>
              </div>

              {/* Material & Tech Specs + Brand Palette */}
              <div className="mt-8 grid grid-cols-1 gap-8 border-b border-[#D8B994]/18 pb-8 sm:grid-cols-2">
                <div>
                  <p className="font-spec text-[11px] text-[#D8B994]">
                    DELIVERABLES &amp; SPECIFICATIONS
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {study.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-center gap-3 border-b border-[#D8B994]/10 pb-2 text-[14px] text-[#F6F3EC]/82"
                      >
                        <span className="h-1 w-1 shrink-0 bg-[#D8B994]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-spec text-[11px] text-[#D8B994]">
                    COLOR ARCHITECTURE
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {study.palette.map((swatch) => (
                      <div
                        key={swatch.hex}
                        className="border border-[#D8B994]/20 bg-[#120907] p-3"
                      >
                        <div
                          style={{ backgroundColor: swatch.hex }}
                          className="h-10 w-full border border-white/10"
                        />
                        <p className="mt-2.5 text-[13px] font-medium text-[#F6F3EC]">
                          {swatch.name}
                        </p>
                        <p className="font-spec text-[10px] text-[#D8B994]/80">
                          {swatch.hex}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Before / After Strategic Audit Table */}
              {study.auditTable.length > 0 && (
                <div className="mt-8 border-b border-[#D8B994]/18 pb-8">
                  <p className="font-spec text-[11px] text-[#D8B994]">
                    STRATEGIC AUDIT · BEFORE VS. AFTER
                  </p>
                  <div className="mt-4 overflow-x-auto border border-[#D8B994]/20">
                    <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-[#D8B994]/20 bg-[#120907] font-spec text-[10px] text-[#D8B994]">
                          <th className="px-4 py-3 font-medium">DIMENSION</th>
                          <th className="px-4 py-3 font-medium">BEFORE</th>
                          <th className="px-4 py-3 font-medium">AFTER DREAM DESIGN</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D8B994]/15">
                        {study.auditTable.map((row) => (
                          <tr key={row.dimension} className="align-top">
                            <td className="px-4 py-3.5 font-medium text-[#F6F3EC]">
                              {row.dimension}
                            </td>
                            <td className="px-4 py-3.5 text-[#F6F3EC]/60">
                              {row.before}
                            </td>
                            <td className="px-4 py-3.5 text-[#F6F3EC]/92">
                              {row.after}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Embedded Motion Reel if attached */}
              {study.reelVideo && (
                <div className="mt-8 border-b border-[#D8B994]/18 pb-8">
                  <p className="font-spec text-[11px] text-[#D8B994]">
                    MOTION DIRECTION · {study.reelVideo.label}
                  </p>
                  <div className="mt-4 overflow-hidden border border-[#D8B994]/20 bg-[#120907]">
                    <video
                      src={study.reelVideo.src}
                      poster={study.reelVideo.poster}
                      controls
                      playsInline
                      preload="metadata"
                      className="max-h-[460px] w-full bg-black object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Responsive 2-Column Brand World Gallery (Click-to-Expand Lightbox) */}
              {study.gallery.length > 0 && (
                <div className="mt-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-spec text-[11px] text-[#D8B994]">
                      {study.id === 'kovara'
                        ? `BRAND WORLD GALLERY (${study.gallery.length})`
                        : `PROJECT ARTIFACTS & CAMPAIGN FRAMES (${study.gallery.length})`}
                    </p>
                    <p className="font-spec text-[10px] text-[#F6F3EC]/50">
                      CLICK ANY IMAGE TO EXPAND
                    </p>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {study.gallery.map((img, idx) => (
                      <figure
                        key={img.src}
                        className={`group overflow-hidden border border-[#D8B994]/22 bg-[#120907] transition-colors hover:border-[#D8B994]/70 ${
                          img.aspect === 'landscape' ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          aria-label={`Expand image: ${img.caption}`}
                          className="relative block w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#D8B994]"
                        >
                          <img
                            src={img.src}
                            alt={img.caption}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                              img.aspect === 'landscape'
                                ? 'max-h-[420px]'
                                : 'aspect-[4/4.6]'
                            }`}
                          />
                          <div className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-[#D8B994]/45 bg-[#120907]/75 text-[#D8B994] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                            <Maximize2 className="h-3.5 w-3.5" />
                          </div>
                        </button>
                        <figcaption className="border-t border-[#D8B994]/15 px-4 py-3 font-spec text-[10px] leading-relaxed text-[#F6F3EC]/68">
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Sticky Action Footer */}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-[#D8B994]/20 bg-[#120907] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
              <p className="font-spec text-[11px] text-[#F6F3EC]/65">
                50/50 MILESTONE BILLING · DIRECT FOUNDER ACCESS
              </p>
              <button
                type="button"
                onClick={() => {
                  const projectTitle = study.title;
                  onClose();
                  onBuildSimilar(projectTitle);
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#D8B994] px-6 py-3.5 text-[12px] font-semibold tracking-[0.1em] text-[#120907] uppercase transition-colors hover:bg-[#F6F3EC] sm:w-auto"
              >
                <span>Build Something Like This</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.aside>

          {/* Click-to-Expand Fullscreen Gallery Lightbox */}
          <AnimatePresence>
            {activeLightboxItem && lightboxIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#120907]/95 p-4 backdrop-blur-md sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-label={`Expanded gallery view: ${activeLightboxItem.caption}`}
                onClick={() => setLightboxIndex(null)}
              >
                <div
                  className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Top Bar */}
                  <div className="mb-3 flex w-full items-center justify-between gap-4">
                    <span className="font-spec text-[10px] text-[#D8B994]">
                      {study.title} · {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                      {String(study.gallery.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      aria-label="Close expanded image"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#D8B994]/35 bg-[#120907] text-[#F6F3EC] transition-colors hover:border-[#D8B994] hover:text-[#D8B994]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Expanded Image Stage */}
                  <div className="relative flex w-full items-center justify-center">
                    {study.gallery.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex - 1 + study.gallery.length) %
                              study.gallery.length
                          )
                        }
                        aria-label="Previous gallery image"
                        className="absolute left-2 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D8B994]/35 bg-[#120907]/85 text-[#F6F3EC] backdrop-blur-sm transition-colors hover:border-[#D8B994] hover:text-[#D8B994] sm:left-4"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                    )}

                    <motion.img
                      key={activeLightboxItem.src}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      src={activeLightboxItem.src}
                      alt={activeLightboxItem.caption}
                      referrerPolicy="no-referrer"
                      className="max-h-[76vh] w-auto max-w-full border border-[#D8B994]/25 bg-[#120907] object-contain shadow-2xl"
                    />

                    {study.gallery.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((lightboxIndex + 1) % study.gallery.length)
                        }
                        aria-label="Next gallery image"
                        className="absolute right-2 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D8B994]/35 bg-[#120907]/85 text-[#F6F3EC] backdrop-blur-sm transition-colors hover:border-[#D8B994] hover:text-[#D8B994] sm:right-4"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    )}
                  </div>

                  {/* Caption */}
                  <p className="font-spec mt-4 max-w-3xl text-center text-[10px] leading-relaxed text-[#F6F3EC]/78">
                    {activeLightboxItem.caption}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
};
