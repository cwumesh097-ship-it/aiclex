import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, FileText, Wallet } from 'lucide-react';

export function HowItWorksSection() {
  const steps = [
    {
      icon: ArrowRight,
      title: 'Step 1: Refer or Close',
      description: 'You refer a potential client to us or close the deal yourself.',
    },
    {
      icon: FileText,
      title: 'Step 2: Aiclex Manages',
      description: 'Aiclex handles sales support, project delivery, and all client invoicing.',
    },
    {
      icon: Wallet,
      title: 'Step 3: Earn Your Profit',
      description: 'You earn a 20%–30% profit share on all successful client payments.',
    },
  ];

  return (
    <section className="w-full py-12 md:py-20 lg:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
              How the Aiclex Channel Partner Model Works
            </h2>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-3 md:gap-12 mt-12">
          {steps.map((step, index) => (
            <Card key={index} className="text-center">
              <CardHeader className="items-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <step.icon className="h-8 w-8" />
                </div>
                <CardTitle>{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-base font-semibold text-primary">
            All client payments are processed by Aiclex Technologies.
          </p>
        </div>
      </div>
    </section>
  );
}
