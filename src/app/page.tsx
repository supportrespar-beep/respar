import { MainLayout } from '@/components/layout/main-layout'
import { HeroSection } from '@/components/sections/hero-section'
import { StatisticsSection } from '@/components/sections/statistics-section'
import { ServicesSection } from '@/components/sections/services-section'
import { MissionSection } from '@/components/sections/mission-section'
import { ProcessSection } from '@/components/sections/process-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { BlogSection } from '@/components/sections/blog-section'

export default function Home() {
  return (
    <MainLayout>
      <HeroSection />
      <StatisticsSection />
      <ServicesSection />
      <MissionSection />
      <ProcessSection />
      <TestimonialsSection />
      <BlogSection />
    </MainLayout>
  )
}

