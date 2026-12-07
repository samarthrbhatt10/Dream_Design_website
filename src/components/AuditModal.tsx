import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/studioData';
import { BrandMark } from './BrandMark';

interface AuditModalProps {
  open: boolean;
  presetProject?: string;
  onClose: () => void;
}

const SCOPE_OPTIONS = [
  'Brand Identity & Packaging',
  'Launch Content & Campaigns',
  'Digital & Web Experience',
  'Brand & Packaging Starter',
  'Full Brand-to-Web Launch',
];

export const AuditModal: React.FC<AuditModalProps> = ({
  open,
  presetProject,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brandUrl, setBrandUrl] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'Brand Identity & Packaging',
  ]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    setError('');
    if (presetProject) {
      setNotes(`Interested in exploring: ${presetProject}.`);
    } else {
      setNotes('');
    }
  }, [open, presetProject]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((item) => item !== scope)
          : prev
        : [...prev, scope]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError('Please enter your name so Samarth knows who to address the audit to.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please provide a valid work email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="audit-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#120907]/82 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-[640px] overflow-y-auto border border-[#D8B994]/30 bg-[#1B0E0C] text-[#F6F3EC] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#D8B994]/18 bg-[#120907] px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <BrandMark className="h-7 w-7 text-[#D8B994]" />
                <div>
                  <p className="font-spec text-[10px] text-[#D8B994]">
                    FREE 15-MINUTE PACKAGING &amp; BRAND AUDIT
                  </p>
                  <h2
                    id="audit-modal-title"
                    className="font-serif text-2xl font-normal text-[#F6F3EC]"
                  >
                    Start a Project With Dream Design
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inquiry modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#D8B994]/25 text-[#F6F3EC] transition-colors hover:border-[#D8B994] hover:text-[#D8B994]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="px-6 py-12 text-center sm:px-10">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D8B994] bg-[#D8B994]/15 text-[#D8B994]">
                  <Check className="h-5 w-5" />
                </div>
                <p className="font-spec mt-6 text-[11px] text-[#D8B994]">
                  AUDIT REQUEST RECEIVED
                </p>
                <h3 className="mt-2 font-serif text-3xl font-normal text-[#F6F3EC]">
                  Thank you, {name.trim().split(' ')[0]}.
                </h3>
                <p className="mx-auto mt-4 max-w-[48ch] text-[15px] leading-relaxed text-[#F6F3EC]/75">
                  Samarth personally reviews every inquiry and will reply to{' '}
                  <span className="text-[#D8B994]">{email}</span> within 24 hours to
                  schedule your Free 15-Minute Packaging &amp; Brand Audit (with{' '}
                  {CONTACT_INFO.overlapHours} global overlap).
                </p>
                <p className="mt-4 text-[13px] text-[#F6F3EC]/65">
                  Direct desk:{' '}
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="text-[#D8B994] underline underline-offset-4 hover:text-[#F6F3EC]"
                  >
                    {CONTACT_INFO.email}
                  </a>{' '}
                  ·{' '}
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="text-[#D8B994] underline underline-offset-4 hover:text-[#F6F3EC]"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </p>
                <div className="mt-7 border-t border-[#D8B994]/18 pt-6 font-spec text-[10px] text-[#F6F3EC]/55">
                  SELECTED FOCUS: {selectedScopes.join(' · ')}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-8 bg-[#D8B994] px-7 py-3.5 text-[12px] font-semibold tracking-[0.1em] text-[#120907] uppercase transition-colors hover:bg-[#F6F3EC]"
                >
                  Return to Studio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 px-6 py-7 sm:px-8 sm:py-8">
                <p className="text-[14px] leading-relaxed text-[#F6F3EC]/74">
                  Share your product link or upcoming launch context—or reach us directly
                  at{' '}
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="text-[#D8B994] underline underline-offset-4 hover:text-[#F6F3EC]"
                  >
                    {CONTACT_INFO.email}
                  </a>{' '}
                  or{' '}
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="text-[#D8B994] underline underline-offset-4 hover:text-[#F6F3EC]"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                  .
                </p>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="audit-name"
                      className="font-spec block text-[10px] text-[#D8B994]"
                    >
                      YOUR NAME *
                    </label>
                    <input
                      id="audit-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="mt-2 w-full border border-[#D8B994]/25 bg-[#120907] px-4 py-3 text-[14px] text-[#F6F3EC] placeholder:text-[#F6F3EC]/30 focus:border-[#D8B994] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="audit-email"
                      className="font-spec block text-[10px] text-[#D8B994]"
                    >
                      WORK EMAIL *
                    </label>
                    <input
                      id="audit-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="founder@yourbrand.com"
                      className="mt-2 w-full border border-[#D8B994]/25 bg-[#120907] px-4 py-3 text-[14px] text-[#F6F3EC] placeholder:text-[#F6F3EC]/30 focus:border-[#D8B994] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="audit-url"
                    className="font-spec block text-[10px] text-[#D8B994]"
                  >
                    WEBSITE OR INSTAGRAM HANDLE
                  </label>
                  <input
                    id="audit-url"
                    type="text"
                    value={brandUrl}
                    onChange={(e) => setBrandUrl(e.target.value)}
                    placeholder="https://yourbrand.com or @yourbrand"
                    className="mt-2 w-full border border-[#D8B994]/25 bg-[#120907] px-4 py-3 text-[14px] text-[#F6F3EC] placeholder:text-[#F6F3EC]/30 focus:border-[#D8B994] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="font-spec block text-[10px] text-[#D8B994]">
                    WHAT ARE WE CRAFTING?
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SCOPE_OPTIONS.map((scope) => {
                      const active = selectedScopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => toggleScope(scope)}
                          className={`border px-3.5 py-2 text-[12px] transition-colors ${
                            active
                              ? 'border-[#D8B994] bg-[#D8B994] font-medium text-[#120907]'
                              : 'border-[#D8B994]/25 bg-[#120907] text-[#F6F3EC]/75 hover:border-[#D8B994]/60'
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="audit-notes"
                    className="font-spec block text-[10px] text-[#D8B994]"
                  >
                    LAUNCH TIMELINE OR CONTEXT
                  </label>
                  <textarea
                    id="audit-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about your product, market (India / US / UK / UAE / EU), and target launch window..."
                    className="mt-2 w-full resize-none border border-[#D8B994]/25 bg-[#120907] px-4 py-3 text-[14px] text-[#F6F3EC] placeholder:text-[#F6F3EC]/30 focus:border-[#D8B994] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-[13px] text-[#F2B8A2]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col items-start justify-between gap-4 border-t border-[#D8B994]/18 pt-5 sm:flex-row sm:items-center">
                  <span className="font-spec text-[10px] text-[#F6F3EC]/55">
                    6 PM–10 PM IST OVERLAP · RESPONSE IN &lt; 24H
                  </span>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#D8B994] px-7 py-3.5 text-[12px] font-semibold tracking-[0.1em] text-[#120907] uppercase transition-colors hover:bg-[#F6F3EC] sm:w-auto"
                  >
                    <span>Book 15-Min Audit</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
