import { HeroSection } from '@/components/home/hero-section'
import { PhilosophySection } from '@/components/home/philosophy-section'
import { FeaturedWorkSection } from '@/components/home/featured-work-section'
import { TestimonialsSection } from '@/components/home/testimonials-section'

export default function HomePage() {
  return (
    <div className="page-transition">
      <HeroSection />
      <PhilosophySection />
      <FeaturedWorkSection />
      <TestimonialsSection />
    </div>
  )
}
