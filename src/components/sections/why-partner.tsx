import { CheckCircle2 } from 'lucide-react';

export function WhyPartnerSection() {
  const benefits = [
    { title: 'Zero Operational Risk', description: 'We handle project execution, delivery, and client management.' },
    { title: 'No Financial Burden', description: 'You don\'t manage payments or invoicing. We take care of it all.' },
    { title: 'Proven Delivery Systems', description: 'Leverage our experienced execution team and established workflows.' },
    { title: 'Expand Your Offerings', description: 'Provide cutting-edge AI and tech solutions to your clients without any expertise.' },
    { title: 'Long-Term Scalable Partnership', description: 'Grow with us as we continuously expand our services and capabilities.' },
  ];

  return (
    <section className="w-full py-16 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
              Why Partner with Aiclex?
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Focus on your clients. We'll handle the rest.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-4xl mt-16">
          <ul className="grid gap-8">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-accent text-accent-foreground rounded-full p-1">
                   <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
