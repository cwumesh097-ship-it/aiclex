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
    <section className="w-full py-12 md:py-20 lg:py-24 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
              Simple & Transparent Profit Model
            </h2>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-1 md:grid-cols-2 md:gap-12 mt-12">
          {models.map((model, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader className="items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <model.icon className="h-8 w-8" />
                </div>
                <CardTitle>{model.title}</CardTitle>
                <CardDescription className="text-2xl font-bold text-accent">{model.profit}</CardDescription>
              </CardHeader>
              <CardContent className="text-center flex-grow">
                <p className="text-muted-foreground">{model.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Profit is calculated on finalized deal value after client payment confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}
