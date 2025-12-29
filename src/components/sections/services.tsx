import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: 'Zoom & Meeting Software',
    items: [
      'Authorized Zoom Reseller (save up to 70%)',
      'Google Meet & MS Teams integration',
      'Webinar & virtual event setup',
      'Annual & monthly packages',
    ],
  },
  {
    title: 'Web Development',
    items: [
      'Corporate/business websites',
      'E-commerce platforms',
      'Funnel landing pages',
      'SEO & performance optimized',
    ],
  },
  {
    title: 'App Development',
    items: [
      'Android & iOS apps',
      'React Native / Flutter',
      'Custom business apps',
      'Maintenance & support',
    ],
  },
  {
    title: 'AI Agents',
    items: [
      'AI sales calling agents',
      'Custom chatbots',
      'Workflow automation',
      'Data dashboards',
    ],
  },
  {
    title: 'AI Tools Development',
    items: [
      'Sales: Leads → CRM → Auto follow-ups',
      'Marketing: Email, WhatsApp, Ads workflows',
      'Operations: Invoicing, HR, Reporting',
      'Integrations: Zoom, CRMs, Payments',
    ],
  },
  {
    title: 'Social Media Management',
    items: [
      'Content & posting calendar',
      'Creative posts & reels',
      'Page handling & engagement',
      'Monthly growth reports',
    ],
  },
  {
    title: 'Performance Marketing',
    items: [
      'Meta & Google Ads setup',
      'High-converting creatives',
      'A/B testing & optimization',
      'Weekly ROI reporting',
    ],
  },
];

export function ServicesSection() {
  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
            Services Overview
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We offer a wide range of AI and digital solutions that you can offer to your clients.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 bg-card">
              <CardHeader>
                <CardTitle className="font-headline text-xl text-primary">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
