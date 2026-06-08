'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/common/container'
import { ArrowRight, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { heroContent } from '@/data/content'
import { motion } from 'framer-motion'

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[60vh] flex items-center pt-36 pb-16 lg:pt-48 lg:pb-24 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] -z-10" />
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] -z-10 animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[80px] -z-10" />
      
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full mb-8">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase">
                Trusted Partner for Academic Excellence
              </span>
            </div>

            <h1 className="text-xl md:text-2xl lg:text-4xl font-extrabold text-slate-900 mb-3 leading-tight tracking-tight max-w-xl">
              Empowering scholars,{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-amber-500">
                expert consultancy
              </span>
              {' '}and academic institutions{' '}
              <span className="text-blue-600 italic font-black whitespace-nowrap drop-shadow-sm">Research Partner</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
              {heroContent.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-5">
              <Button 
                asChild
                size="lg" 
                className="w-full sm:w-auto bg-blue-600 border-none text-white hover:bg-blue-700 px-10 py-7 text-lg rounded-2xl shadow-2xl shadow-blue-600/20 group transform transition-all hover:-translate-y-1"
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
                className="w-full sm:w-auto border-2 border-amber-500 text-amber-600 hover:bg-amber-50 px-10 py-7 text-lg rounded-2xl transition-all hover:-translate-y-1"
              >
                <Link href={heroContent.ctaButtons[1].href}>
                  {heroContent.ctaButtons[1].text}
                </Link>
              </Button>
            </div>

            {/* Quick stats for social proof */}
            <div className="mt-10 flex items-center space-x-4 text-sm">
               <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-blue-100 overflow-hidden">
                     <div className="w-full h-full flex items-center justify-center text-[9px] font-bold text-blue-700">DR</div>
                   </div>
                 ))}
               </div>
               <div className="text-slate-600">
                 <span className="text-slate-900 font-bold">127+</span> researchers joined this week
               </div>
            </div>
          </motion.div>

          {/* Image side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden border-8 border-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] bg-white group hover:scale-[1.02] transition-transform duration-700 max-w-[360px] sm:max-w-[450px] aspect-square mx-auto lg:ml-auto">
               <Image
                 src="/assets/hero-advisor-new.png"
                 alt="Research Partner Advisor"
                 width={1000}
                 height={1000}
                 className="w-full h-full object-cover object-top"
                 priority
               />
               
                {/* Floating badge */}
                <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-3xl shadow-xl border border-white">
                  <div className="flex items-center space-x-3">
                    <div className="px-3 py-2 bg-amber-500 rounded-xl flex items-center justify-center text-white font-black text-xs shadow-lg shadow-amber-500/20">
                      100%
                    </div>
                    <div className="text-[11px] font-bold text-slate-800 uppercase tracking-tight">
                      Publication Success
                    </div>
                  </div>
                </div>
            </div>

            {/* Backdrop visual interest */}
            <div className="absolute -inset-4 border border-primary/5 rounded-[3rem] -z-10 animate-pulse" />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

