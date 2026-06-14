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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              Our Specialized
            </h2>
            <div className="flex items-center">
              <div className="w-2.5 h-10 bg-slate-900 mr-3" />
              <span className="bg-[#e87000] text-white px-5 py-2 font-black text-3xl md:text-4xl tracking-tight shadow-md">
                Expertise
              </span>
            </div>
          </div>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
            Our multidisciplinary team comprises experienced researchers, writers, editors, and publication consultants ensuring your research stands out with precision and integrity.
          </p>
        </motion.div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseItems.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center gap-4 p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 transition-all group"
            >
              <CheckCircle2 className="w-10 h-10 text-amber-500 shrink-0 group-hover:scale-110 group-hover:text-amber-600 transition-all" />
              <span className="font-bold text-lg text-slate-800 tracking-tight leading-snug">{item}</span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
