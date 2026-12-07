import React from 'react';
import { ArrowUpRight, Instagram, Mail, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/studioData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenAudit: (presetProject?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAudit }) => {
  return (
    <footer className="border-t border-[#D8B994]/18 bg-[#120907] text-[#F6F3EC]">
      <div className="mx-auto max-w-[1380px] px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-[#D8B994]/15 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandMark className="h-9 w-9 text-[#D8B994]" />
              <div>
                <p className="font-serif text-xl tracking-[0.18em] text-[#F6F3EC] uppercase">
                  DREAM DESIGN
                </p>
                <p className="font-spec text-[10px] text-[#D8B994]/80">
                  DESIGNED BEFORE IT&apos;S SEEN
                </p>
              </div>
            </a>
            <p className="mt-5 max-w-[38ch] text-[14px] leading-relaxed text-[#F6F3EC]/62">
              Independent branding, tactile packaging, campaign content, and full-stack
              Next.js &amp; Shopify studio founded by Samarth Bhatt in Ahmedabad, India.
            </p>
          </div>

          {/* Lean Navigation Mirror */}
          <div className="md:col-span-3">
            <p className="font-spec text-[10px] text-[#D8B994]">NAVIGATION</p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#F6F3EC]/75">
              <li>
                <a href="#work" className="transition-colors hover:text-[#D8B994]">
                  Work
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-[#D8B994]">
                  Services
                </a>
              </li>
              <li>
                <a href="#process" className="transition-colors hover:text-[#D8B994]">
                  Process
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#D8B994]">
                  About
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenAudit()}
                  className="inline-flex items-center gap-1 text-[#D8B994] transition-colors hover:text-[#F6F3EC]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Markets */}
          <div className="md:col-span-4">
            <p className="font-spec text-[10px] text-[#D8B994]">STUDIO DESK</p>
            <div className="mt-4 space-y-3 text-[14px] text-[#F6F3EC]/78">
              <p>
                {CONTACT_INFO.location} ·{' '}
                <span className="text-[#F6F3EC]/55">{CONTACT_INFO.overlapHours}</span>
              </p>

              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-2 text-[13px] text-[#F6F3EC]/85 transition-colors hover:text-[#D8B994]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#D8B994]" />
                <span className="font-mono text-[12px]">{CONTACT_INFO.email}</span>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2 text-[13px] text-[#F6F3EC]/85 transition-colors hover:text-[#D8B994]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D8B994]" />
                <span className="font-mono text-[12px]">{CONTACT_INFO.phone}</span>
              </a>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[13px] text-[#F6F3EC]/85 transition-colors hover:text-[#D8B994]"
              >
                <Instagram className="h-4 w-4 shrink-0 text-[#D8B994]" />
                <span className="font-mono text-[12px]">{CONTACT_INFO.instagram}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-7 flex flex-col items-start justify-between gap-3 font-spec text-[10px] text-[#F6F3EC]/45 sm:flex-row sm:items-center">
          <span>© 2026 DREAM DESIGN STUDIO. ALL RIGHTS RESERVED.</span>
          <span>INDIA &amp; GLOBAL MARKETS · SHELF-TO-SCREEN SYSTEMS</span>
        </div>
      </div>
    </footer>
  );
};
