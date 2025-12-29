
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function AboutUsSection() {
    const umeshImage = PlaceHolderImages.find(p => p.id === 'umesh-kumar');
    const krishikaImage = PlaceHolderImages.find(p => p.id === 'krishika-gupta');

  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
              About Aiclex Technologies
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Founded in 2023, Aiclex Technologies is a Digital + AI agency focused on delivering smart marketing, automation, and branding solutions to help businesses grow in the modern digital world.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-2 md:gap-12 mt-16">
          
          <Card className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
            <CardHeader className="items-center">
              {umeshImage && (
                <div className="relative h-40 w-40 rounded-full overflow-hidden border-4 border-background shadow-lg">
                    <Image src={umeshImage.imageUrl} alt={umeshImage.description} data-ai-hint={umeshImage.imageHint} fill style={{objectFit: 'cover'}} />
                </div>
              )}
              <CardTitle className="font-headline text-2xl pt-4">Mr. Umesh Kumar</CardTitle>
              <CardDescription className="text-primary font-semibold">Founder & CEO</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                With over 8 years of experience in Digital Marketing, Umesh Kumar leads Aiclex Technologies with a strong vision of innovation, performance, and scalable digital solutions. His expertise in strategy, automation, and marketing has been the foundation of the company's growth.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
            <CardHeader className="items-center">
              {krishikaImage && (
                <div className="relative h-40 w-40 rounded-full overflow-hidden border-4 border-background shadow-lg">
                    <Image src={krishikaImage.imageUrl} alt={krishikaImage.description} data-ai-hint={krishikaImage.imageHint} fill style={{objectFit: 'cover'}} />
                </div>
              )}
              <CardTitle className="font-headline text-2xl pt-4">Ms. Krishika Gupta</CardTitle>
              <CardDescription className="text-primary font-semibold">Co-Founder & Social Media Head</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Bringing 2 years of industry experience, Krishika Gupta drives the company's creative direction and social media strategies. Her expertise in content development, brand communication, and client handling has played a key role in shaping Aiclex's digital presence.
              </p>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
}
