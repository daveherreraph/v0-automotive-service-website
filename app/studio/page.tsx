import Image from 'next/image'

export default function StudioPage() {
  return (
    <div className="page-transition pt-24">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">About Us</p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground mb-6 max-w-4xl leading-tight">
            The Studio
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
            Step inside our world-class facility where precision meets passion. 
            Every detail of our space reflects our commitment to excellence.
          </p>
        </div>
      </section>

      {/* Full Width Image */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="relative aspect-[21/9] rounded-sm overflow-hidden">
            <Image
              src="/images/studio/garage.png"
              alt="SM Auto Repair Studio"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
                A White-Glove Approach to Automotive Care
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p className="text-lg">
                  {"At SM Auto Repair, we've reimagined what an automotive service center can be. Our facility isn't just a workshop—it's a sanctuary for your vehicle."}
                </p>
                <p>
                  Every inch of our studio has been designed with intention. From the pristine 
                  floors to the organized tool walls, we maintain an environment that reflects 
                  the precision we bring to every repair.
                </p>
                <p>
                  We believe that the space in which we work directly influences the quality 
                  of our craftsmanship. A clean, organized, and well-lit environment allows 
                  our technicians to focus entirely on excellence.
                </p>
              </div>
            </div>

            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="/images/studio/tools.png"
                alt="Premium automotive tools"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="px-6 py-32 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Our Values</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              The Pillars of Excellence
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Precision',
                description: 'Every measurement, every torque specification, every detail is executed with surgical precision.',
              },
              {
                title: 'Integrity',
                description: 'We provide honest assessments and fair pricing. No unnecessary upsells, no surprises.',
              },
              {
                title: 'Expertise',
                description: 'Over two decades of experience, continuous training, and a deep understanding of automotive systems.',
              },
              {
                title: 'Care',
                description: 'We treat every vehicle as if it were our own, with the respect and attention it deserves.',
              },
            ].map((value) => (
              <div key={value.title} className="p-8 border border-border/30 rounded-sm hover:border-primary/30 transition-colors">
                <h3 className="font-serif text-2xl text-primary mb-4">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-6 py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden order-2 lg:order-1">
              <Image
                src="/images/studio/team.png"
                alt="SM Auto Repair team"
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-8 order-1 lg:order-2">
              <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight">
                Meet the Artisans
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p className="text-lg">
                  {"Our team isn't just skilled—they're passionate. Each technician brings years of specialized training and a genuine love for automotive excellence."}
                </p>
                <p>
                  Led by Kenny, whose reputation for honest diagnostics and meticulous 
                  workmanship has earned us the trust of over 100 satisfied clients, 
                  our team approaches every vehicle with the same dedication.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/30">
                <div>
                  <p className="font-serif text-3xl text-primary mb-1">20+</p>
                  <p className="text-xs text-muted-foreground tracking-wider uppercase">Years Experience</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-primary mb-1">103+</p>
                  <p className="text-xs text-muted-foreground tracking-wider uppercase">Happy Clients</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-primary mb-1">4.8</p>
                  <p className="text-xs text-muted-foreground tracking-wider uppercase">Star Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="px-6 py-32 bg-secondary/30">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Location</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">
            Find Us
          </h2>
          <div className="max-w-lg mx-auto space-y-4 text-muted-foreground">
            <p className="text-lg">42 Advance Rd</p>
            <p>Etobicoke, ON M8Z 2T4</p>
            <p>Canada</p>
            <p className="pt-6 text-foreground text-xl">+1 416-233-8620</p>
          </div>

          <div className="mt-12 flex justify-center gap-8">
            <div className="text-center">
              <p className="text-xs text-muted-foreground tracking-wider uppercase mb-2">Hours</p>
              <p className="text-foreground">Mon - Fri: 8AM - 6PM</p>
              <p className="text-foreground">Sat: 9AM - 4PM</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
