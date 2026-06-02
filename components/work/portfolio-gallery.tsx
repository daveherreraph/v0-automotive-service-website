'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const portfolioItems = [
  {
    id: 1,
    image: '/images/portfolio/bmw-engine.png',
    title: 'BMW M5',
    service: 'Complete Engine Overhaul',
    category: 'Engine',
    size: 'large',
  },
  {
    id: 2,
    image: '/images/portfolio/mercedes-brake.png',
    title: 'Mercedes-AMG GT',
    service: 'Performance Brake System',
    category: 'Brakes',
    size: 'medium',
  },
  {
    id: 3,
    image: '/images/portfolio/audi-suspension.png',
    title: 'Audi RS7',
    service: 'Suspension Tuning',
    category: 'Suspension',
    size: 'medium',
  },
  {
    id: 4,
    image: '/images/portfolio/porsche-detail.png',
    title: 'Porsche 911 Turbo',
    service: 'Full Detailing & Inspection',
    category: 'Maintenance',
    size: 'large',
  },
  {
    id: 5,
    image: '/images/portfolio/lexus-interior.png',
    title: 'Lexus LS',
    service: 'Interior Restoration',
    category: 'Interior',
    size: 'medium',
  },
  {
    id: 6,
    image: '/images/portfolio/tesla-service.png',
    title: 'Tesla Model S',
    service: 'Electric Vehicle Service',
    category: 'Electrical',
    size: 'medium',
  },
  {
    id: 7,
    image: '/images/hero-car-detail.png',
    title: 'Range Rover',
    service: 'Wheel & Brake Package',
    category: 'Brakes',
    size: 'large',
  },
  {
    id: 8,
    image: '/images/workshop.png',
    title: 'Classic Restoration',
    service: 'Full Vehicle Restoration',
    category: 'Engine',
    size: 'medium',
  },
]

const categories = ['All', 'Engine', 'Brakes', 'Suspension', 'Maintenance', 'Interior', 'Electrical']

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory)

  return (
    <section className="pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'text-sm tracking-wide px-4 py-2 rounded-sm transition-all duration-300',
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground border border-border/30 hover:border-primary/30'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Asymmetrical Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={cn(
                'relative overflow-hidden rounded-sm cursor-pointer group',
                item.size === 'large' && 'md:col-span-2 lg:col-span-2',
                item.size === 'large' ? 'aspect-[16/9]' : 'aspect-square'
              )}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <Image
                src={item.image}
                alt={`${item.title} - ${item.service}`}
                fill
                className={cn(
                  'object-cover transition-all duration-700',
                  hoveredItem === item.id ? 'scale-105' : 'scale-100'
                )}
              />
              
              {/* Gradient Overlay */}
              <div className={cn(
                'absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent transition-opacity duration-500',
                hoveredItem === item.id ? 'opacity-90' : 'opacity-0'
              )} />

              {/* Content Overlay */}
              <div className={cn(
                'absolute inset-0 p-6 flex flex-col justify-end transition-all duration-500',
                hoveredItem === item.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              )}>
                <p className="text-xs text-primary tracking-[0.2em] uppercase mb-2">
                  {item.category}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.service}
                </p>
              </div>

              {/* Index Number */}
              <div className={cn(
                'absolute top-4 right-4 transition-opacity duration-500',
                hoveredItem === item.id ? 'opacity-100' : 'opacity-0'
              )}>
                <span className="text-xs text-primary/50 tracking-wider">
                  0{index + 1}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="mt-20 text-center">
          <p className="text-muted-foreground text-sm max-w-lg mx-auto leading-relaxed">
            Every project showcased represents our dedication to precision and craftsmanship. 
            We treat each vehicle as a unique work of art.
          </p>
        </div>
      </div>
    </section>
  )
}
