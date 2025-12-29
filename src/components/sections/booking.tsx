"use client";

import React, { useEffect } from 'react';

export function BookingSection() {

  useEffect(() => {
    // This is a workaround to force Calendly to re-initialize its widget
    // when the component mounts. This is sometimes necessary in SPAs.
    if (window.Calendly) {
      window.Calendly.initInlineWidgets();
    }
  }, []);

  return (
    <section className="w-full py-12 md:py-20 lg:py-24 bg-secondary/50 animate-in fade-in-50 duration-1000">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Schedule a Partnership Discussion</h2>
          <p className="text-lg text-muted-foreground">
            You're qualified! Book a 15-minute call below to understand the partnership model, profit structure, and next steps.
          </p>
        </div>
        <div className="mt-8">
            {/* 
              IMPORTANT: Replace the URL below with your actual Calendly link.
            */}
          <div 
            className="calendly-inline-widget min-h-[700px] w-full" 
            data-url="https://calendly.com/YOUR_CALENDLY_URL"
          >
          </div>
        </div>
      </div>
    </section>
  );
}

// Add this to your global types or a relevant types file
declare global {
  interface Window {
    Calendly?: {
      initInlineWidgets: () => void;
    };
  }
}
