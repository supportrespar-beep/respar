'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/common/container'
import { coreValues } from '@/data/content'
import { Shield, Star, RefreshCw, Clock, Lightbulb } from 'lucide-react'

const icons = [Shield, Star, RefreshCw, Clock, Lightbulb]

export function CoreValues() {
  return (
    <section className="py-14 bg-slate-50 relative overflow-hidden">
      <Container>
        <div className="text-center mb-10 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-600 font-bold tracking-widest uppercase text-sm mb-4"
          >
            Guided by Principles
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight"
          >
            Our Core Values
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((value, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-3xl bg-white border border-slate-100 shadow-[0_10px_40px_-15px_rgba(30,41,59,0.05)] hover:shadow-[0_20px_50px_-10px_rgba(30,41,59,0.1)] transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500 shadow-inner">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed font-medium">
                  {value.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
