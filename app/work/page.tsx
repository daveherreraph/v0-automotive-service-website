import { PortfolioGallery } from '@/components/work/portfolio-gallery'

export default function WorkPage() {
  return (
    <div className="page-transition pt-24">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Portfolio</p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground mb-6">
            The Work
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
            A curated collection of our finest restorations and repairs. 
            Each project represents our commitment to excellence and attention to detail.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <PortfolioGallery />
    </div>
  )
}
