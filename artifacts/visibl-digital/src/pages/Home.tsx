import React from 'react';
import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { OnlinePresenceScan } from '@/components/OnlinePresenceScan';
import { HowItWorks } from '@/components/HowItWorks';
import { About } from '@/components/About';
import { Testimonials } from '@/components/Testimonials';
import { FinalCTA } from '@/components/FinalCTA';
import { Blog } from '@/components/Blog';
import { Pricing } from '@/components/Pricing';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Nav />
      <main className="w-full">
        <Hero />
        <Services />
        <OnlinePresenceScan />
        <HowItWorks />
        <About />
        <Testimonials />
        <FinalCTA />
        <Blog />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
