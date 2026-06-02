import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-border/30 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center">
                <span className="text-primary font-serif text-lg font-semibold">SM</span>
              </div>
              <div>
                <p className="text-foreground font-serif text-lg tracking-wide">SM Auto Repair</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Where precision engineering meets artisan craftsmanship. Every vehicle deserves excellence.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-primary mb-6">Navigation</h3>
            <nav className="flex flex-col gap-3">
              <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Home
              </Link>
              <Link href="/work" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                The Work
              </Link>
              <Link href="/studio" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                The Studio
              </Link>
              <Link href="/services" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Services
              </Link>
            </nav>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-primary mb-6">Visit Us</h3>
            <address className="not-italic text-sm text-muted-foreground space-y-2">
              <p>42 Advance Rd</p>
              <p>Etobicoke, ON M8Z 2T4</p>
              <p>Canada</p>
              <p className="pt-4 text-foreground">+1 416-233-8620</p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground tracking-wider">
              &copy; {new Date().getFullYear()} SM Auto Repair. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs text-muted-foreground tracking-wider">Open Today</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
