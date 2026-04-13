'use client'

import React from 'react'
import { Container } from '@/components/common/container'
import { servicesData } from '@/data/content'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Award, Library, Settings } from 'lucide-react'
import Link from 'next/link'

const iconMap: Record<string, React.ReactNode> = {
  'book-open': <BookOpen className="w-8 h-8" />,
  'award': <Award className="w-8 h-8" />,
  'library': <Library className="w-8 h-8" />,
  'settings': <Settings className="w-8 h-8" />,
}

export function ServicesSection() {
  return (
    <section id="services" className="py-16 bg-slate-50 relative overflow-hidden">
      {/* Decorative background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -skew-x-12 translate-x-1/2 -z-10" />
      
      <Container>
        <div className="max-w-3xl mb-12 flex flex-col items-center text-center mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-amber-100/50 px-4 py-2 rounded-full mb-4"
          >
            <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest leading-none">Expert Guidance</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-4"
          >
            Our Core Research Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            At Research Partner, we provide end-to-end academic solutions designed to meet global publishing standards.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative bg-white rounded-3xl p-8 shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_rgba(0,41,102,0.08)] transition-all duration-500 border border-slate-100 flex flex-col sm:flex-row items-start gap-6"
            >
              <div className="shrink-0 mt-1">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 transform group-hover:scale-105 shadow-sm">
                  {iconMap[service.icon || 'book-open']}
                </div>
              </div>
              
              <div className="grow">
                <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-start text-xs font-semibold text-slate-500 group-hover:text-slate-700 transition-colors">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2 shrink-0 mt-1.5" />
                      <span className="leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link 
                  href={`/services/${service.id}`}
                  className="inline-flex items-center text-blue-600 font-bold uppercase tracking-widest text-[10px] hover:gap-2 transition-all group/link"
                >
                  Learn More 
                  <ArrowRight className="ml-1.5 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Decorative background icon */}
              <div className="absolute top-6 right-6 opacity-[0.02] group-hover:opacity-[0.04] transition-opacity z-0 pointer-events-none">
                 <div className="scale-[3]">
                   {iconMap[service.icon || 'book-open']}
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

