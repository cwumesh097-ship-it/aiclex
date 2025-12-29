import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GitMerge, Target } from 'lucide-react';

export function ProfitModelSection() {
  const models = [
    {
      icon: GitMerge,
      title: 'Referral Partner',
      profit: '20% Profit',
      description: 'Earn a 20% profit share when Aiclex closes the deal with your referred client.',
    },
    {
      icon: Target,
      title: 'Sales Partner',
      profit: '30% Profit',
      description: 'Earn a 30% profit share when you close the deal with the client yourself.',
    },
  ];

  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-secondary/60">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
              A Simple & Transparent Profit Model
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              No complex calculations. Just pure profit sharing.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-1 md:grid-cols-2 md:gap-12 mt-16">
          {models.map((model, index) => (
            <Card key={index} className="flex flex-col text-center shadow-lg hover:shadow-2xl transition-shadow duration-300 border-2 border-transparent hover:border-primary/20">
              <CardHeader className="items-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <model.icon className="h-10 w-10" />
                </div>
                <CardTitle className="font-headline text-2xl">{model.title}</CardTitle>
                <CardDescription className="text-4xl font-bold text-accent pt-2">{model.profit}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{model.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Profit is calculated on the finalized deal value after client payment confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}
