import React, { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { VideoShowroomSection } from './components/VideoShowroomSection';
import { TotemSimulatorSection } from './components/TotemSimulatorSection';
import { WorkflowSection } from './components/WorkflowSection';
import { PersonalizationSection } from './components/PersonalizationSection';
import { PrintFormatsSection } from './components/PrintFormatsSection';
import { EventSegmentsSection } from './components/EventSegmentsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BackgroundAudio } from './components/BackgroundAudio';
import { ShutterDivider } from './components/BrandLogo';

const RevealBlock: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [selectedEventType, setSelectedEventType] = useState<string>('Casamento');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0F0F0F]">
        <Navbar />

        <main>
          <HeroSection />

          <RevealBlock>
            <DifferentialsSection />
          </RevealBlock>

          <RevealBlock>
            <ExperienceSection />
          </RevealBlock>

          <RevealBlock>
            <VideoShowroomSection />
          </RevealBlock>

          <RevealBlock>
            <TotemSimulatorSection />
          </RevealBlock>

          <RevealBlock>
            <WorkflowSection />
          </RevealBlock>

          <RevealBlock>
            <PersonalizationSection />
          </RevealBlock>

          <div className="bg-white py-2">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <ShutterDivider />
            </div>
          </div>

          <RevealBlock>
            <PrintFormatsSection />
          </RevealBlock>

          <RevealBlock>
            <EventSegmentsSection onSelectEventType={setSelectedEventType} />
          </RevealBlock>

          <RevealBlock>
            <TestimonialsSection />
          </RevealBlock>

          <RevealBlock>
            <FaqSection />
          </RevealBlock>

          <RevealBlock>
            <QuoteSection preselectedEventType={selectedEventType} />
          </RevealBlock>
        </main>

        <Footer />
        <BackgroundAudio />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
