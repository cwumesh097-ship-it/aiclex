import { BadgePercent, CircleDollarSign, ShieldCheck, TrendingUp, Handshake, Zap } from 'lucide-react';
import { ApplicationForm } from '../application-form';

type HeroSectionProps = {
  onQualify: (qualified: boolean) => void;
};

export function HeroSection({ onQualify }: HeroSectionProps) {
  const trustHighlights = [
    { icon: BadgePercent, text: 'Earn 20% profit on referrals' },
    { icon: Handshake, text: 'Earn 30% profit closing deals' },
    { icon: CircleDollarSign, text: 'Aiclex handles all client payments' },
    { icon: Zap, text: 'Zero technical or delivery risk for you' },
  ];

  return (
    <section className="w-full py-16 md:py-24 lg:py-32 relative overflow-hidden">
       <div className="absolute top-1/4 left-10 text-8xl font-bold text-gray-200/20 opacity-50 -z-10 select-none transform -rotate-12 pointer-events-none">
        Profit
      </div>
      <div className="absolute bottom-1/4 right-10 text-8xl font-bold text-gray-200/20 opacity-50 -z-10 select-none transform rotate-12 pointer-events-none">
        Growth
      </div>

      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <div className="space-y-6">
             <div className="bg-accent/10 border-l-4 border-accent text-accent-foreground p-4 rounded-r-lg">
              <p className="font-bold">Limited Opportunity!</p>
              <p className="text-sm">This partnership program is currently free for the first 10-12 companies. After that, it will be a paid program.</p>
            </div>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-primary font-headline">
              Partner with Aiclex. Earn Effortlessly.
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              Earn 20%–30% profit by referring or closing B2B clients for our AI & tech services. We handle all project delivery, billing, and execution. You focus on what you do best.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {trustHighlights.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0 bg-accent/10 text-accent p-2 rounded-full">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <span className="font-medium text-foreground/80">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div id="application-form" className="w-full max-w-lg justify-self-center lg:justify-self-end">
            <ApplicationForm onQualify={onQualify} />
          </div>
        </div>
      </div>
    </section>
  );
}
