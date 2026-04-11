'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/common/container'
import { pricingData, deliveryCommitment } from '@/data/content'
import { Check, Clock, TrendingUp } from 'lucide-react'

export function PricingSection() {
  return (
    <section className="py-24 bg-white relative">
      <Container>
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4"
          >
            Transparent Pricing
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mb-4"
          >
            Flexible & Custom Packages
          </motion.h2>
        </div>

        {/* Pricing Table */}
        <div className="mb-24 overflow-x-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="min-w-[800px] bg-white rounded-3xl border border-slate-200 shadow-2xl shadow-slate-200/50 overflow-hidden"
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-6 px-8 text-lg font-bold">Service Category</th>
                  <th className="py-6 px-8 text-lg font-bold">Key Features</th>
                  <th className="py-6 px-8 text-lg font-bold">Price Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pricingData.map((item, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors group">
                    <td className="py-6 px-8 align-top">
                      <span className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-6 px-8 align-top">
                      <div className="flex flex-wrap gap-2">
                        {item.features.map((feature, i) => (
                          <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
                            <Check className="w-3 h-3" />
                            {feature}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-6 px-8 align-top">
                      <span className="font-black text-slate-900 text-lg tracking-tight">
                        {item.price}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>

        {/* Delivery Commitment */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex p-3 rounded-2xl bg-amber-50 text-amber-600 mb-6">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">Our Delivery Commitment</h2>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl mb-10 font-medium">
              We understand the urgency of academic deadlines. Our workflow is designed for both quality and efficiency.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50 border border-blue-100 italic font-medium text-blue-800">
                <p>&ldquo;Timelines vary based on complexity and specific research requirements.&rdquo;</p>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4">
            {deliveryCommitment.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                    <Clock className="w-6 h-6" />
                  </div>
                  <span className="font-bold text-slate-800 text-lg">{item.stage}</span>
                </div>
                <div className="text-right">
                  <span className="font-black text-blue-600 text-xl tracking-tight">{item.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
