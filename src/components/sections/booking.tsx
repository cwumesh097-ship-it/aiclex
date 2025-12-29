"use client";

import React, { useEffect } from 'react';

export function BookingSection() {
  useEffect(() => {
    if (window.Calendly && typeof window.Calendly.initInlineWidgets === 'function') {
      window.Calendly.initInlineWidgets();
    }
  }, []);

  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-secondary/60 animate-in fade-in-50 duration-1000">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Schedule a Partnership Discussion</h2>
          <p className="text-lg text-muted-foreground">
            You're qualified! Book a 15-minute call below to understand the partnership model, profit structure, and next steps.
          </p>
        </div>
        <div className="mt-10 rounded-lg shadow-2xl overflow-hidden bg-white">
            <div 
            className="calendly-inline-widget min-h-[700px] w-full" 
            data-url="https://calendly.com/aiclex/15-min-call"
          >
          </div>
        </div>
      </div>
    </section>
  );
}

    