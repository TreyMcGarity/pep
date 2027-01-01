'use client';

import { useCallback, useEffect, useState } from 'react';
import Backdrop from './components/Backdrop';
import CubeIntro from './components/CubeIntro';
import Header from './components/Header';
import ProjectsSection from './components/ProjectsSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { focusItems } from './data/content';

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [headerOpen, setHeaderOpen] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % focusItems.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [activeIndex]);

  const handleHeaderChange = useCallback((open: boolean) => setHeaderOpen(open), []);

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-(--ink) font-sans text-(--text-primary)">
      <Backdrop />
      <Header open={headerOpen} activeIndex={activeIndex} />

      <div className="relative z-10">
        <CubeIntro activeIndex={activeIndex} onSelectFocus={setActiveIndex} onHeaderChange={handleHeaderChange} />

        {/* Continuation of the cube's bottom face: same surface, so the hand-off is seamless. */}
        <div className="bg-(--face)">
          <main className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pt-12 pb-28 sm:px-6 lg:px-8">
            <ProjectsSection />
            <ResumeSection />
            <ContactSection />
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
}
