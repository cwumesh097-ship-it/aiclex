"use client";

import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";

export function BookingSection() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);

  const timeSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "02:00 PM", "02:30 PM", "03:00 PM"];

  return (
    <section className="w-full py-12 md:py-20 lg:py-24 bg-secondary/50 animate-in fade-in-50 duration-1000">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Schedule a Partnership Discussion</h2>
          <p className="text-lg text-muted-foreground">
            Book a 15-minute call to understand the partnership model, profit structure, and next steps.
          </p>
        </div>
        <Card className="max-w-2xl mx-auto mt-8 shadow-lg">
          <CardContent className="p-0 md:p-6 md:grid md:grid-cols-2 gap-6 items-start">
            <div className="flex justify-center p-4 md:p-0 border-b md:border-b-0 md:border-r border-border">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
                disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
              />
            </div>
            <div className="p-4 md:p-0 space-y-4">
              <h3 className="font-semibold text-center md:text-left">Select a time</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-2">
                {timeSlots.map(time => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    onClick={() => setSelectedTime(time)}
                    className="w-full"
                  >
                    <Clock className="mr-2 h-4 w-4" />
                    {time}
                  </Button>
                ))}
              </div>
              <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold" disabled={!selectedTime || !date}>
                Confirm 15-Min Meeting
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
