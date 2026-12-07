/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CASE_STUDIES, CaseStudy } from './data/studioData';
import { PaperGrain } from './components/PaperGrain';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { OpeningRitual } from './components/OpeningRitual';
import { Hero } from './components/Hero';
import { CredibilityBar } from './components/CredibilityBar';
import { FannedShowcase } from './components/FannedShowcase';
import { Marquee } from './components/Marquee';
import { WorkSection } from './components/WorkSection';
import { MotionArchive } from './components/MotionArchive';
import { Capabilities } from './components/Capabilities';
import { ProcessSection } from './components/ProcessSection';
import { FounderSection } from './components/FounderSection';
import { Footer } from './components/Footer';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { AuditModal } from './components/AuditModal';

export default function App() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [auditOpen, setAuditOpen] = useState(false);
  const [auditPreset, setAuditPreset] = useState<string | undefined>(undefined);

  const handleOpenAudit = useCallback((presetProject?: string) => {
    setAuditPreset(presetProject);
    setAuditOpen(true);
  }, []);

  const handleSelectCaseStudyById = useCallback((id: string) => {
    const found = CASE_STUDIES.find((item) => item.id === id);
    if (found) setSelectedStudy(found);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen bg-[#23120F] text-[#F6F3EC]">
        <Preloader />
        <PaperGrain />
        <CustomCursor />

        {/* 1. Floating Frosted-Glass Pill Navbar */}
        <Header onOpenAudit={handleOpenAudit} />

        <main>
          {/* 0. Opening Ritual (Pinned 180vh Scroll-Connected Intro) */}
          <OpeningRitual />

          {/* 2. Agency Reference Hero with Floating Founder Widget & Live IST Status Bar */}
          <Hero
            onOpenAudit={handleOpenAudit}
            onSelectCaseStudy={handleSelectCaseStudyById}
          />

          {/* 3. Instant Credibility Bar + Interactive 3D Fanned Showcase */}
          <CredibilityBar />
          <FannedShowcase onSelectCaseStudy={setSelectedStudy} />
          <Marquee />

          {/* 4. Selected Work Grid + Studio Reels */}
          <WorkSection onSelectCaseStudy={setSelectedStudy} />
          <MotionArchive />

          {/* 5 & 6. Warm Alabaster Editorial Numbered Capabilities + 4-Step Process */}
          <Capabilities onOpenAudit={handleOpenAudit} />
          <ProcessSection />

          {/* 7. Founder Proof, FAQ Accordion & Closing Conversion Block */}
          <FounderSection onOpenAudit={handleOpenAudit} />
        </main>

        <Footer onOpenAudit={handleOpenAudit} />

        <CaseStudyDrawer
          study={selectedStudy}
          onClose={() => setSelectedStudy(null)}
          onBuildSimilar={(projectTitle) => handleOpenAudit(projectTitle)}
        />

        <AuditModal
          open={auditOpen}
          presetProject={auditPreset}
          onClose={() => setAuditOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
