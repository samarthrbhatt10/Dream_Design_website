import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Clock, Instagram, Mail, Phone, Plus } from 'lucide-react';
import { CONTACT_INFO, STUDIO_ASSETS } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

interface FounderSectionProps {
  onOpenAudit: (presetProject?: string) => void;
}

interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

const FOUNDER_FAQS: FaqItem[] = [
  {
    index: '01',
    question: 'How long does a brand + packaging sprint take?',
    answer:
      'A focused Brand & Packaging Starter sprint runs 4 weeks from initial audit to press-ready structural dielines, finish specs, and photorealistic 3D mockups. Full Brand-to-Web Launches (including a custom Next.js or Shopify build) typically ship in 6 to 8 weeks with clear weekly checkpoints.',
  },
  {
    index: '02',
    question: 'Do you work with international clients & USD billing?',
    answer:
      'Yes. While our studio is based in Ahmedabad, India, we partner with D2C, F&B, and lifestyle founders across the US, UK, UAE, and Europe. We bill cleanly via 50/50 milestone invoices in USD, GBP, EUR, AED, or INR and hold dedicated 6 PM–10 PM IST live collaboration windows.',
  },
  {
    index: '03',
    question: 'Can you handle both design and Next.js/Shopify development?',
    answer:
      'Yes—that is our core advantage. Brand strategy, tactile packaging dielines, campaign visuals, Figma UI/UX, and full-stack Next.js or Shopify engineering all happen under one roof with zero handoff decay between design and production code.',
  },
  {
    index: '04',
    question: 'What happens in the 15-minute audit?',
    answer:
      'No sales deck or pitch fluff. We review your current packaging, Instagram presence, or live storefront together and pinpoint the exact perception leaks costing you shelf trust and mobile conversions—leaving you with an actionable fix list you can apply immediately.',
  },
];

export const FounderSection: React.FC<FounderSectionProps> = ({ onOpenAudit }) => {
  const prefersReducedMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<string>('01');

  return (
    <section id="about" className="relative">
      {/* Part A: Founder Proof & FAQ Accordion on Warm Alabaster Canvas */}
      <div id="founder" className="scroll-mt-16 bg-[#F5F2EB] py-24 text-[#1C110E] lg:py-32">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 border-b border-[#1C110E]/16 pb-16 lg:grid-cols-12 lg:gap-14 lg:pb-20">
            {/* Official Studio Emblem & Operational Specs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative overflow-hidden border border-[#1C110E]/20 bg-[#23120F]">
                <img
                  src={STUDIO_ASSETS.founderPortrait}
                  alt="Samarth Bhatt — Founder, Principal Designer & Full-Stack Engineer at Dream Design"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/4.6] w-full scale-[1.06] object-cover object-[50%_14%] sepia-[0.14] contrast-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#120907]/85 via-[#120907]/30 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-4 flex items-center justify-between border-t border-[#D8B994]/30 pt-2.5 font-spec text-[10px] text-[#F6F3EC]">
                  <span>SAMARTH BHATT · FOUNDER</span>
                  <span className="text-[#D8B994]">DREAM DESIGN</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 border-t border-[#1C110E]/15 pt-4">
                <div>
                  <span className="font-spec block text-[9px] text-[#7D5E3B]">
                    STUDIO BASE
                  </span>
                  <span className="mt-1 block text-[13px] font-medium text-[#1C110E]">
                    {CONTACT_INFO.location}
                  </span>
                </div>
                <div>
                  <span className="font-spec block text-[9px] text-[#7D5E3B]">
                    GLOBAL OVERLAP
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1C110E]">
                    <Clock className="h-3.5 w-3.5 text-[#7D5E3B]" />
                    <span>{CONTACT_INFO.overlapHours}</span>
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Founder Accountability Copy */}
            <div className="lg:col-span-7">
              <p className="font-spec text-[11px] text-[#7D5E3B] sm:text-[12px]">
                04 / FOUNDER PROOF
              </p>

              <h2 className="mt-4 font-serif text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.04] font-normal tracking-[-0.03em] text-[#1C110E]">
                Samarth Bhatt —{' '}
                <span className="italic text-[#6A4A2E]">
                  Founder, Principal Designer &amp; Full-Stack Engineer
                </span>
              </h2>

              <blockquote className="mt-7 font-serif text-xl leading-[1.45] italic text-[#1C110E] sm:text-2xl">
                “You work directly with the person designing your dieline and writing
                your storefront code—never handed off to junior account layers.”
              </blockquote>

              <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.75] text-[#1C110E]/78 sm:text-[16px]">
                Based in Ahmedabad, India, Dream Design operates with dedicated{' '}
                <strong className="font-semibold text-[#1C110E]">
                  {CONTACT_INFO.overlapHours}
                </strong>{' '}
                live collaboration windows for founders in India, the US, UK, UAE, and
                Europe. Every sprint runs on clear 50/50 milestones so your shelf
                identity, launch reels, and Next.js or Shopify store launch as one
                unmistakable brand world.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#1C110E]/15 pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-spec text-[10px] text-[#7D5E3B]">ACCOUNTABILITY</p>
                  <p className="mt-1 text-[14px] font-medium text-[#1C110E]">
                    Direct Founder-Led Craft
                  </p>
                </div>
                <div>
                  <p className="font-spec text-[10px] text-[#7D5E3B]">TIMEZONE SYNC</p>
                  <p className="mt-1 text-[14px] font-medium text-[#1C110E]">
                    6 PM–10 PM IST Overlap
                  </p>
                </div>
                <div>
                  <p className="font-spec text-[10px] text-[#7D5E3B]">ROSTER CAP</p>
                  <p className="mt-1 text-[14px] font-medium text-[#1C110E]">
                    3 Founder Sprints / Quarter
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Item Founder FAQ Accordion */}
          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-spec text-[11px] text-[#7D5E3B]">FOUNDER FAQ</p>
              <h3 className="mt-3 font-serif text-3xl leading-[1.1] font-normal text-[#1C110E] sm:text-4xl">
                Straight answers before we talk.
              </h3>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#1C110E]/70">
                Timelines, international USD billing, full-stack web handoff, and what
                you walk away with from our 15-minute audit.
              </p>
            </div>

            <div className="border-t border-dotted border-[#1C110E]/25 lg:col-span-8">
              {FOUNDER_FAQS.map((item) => {
                const isOpen = openFaq === item.index;
                return (
                  <div
                    key={item.index}
                    className="border-b border-dotted border-[#1C110E]/25"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? '' : item.index)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-5 py-6 text-left"
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-spec text-[11px] text-[#8E6D47]">
                          {item.index}
                        </span>
                        <span className="font-serif text-xl font-normal text-[#1C110E] transition-colors group-hover:text-[#6A4A2E] sm:text-2xl">
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center border border-[#1C110E]/20 transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-[#23120F] bg-[#23120F] text-[#D8B994]'
                            : 'text-[#1C110E] group-hover:border-[#1C110E]'
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key={`${item.index}-answer`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-0 text-[15px] leading-[1.72] text-[#1C110E]/76 sm:pl-11">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Part B: High-Contrast Obsidian / Champagne Bronze Closing Conversion Block */}
      <div className="relative overflow-hidden border-t border-[#D8B994]/25 bg-[#120907] py-24 text-[#F6F3EC] lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,185,148,0.14)_0%,rgba(18,9,7,0)_72%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
          <div className="border border-[#D8B994]/30 bg-[#1B0E0C]/90 p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-spec text-[11px] text-[#D8B994] sm:text-[12px]">
                  LOW-PRESSURE STARTING POINT · ZERO OBLIGATION
                </p>
                <h2 className="mt-4 font-serif text-[clamp(2.35rem,4.6vw,4.25rem)] leading-[1.02] font-normal tracking-[-0.03em] text-[#F6F3EC]">
                  Book a Free 15-Minute{' '}
                  <span className="italic text-[#D8B994]">
                    Packaging &amp; Brand Audit.
                  </span>
                </h2>
                <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.7] text-[#F6F3EC]/76 sm:text-[16px]">
                  Bring your current SKU, packaging draft, or live storefront. We will
                  walk through exactly what is costing you shelf trust and mobile
                  conversions—and hand you an actionable fix list you can use
                  immediately.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    onClick={() =>
                      onOpenAudit('Free 15-Minute Packaging & Brand Audit')
                    }
                    className="inline-flex items-center gap-2.5 bg-[#D8B994] px-8 py-4 text-[13px] font-semibold tracking-[0.09em] text-[#120907] uppercase transition-colors hover:bg-[#F6F3EC]"
                  >
                    <span>Book Your Free 15-Min Audit</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                  <span className="font-spec text-[10px] text-[#F6F3EC]/55">
                    RESPONSE WITHIN 24 HOURS · {CONTACT_INFO.overlapHours}
                  </span>
                </div>
              </div>

              {/* Direct Contact Stack */}
              <div className="border-t border-[#D8B994]/20 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <p className="font-spec text-[10px] text-[#D8B994]">
                  DIRECT STUDIO CONTACT
                </p>

                <div className="mt-5 space-y-4">
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="group flex items-center justify-between gap-3 border border-[#D8B994]/22 bg-[#120907] px-4 py-4 transition-colors hover:border-[#D8B994]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Mail className="h-4 w-4 shrink-0 text-[#D8B994]" />
                      <div className="min-w-0">
                        <span className="font-spec block text-[9px] text-[#F6F3EC]/50">
                          EMAIL
                        </span>
                        <span className="block truncate font-mono text-[12.5px] text-[#F6F3EC] group-hover:text-[#D8B994]">
                          {CONTACT_INFO.email}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D8B994]/65 group-hover:text-[#D8B994]" />
                  </a>

                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="group flex items-center justify-between gap-3 border border-[#D8B994]/22 bg-[#120907] px-4 py-4 transition-colors hover:border-[#D8B994]"
                  >
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-[#D8B994]" />
                      <div>
                        <span className="font-spec block text-[9px] text-[#F6F3EC]/50">
                          PHONE / WHATSAPP
                        </span>
                        <span className="block font-mono text-[13px] text-[#F6F3EC] group-hover:text-[#D8B994]">
                          {CONTACT_INFO.phone}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D8B994]/65 group-hover:text-[#D8B994]" />
                  </a>

                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 border border-[#D8B994]/22 bg-[#120907] px-4 py-4 transition-colors hover:border-[#D8B994]"
                  >
                    <div className="flex items-center gap-3">
                      <Instagram className="h-4 w-4 shrink-0 text-[#D8B994]" />
                      <div>
                        <span className="font-spec block text-[9px] text-[#F6F3EC]/50">
                          INSTAGRAM
                        </span>
                        <span className="block font-mono text-[13px] text-[#F6F3EC] group-hover:text-[#D8B994]">
                          {CONTACT_INFO.instagram}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D8B994]/65 group-hover:text-[#D8B994]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
