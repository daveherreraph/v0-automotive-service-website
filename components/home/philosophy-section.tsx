import Image from 'next/image'

export function PhilosophySection() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Our Philosophy</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground max-w-3xl mx-auto leading-tight text-balance">
            The Art of Automotive Maintenance
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
            <Image
              src="/images/craftsman.png"
              alt="Craftsman at work"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>

          {/* Text Content */}
          <div className="space-y-8">
            <p className="text-2xl md:text-3xl font-serif text-foreground leading-relaxed">
              {"We don't simply repair vehicles. We restore them to their optimal state, treating each automobile as a work of art deserving of the highest care."}
            </p>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                At SM Auto Repair, our approach transcends conventional automotive service. 
                With over two decades of expertise, we have cultivated a methodology that 
                combines technical precision with an unwavering commitment to excellence.
              </p>
              <p>
                Every diagnosis is thorough. Every repair is meticulous. Every vehicle 
                leaves our studio performing at its absolute best.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-border/30">
              <div>
                <p className="text-primary font-serif text-2xl mb-2">Integrity</p>
                <p className="text-sm text-muted-foreground">Honest assessments, fair pricing, no surprises</p>
              </div>
              <div>
                <p className="text-primary font-serif text-2xl mb-2">Precision</p>
                <p className="text-sm text-muted-foreground">Meticulous attention to every detail</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
