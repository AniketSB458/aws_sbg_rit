/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Analytics } from '@vercel/analytics/react';
import { AboutSection } from './components/AboutSection';
import { DemoSection } from './components/DemoSection';
import { DomainsSection } from './components/DomainsSection';
import { EventsSection } from './components/EventsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { JoinCommunity } from './components/JoinCommunity';
import { StatsSection } from './components/StatsSection';
import { TeamSection } from './components/TeamSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050914] text-[#F8FAFC]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <DomainsSection />
        <EventsSection />
        <TeamSection />
        <StatsSection />
        <GallerySection />
        <DemoSection />
        <JoinCommunity />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
