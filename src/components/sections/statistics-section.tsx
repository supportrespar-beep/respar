'use client'

import React from 'react'
import { Container } from '@/components/common/container'
import { statisticsData } from '@/data/content'
import { motion } from 'framer-motion'
import { Award, Briefcase, CheckCircle, Globe, Users } from 'lucide-react'

const iconMap: Record<number, React.ReactNode> = {
  0: <Users className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-500" />,
  1: <CheckCircle className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-500" />,
  2: <Globe className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-500" />,
  3: <Award className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-500" />,
  4: <Briefcase className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-500" />,
}

export function StatisticsSection() {
  return (
    <section className="relative z-20 -mt-20 px-4">
      <Container>
        <div className="bg-white rounded-[3rem] px-8 py-14 lg:px-16 lg:py-20 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-100 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-50/50 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-y-16 gap-x-8 relative z-10 w-full justify-items-center">
            {statisticsData.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group w-full"
              >
                <div className="mb-6 p-5 bg-blue-50 rounded-2xl border border-blue-100 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-500 shadow-sm">
                  {iconMap[index]}
                </div>
                <div className="text-4xl lg:text-5xl font-black text-slate-900 mb-4 tracking-tighter tabular-nums">
                  {stat.number}
                </div>
                <div className="text-xs lg:text-sm font-bold text-slate-500 uppercase tracking-widest px-2 group-hover:text-orange-500 transition-colors duration-500">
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

