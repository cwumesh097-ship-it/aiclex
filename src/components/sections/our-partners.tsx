import React from 'react';

const PartnerLogo = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center justify-center h-24 p-4 bg-white rounded-lg shadow-md transition-shadow duration-300 hover:shadow-lg">
    <div className="w-full h-full flex items-center justify-center">{children}</div>
  </div>
);

const MetaLogo = () => (
  <svg width="100" height="20" viewBox="0 0 100 20" className="max-w-full max-h-full">
    <text x="0" y="15" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold" fill="#000">META</text>
    <text x="45" y="15" fontFamily="Arial, sans-serif" fontSize="10" fill="#666">Tech Provider</text>
  </svg>
);

const GoogleAdsLogo = () => (
  <svg width="100" height="40" viewBox="0 0 100 40" className="max-w-full max-h-full">
    <text x="15" y="15" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#4285F4">Google</text>
    <text x="60" y="15" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#34A853">A</text>
    <text x="70" y="15" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#FBBC05">d</text>
    <text x="78" y="15" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#EA4335">s</text>
    <text x="25" y="30" fontFamily="Arial, sans-serif" fontSize="8" fill="#666">CERTIFIED</text>
  </svg>
);

const LinkedInLogo = () => (
  <svg width="120" height="30" viewBox="0 0 120 30" className="max-w-full max-h-full">
    <text x="0" y="20" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="#0A66C2">Linked</text>
    <rect x="58" y="5" width="20" height="20" fill="#0A66C2" rx="2" />
    <text x="61" y="20" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold" fill="#FFF">in</text>
    <text x="85" y="20" fontFamily="Arial, sans-serif" fontSize="12" fill="#333">Advertising</text>
  </svg>
);

const AmazonAdsLogo = () => (
  <svg width="120" height="40" viewBox="0 0 120 40" className="max-w-full max-h-full">
    <text x="0" y="20" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold">amazon ads</text>
    <text x="0" y="35" fontFamily="Arial, sans-serif" fontSize="10" fill="#2E7D32">Verified partner</text>
  </svg>
);

const TikTokAdsLogo = () => (
  <svg width="100" height="30" viewBox="0 0 100 30" className="max-w-full max-h-full">
    <text x="0" y="20" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="#000">TikTok Ads</text>
  </svg>
);

const AdobeLogo = () => (
    <svg width="120" height="40" viewBox="0 0 120 40" className="max-w-full max-h-full">
        <rect x="0" y="5" width="30" height="30" fill="#FF0000"/>
        <text x="8" y="27" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="bold" fill="white">A</text>
        <text x="40" y="18" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#333">CERTIFIED</text>
        <text x="40" y="32" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="bold" fill="#333">RESELLER</text>
    </svg>
);

const TwitterLogo = () => (
    <svg width="120" height="30" viewBox="0 0 120 30" className="max-w-full max-h-full">
        <text x="0" y="20" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold" fill="#1DA1F2">twitter</text>
        <text x="60" y="20" fontFamily="Arial, sans-serif" fontSize="10" fill="#333">Advertising</text>
    </svg>
);

const ZoomLogo = () => (
  <div className="p-2 border-2 border-slate-800 rounded-md bg-slate-800 text-white text-center">
    <p className="text-xs font-bold">Authorized Reseller</p>
    <p className="text-2xl font-bold">zoom</p>
  </div>
);


const GoogleCloudLogo = () => (
    <svg width="120" height="30" viewBox="0 0 120 30" className="max-w-full max-h-full">
        <text x="0" y="20" fontFamily="Arial, sans-serif" fontSize="14" fill="#4285F4">Google</text>
        <text x="50" y="20" fontFamily="Arial, sans-serif" fontSize="14" fill="#333">Cloud</text>
    </svg>
);

const MicrosoftLogo = () => (
    <svg width="100" height="25" viewBox="0 0 100 25" className="max-w-full max-h-full">
        <text x="28" y="18" fontFamily="Arial, sans-serif" fontSize="16" fill="#5E5E5E">Microsoft</text>
        <rect x="0" y="0" width="10" height="10" fill="#F25022"/>
        <rect x="12" y="0" width="10" height="10" fill="#7FBA00"/>
        <rect x="0" y="12" width="10" height="10" fill="#00A4EF"/>
        <rect x="12" y="12" width="10" height="10" fill="#FFB900"/>
    </svg>
);

const AWSLogo = () => (
    <svg width="80" height="50" viewBox="0 0 80 50" className="max-w-full max-h-full">
        <text x="0" y="30" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="bold" fill="#232F3E">aws</text>
        <path d="M60 35 C 65 45, 75 45, 80 35" stroke="#FF9900" fill="transparent" strokeWidth="3"/>
    </svg>
);

export function OurPartnersSection() {
  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
            Our Partners
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are proud to partner with industry-leading technology companies to deliver the best solutions.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          <PartnerLogo><MetaLogo /></PartnerLogo>
          <PartnerLogo><GoogleAdsLogo /></PartnerLogo>
          <PartnerLogo><LinkedInLogo /></PartnerLogo>
          <PartnerLogo><AmazonAdsLogo /></PartnerLogo>
          <PartnerLogo><TikTokAdsLogo /></PartnerLogo>
          <PartnerLogo><AdobeLogo /></PartnerLogo>
          <PartnerLogo><TwitterLogo /></PartnerLogo>
          <PartnerLogo><ZoomLogo /></PartnerLogo>
          <PartnerLogo><GoogleCloudLogo /></PartnerLogo>
          <PartnerLogo><MicrosoftLogo /></PartnerLogo>
          <div className="sm:col-start-2 md:col-start-auto">
            <PartnerLogo><AWSLogo /></PartnerLogo>
          </div>
        </div>
      </div>
    </section>
  );
}
