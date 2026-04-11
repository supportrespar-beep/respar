import React from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { SubpageHero } from '@/components/sections/subpage-hero'
import { FounderSection } from '@/components/sections/about/founder-section'
import { CoreValues } from '@/components/sections/about/core-values'
import { ExpertiseGrid } from '@/components/sections/about/expertise-grid'
import { MissionSection } from '@/components/sections/mission-section'

export default function AboutPage() {
  return (
    <MainLayout>
      <SubpageHero 
        accent="Empowering Scholars"
        title="Who We Are"
        subtitle="At The Research Partner, we are dedicated to helping scholars, academicians, and institutions achieve academic excellence through professional research consultancy services."
      />
      <MissionSection />
      <FounderSection />
      <CoreValues />
      <ExpertiseGrid />
    </MainLayout>
  )
}
