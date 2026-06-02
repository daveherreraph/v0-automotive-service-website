import Image from 'next/image'
import Link from 'next/link'

const featuredWorks = [
  {
    image: '/images/workshop.png',
    title: 'Engine Restoration',
    description: 'Complete diagnostics and repair',
  },
  {
    image: '/images/hero-car-detail.png',
    title: 'Brake Systems',
    description: 'Precision safety components',
  },
  {
    image: '/images/craftsman.png',
    title: 'Maintenance',
    description: 'Comprehensive vehicle care',
  },
]

export function FeaturedWorkSection() {
  return (
    <section className="py-32 px-6 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Featured Work</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              Recent Projects
            </h2>
          </div>
          <Link 
            href="/work"
            className="text-sm text-muted-foreground hover:text-primary transition-colors tracking-wide flex items-center gap-2 group"
          >
            View All Work
            <svg 
              className="w-4 h-4 transition-transform group-hover:translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Featured Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {featuredWorks.map((work, index) => (
            <Link 
              key={work.title}
              href="/work"
              className="group relative aspect-[3/4] overflow-hidden rounded-sm"
            >
              <Image
                src={work.image}
                alt={work.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-xs text-primary tracking-[0.2em] uppercase mb-2">
                  0{index + 1}
                </p>
                <h3 className="font-serif text-2xl text-foreground mb-1">
                  {work.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {work.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
