import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Handshake, Server, Users } from 'lucide-react';

export function WhoIsThisForSection() {
  const targetAudience = [
    { icon: Briefcase, title: 'Digital Agencies', description: 'Expand your service offerings without adding overhead.' },
    { icon: Users, title: 'Freelancers & Consultants', description: 'Offer more value to your clients and create a new revenue stream.' },
    { icon: Handshake, title: 'Sales Professionals', description: 'Leverage your network to earn significant referral commissions.' },
    { icon: Server, title: 'IT & Service Providers', description: 'Partner with a trusted tech team to deliver complex projects.' },
  ];

  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-secondary/60">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
              Who Is This Partnership For?
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              If you work with B2B clients and want to grow your income without taking on more work, this is for you.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-16">
          {targetAudience.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-background shadow-md">
                <item.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground bg-background/60 inline-block px-4 py-2 rounded-full border">
            This is a professional B2B partnership program. Not a job or MLM opportunity.
          </p>
        </div>
      </div>
    </section>
  );
}
