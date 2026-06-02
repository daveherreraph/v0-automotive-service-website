'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'The Work', href: '/work' },
  { name: 'The Studio', href: '/studio' },
  { name: 'Services', href: '/services' },
]

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center">
            <span className="text-primary font-serif text-lg font-semibold">SM</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-foreground font-serif text-lg tracking-wide">SM Auto Repair</p>
            <p className="text-muted-foreground text-xs tracking-[0.2em] uppercase">Excellence in Motion</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:gap-x-10">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'text-sm tracking-wide transition-colors duration-300 hover:text-primary',
                pathname === item.href 
                  ? 'text-primary' 
                  : 'text-muted-foreground'
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Location Badge */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground">
          <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span className="tracking-wider">Etobicoke, ON</span>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="sr-only">Open menu</span>
          <div className="w-6 h-5 flex flex-col justify-between">
            <span className={cn(
              "block h-0.5 w-6 bg-foreground transition-all duration-300",
              mobileMenuOpen && "rotate-45 translate-y-2"
            )} />
            <span className={cn(
              "block h-0.5 w-6 bg-foreground transition-all duration-300",
              mobileMenuOpen && "opacity-0"
            )} />
            <span className={cn(
              "block h-0.5 w-6 bg-foreground transition-all duration-300",
              mobileMenuOpen && "-rotate-45 -translate-y-2"
            )} />
          </div>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div className={cn(
        "lg:hidden overflow-hidden transition-all duration-500",
        mobileMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="px-6 pb-6 space-y-4">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'block text-lg tracking-wide transition-colors duration-300',
                pathname === item.href 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-primary'
              )}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4 flex items-center gap-2 text-xs text-muted-foreground border-t border-border/50">
            <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span className="tracking-wider">Etobicoke, Ontario</span>
          </div>
        </div>
      </div>
    </header>
  )
}
