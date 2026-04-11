'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Container } from '@/components/common/container'
import { founderProfile } from '@/data/content'
import { Quote, Award } from 'lucide-react'

export function FounderSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50/30 to-white overflow-hidden relative">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl -z-0 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-100/40 rounded-full blur-3xl -z-0 -translate-x-1/3 translate-y-1/3" />

      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">

          {/* Photo column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/5 relative flex-shrink-0 mt-6 lg:mt-0"
          >
            {/* Glowing ring behind photo */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-400/20 to-amber-400/20 blur-xl scale-105" />

            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-square max-w-[280px] md:max-w-sm mx-auto">
              <Image
                src="/images/founder.png"
                alt="Vevek S. — Founder & Co-Director"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 280px, 400px"
                priority
              />
              {/* Subtle gradient overlay at bottom */}
              <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-slate-900/30 to-transparent" />
            </div>

            {/* Credential badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-4 right-0 lg:-right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-blue-100 max-w-[180px] lg:max-w-[200px]"
            >
              <Award className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <span className="text-xs font-bold text-slate-700 leading-tight">M.Phil Gold Medalist</span>
            </motion.div>
          </motion.div>

          {/* Content column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full lg:w-3/5"
          >
            <h4 className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-3">Meet the Founder</h4>

            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-1 leading-tight">
              {founderProfile.name}
            </h2>
            <p className="text-base font-semibold text-amber-600 mb-6">{founderProfile.role}</p>

            <div className="space-y-4 text-slate-600 leading-relaxed text-base mb-7">
              <p className="font-semibold text-slate-800 text-sm">{founderProfile.credentials}</p>
              <p>{founderProfile.bio}</p>
            </div>

            {/* Quote Block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl border-l-4 border-blue-600 shadow-md relative"
            >
              <Quote className="absolute -top-4 -left-2 w-8 h-8 text-blue-600/15 fill-blue-600/10" />
              <p className="text-lg italic font-medium text-slate-800 leading-relaxed">
                &ldquo;{founderProfile.quote}&rdquo;
              </p>
              <p className="mt-3 text-sm font-bold text-slate-500">— {founderProfile.name}</p>
            </motion.div>
          </motion.div>

        </div>
      </Container>
    </section>
  )
}

