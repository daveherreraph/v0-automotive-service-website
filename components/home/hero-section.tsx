'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <Image
          src="/images/hero-car-detail.png"
          alt="Luxury automotive detail"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 pt-20">
        <div className="max-w-4xl mx-auto">
          {/* Overline */}
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-6 animate-fade-in">
            Est. Etobicoke, Ontario
          </p>

          {/* Main Heading */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground leading-tight mb-8">
            <span className="block">The Art of</span>
            <span className="block text-gold-gradient">Automotive</span>
            <span className="block">Excellence</span>
          </h1>

          {/* Subheading */}
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
            Where precision engineering meets artisan craftsmanship. 
            Every vehicle that enters our studio receives the meticulous attention it deserves.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-12 md:gap-20 mt-16">
            <div className="text-center">
              <p className="font-serif text-4xl md:text-5xl text-primary mb-2">4.8</p>
              <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Rating</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-4xl md:text-5xl text-primary mb-2">103+</p>
              <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Reviews</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-4xl md:text-5xl text-primary mb-2">20+</p>
              <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Years</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}
