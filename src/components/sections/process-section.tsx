'use client'

import React from 'react'
import { Container } from '@/components/common/container'
import { motion } from 'framer-motion'
import { Search, BrainCircuit, PenTool, CheckCircle2 } from 'lucide-react'

const steps = [
  {
    phase: 'Phase 01',
    title: 'Identification & Selection',
    description: 'We identify the most relevant research topics and select the right journals for your field.',
    icon: <Search className="w-8 h-8" />,
    color: 'bg-blue-600'
  },
  {
    phase: 'Phase 02',
    title: 'Research & Analysis',
    description: 'In-depth literature review and data analysis using advanced tools and methodologies.',
    icon: <BrainCircuit className="w-8 h-8" />,
    color: 'bg-orange-500'
  },
  {
    phase: 'Phase 03',
    title: 'Drafting & Refinement',
    description: 'Professional academic writing and multiple rounds of refinement for perfection.',
    icon: <PenTool className="w-8 h-8" />,
    color: 'bg-blue-600'
  },
  {
    phase: 'Phase 04',
    title: 'Completion & Success',
    description: 'Final submission support and ensuring successful publication or thesis defense.',
    icon: <CheckCircle2 className="w-8 h-8" />,
    color: 'bg-orange-500'
  }
]

export function ProcessSection() {
  return (
    <section id="process" className="py-20 bg-white relative overflow-hidden">
      <Container>
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl lg:text-3xl font-black text-slate-900 mb-4 tracking-tight"
          >
            Our Working Process
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto"
          >
            A systematic approach to academic excellence, ensuring every step meets the highest standards.
          </motion.p>
        </div>

        <div className="relative">
          <div className="grid lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className={`w-24 h-24 ${step.color} rounded-4xl flex items-center justify-center text-white mb-8 shadow-2xl relative z-10 hover:scale-110 transition-transform duration-500`}>
                  {step.icon}
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-900 font-extrabold text-xs">
                    {step.phase.split(' ')[1]}
                  </div>
                </div>
                
                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>

                {/* Mobile connector */}
                {index < steps.length - 1 && (
                  <div className="w-0.5 h-12 bg-blue-100 my-6 lg:hidden" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
