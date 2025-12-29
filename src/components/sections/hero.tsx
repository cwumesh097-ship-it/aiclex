import { BadgePercent, CircleDollarSign, ShieldCheck, TrendingUp } from 'lucide-react';
import { ApplicationForm } from '../application-form';

type HeroSectionProps = {
  onQualify: (qualified: boolean) => void;
};

export function HeroSection({ onQualify }: HeroSectionProps) {
  const trustHighlights = [
    { icon: BadgePercent, text: 'Earn 20% profit when you refer clients' },
    { icon: TrendingUp, text: 'Earn 30% profit when you close deals' },
    { icon: CircleDollarSign, text: 'Client payments go directly to Aiclex' },
    { icon: ShieldCheck, text: 'No delivery or technical responsibility' },
  ];

  return (
    <section className="w-full py-12 md:py-20 lg:py-24">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary font-headline">
              Become a Channel Partner with Aiclex Technologies
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              Earn 20%–30% profit by referring or closing B2B clients. We handle delivery, billing, and execution.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {trustHighlights.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <item.icon className="h-7 w-7 text-accent" />
                  <span className="font-medium text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full max-w-lg justify-self-center lg:justify-self-end">
            <ApplicationForm onQualify={onQualify} />
          </div>
        </div>
      </div>
    </section>
  );
}
