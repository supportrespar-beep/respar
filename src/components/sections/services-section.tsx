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
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/50 -skew-x-12 translate-x-1/2 -z-10" />
      
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4"
            >
              Expert Guidance
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl lg:text-3xl font-black text-slate-900 tracking-tight leading-tight"
            >
              Our Core <br /> Research Services
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 lg:max-w-md"
          >
            At Research Partner, we provide end-to-end academic solutions designed to meet global publishing standards.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-4xl p-12 shadow-[0_30px_60px_-15px_rgba(0,0,102,0.05)] hover:shadow-[0_50px_100px_-20px_rgba(0,41,102,0.12)] transition-all duration-700 border border-primary/5 flex flex-col lg:flex-row items-center gap-10"
            >
              <div className="shrink-0">
                <div className="w-24 h-24 bg-blue-50 rounded-4xl flex items-center justify-center text-blue-600 group-hover:bg-blue-100/80 transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-6 shadow-inner border border-blue-100/20 group-hover:border-blue-200/50">
                  {iconMap[service.icon || 'book-open']}
                </div>
              </div>
              
              <div className="grow">
                <h3 className="text-2xl font-extrabold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed mb-8">
                  {service.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center text-sm font-bold text-slate-500 group-hover:text-slate-700 transition-colors">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                <Link 
                  href={`/services/${service.id}`}
                  className="inline-flex items-center text-blue-600 font-black uppercase tracking-widest text-xs hover:gap-3 transition-all group/link"
                >
                  Learn More 
                  <ArrowRight className="ml-2 w-5 h-5 group-hover/link:translate-x-2 transition-transform" />
                </Link>
              </div>

              {/* Decorative background icon */}
              <div className="absolute top-10 right-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity z-0 pointer-events-none">
                 <div className="scale-[4]">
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

