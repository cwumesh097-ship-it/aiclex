import { Globe, Mail, Phone, MapPin, Linkedin, Facebook, Instagram, Calendar } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/60 border-t border-border/40">
      <div className="container mx-auto py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Column 1: About */}
          <div className="space-y-4">
            <h3 className="font-bold font-headline text-xl text-primary">Aiclex Technologies</h3>
            <p className="text-sm text-muted-foreground">
              A Digital + AI agency focused on delivering smart marketing, automation, and branding solutions to help businesses grow in the modern digital world.
            </p>
            <div className="flex justify-center md:justify-start gap-4 mt-4">
                <a href="https://www.linkedin.com/company/aiclex-technologies" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Linkedin size={20} /></a>
                <a href="https://www.facebook.com/aiclex" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Facebook size={20} /></a>
                <a href="https://www.instagram.com/aiclex_technologies" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div className="space-y-3">
            <h3 className="font-bold font-headline text-xl text-primary">Contact Us</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Globe size={16} className="text-primary/70" />
                <a href="https://www.aiclex.in" target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">aiclex.in</a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Mail size={16} className="text-primary/70" />
                <a href="mailto:info@aiclex.in" className="hover:text-primary hover:underline">info@aiclex.in</a>
              </li>
               <li className="flex items-center justify-center md:justify-start gap-3">
                <Mail size={16} className="text-primary/70" />
                <a href="mailto:sales@aiclex.in" className="hover:text-primary hover:underline">sales@aiclex.in</a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Phone size={16} className="text-primary/70" />
                <span>+91 84494 88090</span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <MapPin size={16} className="text-primary/70" />
                <span>Gaur City Mall, Greater Noida, India</span>
              </li>
            </ul>
          </div>
          
          {/* Column 3: Quick Links */}
           <div className="space-y-3">
             <h3 className="font-bold font-headline text-xl text-primary">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center justify-center md:justify-start gap-3">
                    <Calendar size={16} className="text-primary/70" />
                    <a href="https://calendly.com/aiclex/15-min-call" target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">Book a discovery call</a>
                </li>
                 <li className="flex items-center justify-center md:justify-start gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary/70"><path d="M12 22a10 10 0 0 0 10-10H2a10 10 0 0 0 10 10z"/><path d="m20.66 16-4.08-4.08a1.53 1.53 0 0 0-2.17 0L12 14.3l-2.41-2.41a1.53 1.53 0 0 0-2.17 0L4 15.34"/><path d="m16 8-4-4-4 4"/><path d="M12 4v8"/></svg>
                    <a href="#application-form" onClick={(e) => { e.preventDefault(); document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-primary hover:underline">Become a Partner</a>
                </li>
            </ul>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-border/40 text-center text-xs text-muted-foreground">
          <p>Partnership approval subject to internal review.</p>
          <p className="mt-1">&copy; {currentYear} Aiclex Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
