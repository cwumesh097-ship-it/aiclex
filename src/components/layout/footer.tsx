export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/50">
      <div className="container mx-auto py-8 px-4 md:px-6 text-center text-muted-foreground">
        <p className="font-bold font-headline text-foreground">Aiclex Technologies</p>
        <div className="flex justify-center gap-4 my-2">
          <a
            href="https://www.aiclex.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm hover:text-primary hover:underline"
          >
            www.aiclex.in
          </a>
          <span className="text-sm">|</span>
          <a href="mailto:info@aiclex.in" className="text-sm hover:text-primary hover:underline">
            info@aiclex.in
          </a>
        </div>
        <p className="text-xs mt-4">Partnership approval subject to internal review.</p>
        <p className="text-xs mt-2">&copy; {currentYear} Aiclex Technologies. All rights reserved.</p>
      </div>
    </footer>
  );
}
