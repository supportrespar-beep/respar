'use client'

import React from 'react'
import { Container } from '@/components/common/container'
import { statisticsData } from '@/data/content'
import { motion } from 'framer-motion'
import { Award, Briefcase, CheckCircle, Globe, Users } from 'lucide-react'

const iconMap: Record<number, React.ReactNode> = {
  0: <Users className="w-6 h-6 text-amber-600 group-hover:text-white transition-colors duration-500" />,
  1: <CheckCircle className="w-6 h-6 text-amber-600 group-hover:text-white transition-colors duration-500" />,
  2: <Globe className="w-6 h-6 text-amber-600 group-hover:text-white transition-colors duration-500" />,
  3: <Award className="w-6 h-6 text-amber-600 group-hover:text-white transition-colors duration-500" />,
  4: <Briefcase className="w-6 h-6 text-amber-600 group-hover:text-white transition-colors duration-500" />,
}

export function StatisticsSection() {
  return (
    <section className="relative z-20 -mt-14 px-4">
      <Container>
        <div className="bg-white rounded-[2.5rem] px-8 py-10 lg:px-12 lg:py-14 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] border border-slate-100 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-amber-50/30 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-y-10 gap-x-6 relative z-10 w-full justify-items-center">
            {statisticsData.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group w-full"
              >
                <div className="mb-4 p-4 bg-amber-50 rounded-2xl border border-amber-100 group-hover:scale-110 group-hover:bg-amber-600 transition-all duration-500 shadow-sm">
                  {iconMap[index]}
                </div>
                <div className="text-3xl lg:text-4xl font-black text-slate-900 mb-2 tracking-tighter tabular-nums">
                  {stat.number}
                </div>
                <div className="text-xs lg:text-sm font-bold text-slate-500 uppercase tracking-widest px-2 group-hover:text-amber-500 transition-colors duration-500">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </Container>
    </section>
  )
}

