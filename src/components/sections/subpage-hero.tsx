'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/common/container'

interface SubpageHeroProps {
  title: string
  subtitle?: string
  accent?: string
}

export function SubpageHero({ title, subtitle, accent }: SubpageHeroProps) {
  return (
    <section className="relative pt-40 pb-24 bg-gradient-to-r from-[#ffb800] to-[#f5a800] overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-white/40 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-orange-500/20 blur-[120px] animate-pulse delay-700" />
        <div className="absolute inset-0 bg-[url('/assets/grid.svg')] opacity-[0.08]" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          {accent && (
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1 rounded-full bg-slate-900/10 border border-slate-900/20 text-slate-800 text-sm font-bold tracking-widest uppercase mb-6"
            >
              {accent}
            </motion.span>
          )}
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 mb-6 tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-slate-800 leading-relaxed max-w-2xl font-medium">
              {subtitle}
            </p>
          )}
        </motion.div>
      </Container>

      {/* Decorative slant */}
      <div className="absolute bottom-0 right-0 w-full h-16 bg-white transform -skew-y-2 origin-bottom-right" />
    </section>
  )
}
