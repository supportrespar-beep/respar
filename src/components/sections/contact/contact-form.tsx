'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Loader2, Send } from 'lucide-react'

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSuccess(true)
  }

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-12 border border-blue-100 shadow-2xl text-center space-y-6"
      >
        <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h3 className="text-3xl font-black text-slate-900 tracking-tight">Message Sent!</h3>
        <p className="text-lg text-slate-600 font-medium max-w-sm mx-auto leading-relaxed">
          Thank you for reaching out. Our research consultants will review your inquiry and get back to you within 24 hours.
        </p>
        <Button 
          onClick={() => setIsSuccess(false)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full px-8 h-12 border-none"
        >
          Send Another Message
        </Button>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-[2.5rem] p-4 sm:p-12 border border-slate-100 shadow-2xl relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 -skew-x-30 translate-x-1/2 z-0" />
      
      <form onSubmit={handleSubmit} className="relative z-10 space-y-8">
        <div className="grid sm:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Full Name *</label>
            <input
              id="name"
              required
              type="text"
              placeholder="John Doe"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-blue-600 focus:bg-white transition-all duration-300 font-medium text-slate-900"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Email Address *</label>
            <input
              id="email"
              required
              type="email"
              placeholder="john@example.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-blue-600 focus:bg-white transition-all duration-300 font-medium text-slate-900"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Phone / WhatsApp</label>
            <input
              id="phone"
              type="tel"
              placeholder="+91 88258 07575"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-blue-600 focus:bg-white transition-all duration-300 font-medium text-slate-900"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="service" className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Service Interested In</label>
            <select
              id="service"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-blue-600 focus:bg-white transition-all duration-300 font-medium text-slate-900 appearance-none cursor-pointer"
            >
              <option value="thesis">Thesis Writing</option>
              <option value="journal">Journal Publication</option>
              <option value="book">Book Chapters</option>
              <option value="other">Additional Research Services</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Message / Project Details *</label>
          <textarea
            id="message"
            required
            rows={5}
            placeholder="Tell us about your research requirements..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-blue-600 focus:bg-white transition-all duration-300 font-medium text-slate-900 resize-none"
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-black rounded-2xl shadow-xl shadow-blue-600/20 active:scale-95 transition-all flex items-center justify-center gap-3 border-none group"
        >
          {isSubmitting ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <>
              Submit Your Request
              <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </Button>
        
        <p className="text-center text-sm text-slate-400 font-medium">
          * Your information is handled with strict confidentiality and academic integrity.
        </p>
      </form>
    </motion.div>
  )
}
