import { CheckCircle2 } from 'lucide-react';

export function WhyPartnerSection() {
  const benefits = [
    'Proven delivery systems',
    'Experienced execution team',
    'No operational risk',
    'No payment handling',
    'Long-term scalable partnership',
  ];

  return (
    <section className="w-full py-12 md:py-20 lg:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
              Why Partner with Aiclex Technologies?
            </h2>
          </div>
        </div>
        <div className="mx-auto max-w-3xl mt-12">
          <ul className="grid gap-6">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-center gap-4">
                <CheckCircle2 className="h-6 w-6 text-accent" />
                <span className="text-lg font-medium">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
