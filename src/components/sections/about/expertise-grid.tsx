'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/common/container'
import { CheckCircle2 } from 'lucide-react'

const expertiseItems = [
  "Thesis Writing & Review",
  "Journal Paper Preparation & Submission",
  "Literature Review & Data Analysis",
  "Book Chapter Development",
  "Academic Editing, Proofreading & Formatting",
  "Plagiarism & AI Detection"
]

export function ExpertiseGrid() {
  return (
    <section className="py-14 bg-white">
      <Container>
        <div className="flex flex-col lg:flex-row items-stretch gap-10">
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-6 tracking-tight">
                Our Specialized <span className="text-amber-600">Expertise</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Our multidisciplinary team comprises experienced researchers, writers, editors, and publication consultants ensuring your research stands out with precision and integrity.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {expertiseItems.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors group"
                  >
                    <CheckCircle2 className="w-6 h-6 text-amber-600 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-slate-800 tracking-tight">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2 self-stretch min-h-[320px] relative bg-slate-900 overflow-hidden rounded-[2rem] flex flex-col items-center justify-center p-8 text-center text-white">
            <div className="absolute inset-0 bg-linear-to-br from-amber-900/40 to-slate-900/90 z-10" />
            <div className="relative z-20 space-y-3 py-6">
              <div className="text-amber-400 font-black text-5xl md:text-7xl tracking-tight">100%</div>
              <p className="text-lg font-bold max-w-xs mx-auto">Plagiarism-free and AI-authentic content guaranteed.</p>
              <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full" />
            </div>
            
            {/* Animated particles background */}
            <div className="absolute left-0 right-0 top-0 bottom-0 opacity-20 pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-ping" />
              <div className="absolute top-3/4 left-2/3 w-3 h-3 bg-white rounded-full animate-pulse" />
              <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-white rounded-full animate-ping delay-300" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
