import React from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { SubpageHero } from '@/components/sections/subpage-hero'
import { ServicesSection } from '@/components/sections/services-section'

export default function ServicesPage() {
  return (
    <MainLayout>
      <SubpageHero 
        accent="Flexible Solutions"
        title="Our Services"
        subtitle="Whether you’re preparing a thesis, a journal paper, or a book chapter, we deliver personalized, plagiarism-free, and publication-ready content."
      />
      <ServicesSection />
    </MainLayout>
  )
}
