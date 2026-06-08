'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Loader2, Send } from 'lucide-react'

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.761.46 3.473 1.334 4.978L2 22l5.176-1.358c1.446.787 3.076 1.202 4.83 1.202 5.506 0 9.994-4.482 9.994-9.988 0-2.659-1.035-5.158-2.915-7.039C17.18 3.035 14.685 2 12.012 2zm6.273 13.916c-.258.73-1.492 1.43-2.072 1.503-.497.06-1.147.104-3.32-.796-2.78-1.15-4.57-3.98-4.707-4.167-.14-.187-1.127-1.503-1.127-2.868 0-1.365.71-2.034.966-2.302.257-.268.563-.335.75-.335.188 0 .376.002.538.01.17.008.397-.064.623.486.23.562.788 1.928.857 2.066.068.14.113.303.022.485-.09.182-.136.294-.272.455-.136.16-.286.358-.409.48-.136.136-.279.285-.12.56.16.273.71 1.173 1.523 1.895.812.723 1.496.945 1.768 1.08.272.136.43.114.59-.068.16-.182.68-.79 1.815-1.488.22-.128.43-.178.694-.078.263.1.1.263 1.503.962.336.167.56.248.65.39.09.14.09.81-.168 1.54z"/>
  </svg>
)

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const phone = (formData.get('phone') as string) || 'Not provided'
    const serviceVal = formData.get('service') as string
    const message = formData.get('message') as string

    const serviceMap: Record<string, string> = {
      thesis: 'Thesis Writing',
      journal: 'Journal Publication',
      book: 'Book Chapters',
      other: 'Additional Research Services'
    }
    const serviceName = serviceMap[serviceVal] || serviceVal

    const textMessage = `Hello Research Partner,\n\nI would like to submit an enquiry:\n• Name: ${name}\n• Email: ${email}\n• Phone/WhatsApp: ${phone}\n• Service: ${serviceName}\n• Message: ${message}`

    const whatsappUrl = `https://wa.me/919952345934?text=${encodeURIComponent(textMessage)}`

    window.open(whatsappUrl, '_blank')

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
              name="name"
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
              name="email"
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
              name="phone"
              type="tel"
              placeholder="Enter your phone / WhatsApp number"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-blue-600 focus:bg-white transition-all duration-300 font-medium text-slate-900"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="service" className="text-sm font-bold text-slate-900 uppercase tracking-widest pl-1">Service Interested In</label>
            <select
              id="service"
              name="service"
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
            name="message"
            required
            rows={5}
            placeholder="Tell us about your research requirements..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-blue-600 focus:bg-white transition-all duration-300 font-medium text-slate-900 resize-none"
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6 text-lg font-black rounded-2xl shadow-xl shadow-emerald-600/20 active:scale-95 transition-all flex items-center justify-center gap-3 border-none group"
        >
          {isSubmitting ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <>
              <WhatsAppIcon className="w-6 h-6 shrink-0" />
              Submit Request via WhatsApp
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
