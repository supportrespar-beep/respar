'use client'

import React from 'react'
import { Container } from '@/components/common/container'
import { Button } from '@/components/ui/button'
import { aboutContent } from '@/data/content'
import { motion } from 'framer-motion'
import { Send, Target, Award } from 'lucide-react'
import Image from 'next/image'

const iconMap: Record<string, React.ReactNode> = {
  'send': <Send className="w-6 h-6" />,
  'target': <Target className="w-6 h-6" />,
  'award': <Award className="w-6 h-6" />,
}

export function MissionSection() {
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Visual side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6 pt-12">
                 <div className="aspect-4/5 rounded-4xl overflow-hidden shadow-2xl">
                    <Image 
                      src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" 
                      alt="Academic Discussion" 
                      width={400} 
                      height={500} 
                      className="w-full h-full object-cover"
                    />
                 </div>
                 <div className="aspect-square rounded-4xl overflow-hidden shadow-2xl bg-blue-600 flex flex-col items-center justify-center text-white text-center p-6">
                    <div className="text-5xl font-black mb-2">{aboutContent.experienceLabel}</div>
                    <div className="text-sm font-bold uppercase tracking-widest">{aboutContent.experienceSublabel}</div>
                 </div>
              </div>
              <div className="space-y-6">
                 <div className="aspect-square rounded-4xl overflow-hidden shadow-2xl">
                    <Image 
                      src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800" 
                      alt="Research Team" 
                      width={400} 
                      height={400} 
                      className="w-full h-full object-cover"
                    />
                 </div>
                 <div className="aspect-4/5 rounded-4xl overflow-hidden shadow-2xl">
                    <Image 
                      src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800" 
                      alt="Collaboration" 
                      width={400} 
                      height={500} 
                      className="w-full h-full object-cover"
                    />
                 </div>
              </div>
            </div>
            
            {/* Background blob */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-50/50 rounded-full blur-[100px]" />
          </motion.div>

          {/* Content side */}
          <div className="space-y-12">
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-blue-600 font-bold tracking-[0.2em] uppercase text-sm mb-6 flex items-center"
              >
                <div className="w-10 h-[2px] bg-blue-600 mr-4" />
                {aboutContent.sectionTitle}
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-2xl lg:text-3xl font-black text-slate-900 leading-tight mb-8"
              >
                {aboutContent.title}
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-slate-600 leading-relaxed"
              >
                {aboutContent.description}
              </motion.p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {[aboutContent.mission, aboutContent.vision].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="space-y-4 group"
                >
                  <div className="w-14 h-14 bg-white shadow-xl rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-50 transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-6 border border-transparent group-hover:border-blue-100/50">
                    {iconMap[item.icon]}
                  </div>
                  <h3 className="text-xl font-black text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-6 rounded-xl shadow-xl shadow-blue-600/20 border-none">
                More About Us
              </Button>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}

