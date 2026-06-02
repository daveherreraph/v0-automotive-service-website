export default function ServicesPage() {
  const serviceCategories = [
    {
      title: 'Engine Services',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      services: [
        'Complete Engine Diagnostics',
        'Engine Overhaul & Rebuild',
        'Timing Belt & Chain Service',
        'Oil Change & Fluid Services',
        'Engine Performance Tuning',
        'Fuel System Cleaning',
      ],
    },
    {
      title: 'Brake Systems',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      ),
      services: [
        'Brake Pad Replacement',
        'Rotor Resurfacing & Replacement',
        'Brake Fluid Flush',
        'Caliper Service & Rebuild',
        'Performance Brake Upgrades',
        'ABS System Diagnostics',
      ],
    },
    {
      title: 'Suspension & Steering',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 15l-7 7-7-7" />
        </svg>
      ),
      services: [
        'Shock & Strut Replacement',
        'Wheel Alignment',
        'Power Steering Service',
        'Ball Joint & Tie Rod Replacement',
        'Suspension Bushing Service',
        'Performance Suspension Upgrades',
      ],
    },
    {
      title: 'Electrical Systems',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      services: [
        'Battery Testing & Replacement',
        'Alternator & Starter Service',
        'Electrical Diagnostics',
        'Wiring Repair',
        'Lighting Systems',
        'Computer Module Programming',
      ],
    },
    {
      title: 'Transmission',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v18M15 3v18M3 9h18M3 15h18" />
        </svg>
      ),
      services: [
        'Transmission Fluid Service',
        'Clutch Repair & Replacement',
        'Transmission Diagnostics',
        'Gear Synchronizer Service',
        'CV Joint & Axle Service',
        'Differential Service',
      ],
    },
    {
      title: 'Preventive Maintenance',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      services: [
        'Multi-Point Inspection',
        'Factory Scheduled Maintenance',
        'Cooling System Service',
        'Belt & Hose Inspection',
        'Air Filter Replacement',
        'Cabin Air Filter Service',
      ],
    },
  ]

  return (
    <div className="page-transition pt-24">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">What We Offer</p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground mb-6">
            Services
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
            A comprehensive menu of automotive care services, each performed with 
            the precision and attention to detail that defines our craft.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      {/* Menu of Excellence */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">The Collection</p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              Menu of Excellence
            </h2>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((category) => (
              <div 
                key={category.title}
                className="group p-8 border border-border/30 rounded-sm hover:border-primary/30 transition-all duration-500"
              >
                {/* Icon & Title */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-primary/70 group-hover:text-primary transition-colors">
                    {category.icon}
                  </div>
                  <h3 className="font-serif text-xl text-foreground">{category.title}</h3>
                </div>

                {/* Service List */}
                <ul className="space-y-3">
                  {category.services.map((service) => (
                    <li 
                      key={service}
                      className="flex items-start gap-3 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary/50 mt-2 shrink-0" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Note */}
      <section className="px-6 py-32 bg-secondary/30">
        <div className="max-w-4xl mx-auto text-center">
          <svg 
            className="w-12 h-12 text-primary/30 mx-auto mb-8" 
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          
          <p className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed mb-8">
            {"Every service we perform is guided by a single principle: your vehicle deserves the same care and attention we would give our own."}
          </p>
          
          <p className="text-muted-foreground text-sm">
            — The SM Auto Repair Team
          </p>
        </div>
      </section>

      {/* Approach Section */}
      <section className="px-6 py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center mx-auto mb-6">
                <span className="font-serif text-2xl text-primary">01</span>
              </div>
              <h3 className="font-serif text-xl text-foreground mb-4">Thorough Diagnosis</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We begin every service with a comprehensive assessment, identifying not 
                just the immediate concern but any potential issues that could affect performance.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center mx-auto mb-6">
                <span className="font-serif text-2xl text-primary">02</span>
              </div>
              <h3 className="font-serif text-xl text-foreground mb-4">Transparent Communication</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Before any work begins, we discuss our findings and recommendations, 
                ensuring you understand exactly what your vehicle needs and why.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center mx-auto mb-6">
                <span className="font-serif text-2xl text-primary">03</span>
              </div>
              <h3 className="font-serif text-xl text-foreground mb-4">Precision Execution</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Every repair is performed with meticulous attention to detail, 
                using quality parts and following manufacturer specifications.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
