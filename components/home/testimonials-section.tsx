const testimonials = [
  {
    quote: "So surprised at how affordable the price was. The owner diagnosed my engine knock issue in less than 3 minutes, and fixed it the next day. Quality work and extremely efficient.",
    author: "Allan Luu",
    detail: "Engine Diagnostics",
  },
  {
    quote: "SM provided exceptional customer service with integrity and fair pricing. Kenny did everything he could to ensure my vehicle operated safe and returned it to a like new feeling.",
    author: "Killan001",
    detail: "Full Service",
  },
  {
    quote: "Great, fast, and reliable! They kept me updated on the cost of the repairs and the time line. Very honest in their pricing as well.",
    author: "Leslie Snowden",
    detail: "Vehicle Repair",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Testimonials</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">
            Client Experiences
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.author}
              className="p-8 border border-border/30 rounded-sm hover:border-primary/30 transition-colors"
            >
              {/* Quote Mark */}
              <svg 
                className="w-8 h-8 text-primary/30 mb-6" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              {/* Quote */}
              <p className="text-foreground leading-relaxed mb-8">
                {testimonial.quote}
              </p>

              {/* Author */}
              <div className="flex items-center justify-between pt-6 border-t border-border/30">
                <div>
                  <p className="text-foreground font-medium">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.detail}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i}
                      className="w-3 h-3 text-primary" 
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating Summary */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 border border-border/30 rounded-sm">
            <span className="font-serif text-3xl text-primary">4.8</span>
            <div className="w-px h-8 bg-border/30" />
            <div className="text-left">
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i}
                    className="w-4 h-4 text-primary" 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">Based on 103 reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
