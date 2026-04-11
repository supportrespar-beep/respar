'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Container } from '@/components/common/container'
import { founderProfile } from '@/data/content'
import { Quote, Award } from 'lucide-react'

export function FounderSection() {
  return (
    <section className="py-10 bg-gradient-to-br from-slate-50 via-blue-50/30 to-white overflow-hidden relative">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl -z-0 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-100/40 rounded-full blur-3xl -z-0 -translate-x-1/3 translate-y-1/3" />

      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10">

          {/* Photo column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/5 relative flex-shrink-0 mt-4 lg:mt-0"
          >
            {/* Glowing ring behind photo */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-400/20 to-amber-400/20 blur-xl scale-105" />

            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-square max-w-[260px] md:max-w-sm mx-auto">
              <Image
                src="/images/founder.png"
                alt="Vevek S. — Founder & Co-Director"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 260px, 400px"
                priority
              />
              {/* Subtle gradient overlay at bottom */}
              <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-slate-900/30 to-transparent" />
            </div>

            {/* Credential badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-3 right-0 lg:-right-3 bg-white rounded-2xl shadow-lg px-3 py-2 flex items-center gap-2 border border-blue-100 max-w-[170px] lg:max-w-[190px]"
            >
              <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span className="text-[10px] font-bold text-slate-700 leading-tight">M.Phil Gold Medalist</span>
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
            <h4 className="text-blue-600 font-bold tracking-widest uppercase text-[10px] mb-2">Meet the Founder</h4>

            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-1 leading-tight">
              {founderProfile.name}
            </h2>
            <p className="text-sm font-semibold text-amber-600 mb-4">{founderProfile.role}</p>

            <div className="space-y-3 text-slate-600 leading-relaxed text-sm mb-5">
              <p className="font-semibold text-slate-800 text-xs">{founderProfile.credentials}</p>
              <p>{founderProfile.bio}</p>
            </div>

            {/* Quote Block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white p-5 rounded-2xl border-l-4 border-blue-600 shadow-md relative"
            >
              <Quote className="absolute -top-3 -left-2 w-6 h-6 text-blue-600/15 fill-blue-600/10" />
              <p className="text-base italic font-medium text-slate-800 leading-relaxed">
                &ldquo;{founderProfile.quote}&rdquo;
              </p>
              <p className="mt-2 text-xs font-bold text-slate-500">— {founderProfile.name}</p>
            </motion.div>
          </motion.div>

        </div>
      </Container>
    </section>
  )
}

