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
    <section className="relative z-20 -mt-28 lg:-mt-36 px-4">
      <Container>
        <div className="bg-white rounded-3xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.08)] border border-slate-100 relative overflow-hidden py-10 lg:py-14">
          
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 relative z-10 w-full divide-y sm:divide-y-0 sm:divide-x divide-slate-200/60 gap-y-8 sm:gap-y-12 lg:gap-y-0">
            {statisticsData.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center justify-center text-center w-full"
              >
                <div className="text-3xl lg:text-4xl font-black text-slate-900 mb-2 tracking-tight tabular-nums">
                  {stat.number}
                </div>
                <div className="text-sm font-medium text-slate-500 px-4">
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

