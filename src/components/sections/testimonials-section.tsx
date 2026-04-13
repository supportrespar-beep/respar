'use client'

import React from 'react'
import { Container } from '@/components/common/container'
import Image from 'next/image'
import { testimonialsData } from '@/data/content'
import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-[#F8FAFC] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-full h-24 bg-linear-to-b from-white to-transparent" />
      
      <Container>
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-amber-50 px-4 py-2 rounded-full mb-6"
          >
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="text-xs font-black text-amber-500 uppercase tracking-widest leading-none">Success Stories</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl lg:text-3xl font-black text-slate-900 mb-4 tracking-tight"
          >
            Trusted by Scholars
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto"
          >
            We take pride in the success of our clients. Here is what some of our researchers have to say.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonialsData.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.03)] border border-slate-100 relative group hover:shadow-[0_40px_80px_rgba(0,41,102,0.06)] transition-all duration-500 flex flex-col h-full"
            >
              <Quote className="absolute top-6 right-8 w-10 h-10 text-slate-50 group-hover:text-blue-50/50 transition-colors" />
              
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-amber-500 fill-amber-500" />
                ))}
              </div>

              <blockquote className="text-base text-slate-700 leading-relaxed mb-6 italic grow">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>

              <div className="flex items-start pt-6 border-t border-slate-100">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-blue-50 mr-4 shadow-inner relative shrink-0 mt-0.5">
                  {testimonial.avatar ? (
                    <Image 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-black text-blue-600 text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-black text-slate-900 text-sm leading-snug">
                    {testimonial.name} <span className="text-slate-500 font-semibold">— {testimonial.role}</span>
                  </div>
                  <div className="text-[11px] text-slate-600 mt-1.5 leading-snug">
                    <span className="font-bold text-slate-800">Service Used:</span> {testimonial.service}
                  </div>
                  <div className="text-[11px] font-medium text-slate-400 mt-0.5">
                    Customer
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

