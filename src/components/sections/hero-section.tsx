'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/common/container'
import { ArrowRight, Sparkles, BookOpen, Award, Users, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { heroContent } from '@/data/content'
import { motion } from 'framer-motion'

export function HeroSection() {
  return (
    <section id="hero" className="relative flex items-center pt-28 pb-12 lg:pt-32 lg:pb-16 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] -z-10" />
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-amber-300/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute top-[30%] left-[40%] w-[300px] h-[300px] bg-indigo-300/5 rounded-full blur-[80px] -z-10" />

      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* ── Content side ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 px-5 py-2.5 rounded-full mb-8 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase">
                Trusted Partner for Academic Excellence
              </span>
            </motion.div>

            {/* Heading */}
            <h1 className="text-2xl md:text-3xl lg:text-5xl font-extrabold text-slate-900 mb-5 leading-[1.15] tracking-tight max-w-xl">
              Empowering scholars with{' '}
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500">
                  expert research
                </span>
                <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full" />
              </span>
              {' '}& publication support
            </h1>

            <p className="text-base md:text-lg text-slate-500 mb-10 max-w-lg leading-relaxed">
              {heroContent.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-blue-600 border-none text-white hover:bg-blue-700 px-10 py-7 text-base font-bold rounded-2xl shadow-2xl shadow-blue-600/25 group transform transition-all hover:-translate-y-1"
              >
                <Link href={heroContent.ctaButtons[0].href}>
                  {heroContent.ctaButtons[0].text}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-2 border-amber-400 text-amber-600 hover:bg-amber-50 px-10 py-7 text-base font-bold rounded-2xl transition-all hover:-translate-y-1"
              >
                <Link href={heroContent.ctaButtons[1].href}>
                  {heroContent.ctaButtons[1].text}
                </Link>
              </Button>
            </div>

            {/* Trust row */}
            <div className="flex flex-wrap items-center gap-6">
              {/* Avatars */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-gradient-to-br from-blue-100 to-indigo-200 overflow-hidden flex items-center justify-center text-[9px] font-bold text-blue-700 shadow-sm">
                      DR
                    </div>
                  ))}
                </div>
                <div className="text-sm text-slate-600">
                  <span className="text-slate-900 font-bold">127+</span> researchers joined this week
                </div>
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-px h-6 bg-slate-200" />

              {/* Quick trust chips */}
              {[
                { icon: CheckCircle2, label: 'Plagiarism Free' },
                { icon: Award, label: 'Scopus Indexed' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Icon className="w-4 h-4 text-emerald-500" />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Image side ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className="relative flex justify-center lg:justify-center"
          >
            {/* Main image */}
            <div className="relative group hover:scale-[1.02] transition-transform duration-700 w-full max-w-[420px] sm:max-w-[550px] mx-auto lg:mx-auto">
              
              {/* Dotted Circle Background Pattern */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] -z-10 animate-[pulse_4s_ease-in-out_infinite] opacity-70">
                <svg className="w-full h-full" viewBox="0 0 800 800">
                  {Array.from({ length: 22 }).map((_, i) => {
                    const r = (i + 1) * 16;
                    return (
                      <circle
                        key={i}
                        cx="400"
                        cy="400"
                        r={r}
                        fill="none"
                        stroke="rgba(0, 102, 255, 0.15)"
                        strokeWidth="3"
                        strokeDasharray="0 14"
                        strokeLinecap="round"
                      />
                    );
                  })}
                </svg>
              </div>

              <Image
                src="/assets/hero-advisor-v3.png"
                alt="Research Partner Advisor"
                width={1000}
                height={1000}
                className="w-full h-auto object-contain relative z-10"
                priority
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
