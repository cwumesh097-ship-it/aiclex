import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseProvider } from '@/firebase/provider';
import Script from 'next/script';
import { getTrackingScripts } from '@/app/actions';
import { TrackingScripts } from '@/components/tracking-scripts';

export const metadata: Metadata = {
  title: 'Aiclex Partner Program | Earn 20-30% Profit Share',
  description:
    'Join the Aiclex Technologies Partner Program. Refer or sell B2B AI & tech services and earn a 20-30% profit share. We handle all project delivery and billing. Apply now!',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const scripts = await getTrackingScripts();

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://assets.calendly.com/assets/external/widget.css"
          rel="stylesheet"
        />
        {scripts?.headScript && <TrackingScripts script={scripts.headScript} />}
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body text-foreground antialiased'
        )}
      >
        {scripts?.bodyScript && <TrackingScripts script={scripts.bodyScript} />}
        <FirebaseProvider>{children}</FirebaseProvider>
        <Toaster />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

    