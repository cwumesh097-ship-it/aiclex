"use client";

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { HeroSection } from '@/components/sections/hero';
import { WhoIsThisForSection } from '@/components/sections/who-is-this-for';
import { HowItWorksSection } from '@/components/sections/how-it-works';
import { ProfitModelSection } from '@/components/sections/profit-model';
import { WhyPartnerSection } from '@/components/sections/why-partner';
import { AboutUsSection } from '@/components/sections/about-us';
import { BookingSection } from '@/components/sections/booking';
import { Footer } from '@/components/layout/footer';
import { OurPartnersSection } from './sections/our-partners';
import { ServicesSection } from './sections/services';

export function HomePage() {
  const [isQualified, setIsQualified] = useState(false);

  const handleQualification = (qualified: boolean) => {
    setIsQualified(qualified);
    if (qualified) {
      setTimeout(() => {
        document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection onQualify={handleQualification} />
        <WhoIsThisForSection />
        <HowItWorksSection />
        <ProfitModelSection />
        <WhyPartnerSection />
        <ServicesSection />
        <OurPartnersSection />
        <AboutUsSection />
        <div id="booking-section">
          {isQualified && <BookingSection />}
        </div>
      </main>
      <Footer />
    </div>
  );
}
