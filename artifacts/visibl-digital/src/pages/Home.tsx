import React from 'react';
import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { HowItWorks } from '@/components/HowItWorks';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { ProblemSection } from '@/components/ProblemSection';
import { AuditPreview } from '@/components/AuditPreview';
import { FAQ } from '@/components/FAQ';
import { SEO } from '@/components/SEO';

export default function Home() {
  return (
    <>
      <SEO
        title="Small Business SEO & Social Media | Visibl Digital"
        description="I help SMEs get found, trusted and chosen online with local SEO, reviews and social media across Texas and the US."
        path="/"
      />
      <CustomCursor />
      <Nav />
      <main className="w-full">
        <Hero />
        <ProblemSection />
        <Services />
        <HowItWorks />
        <AuditPreview />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
