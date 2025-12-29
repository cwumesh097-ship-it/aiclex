import { Briefcase, Handshake, Server, Users } from 'lucide-react';

export function WhoIsThisForSection() {
  const targetAudience = [
    { icon: Briefcase, text: 'Digital marketing agencies' },
    { icon: Users, text: 'Freelancers & consultants' },
    { icon: Handshake, text: 'Sales professionals' },
    { icon: Server, text: 'IT & service providers working with business clients' },
  ];

  return (
    <section className="w-full py-12 md:py-20 lg:py-24 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
              This Partnership Is Designed For
            </h2>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-2 mt-12">
            {targetAudience.slice(0,2).map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                    <item.icon className="h-10 w-10 text-primary mt-1" />
                    <div className="grid gap-1">
                        <h3 className="text-lg font-bold">{item.text}</h3>
                    </div>
                </div>
            ))}
             {targetAudience.slice(2,4).map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                    <item.icon className="h-10 w-10 text-primary mt-1" />
                    <div className="grid gap-1">
                        <h3 className="text-lg font-bold">{item.text}</h3>
                    </div>
                </div>
            ))}
        </div>
        <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">This is a professional B2B partnership program. Not a job or MLM opportunity.</p>
        </div>
      </div>
    </section>
  );
}
