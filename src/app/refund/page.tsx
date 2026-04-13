'use client'

import React from 'react'
import { Container } from '@/components/common/container'
import { MainLayout } from '@/components/layout/main-layout'
import { motion } from 'framer-motion'
import { 
  PlayCircle, 
  Clock, 
  RefreshCcw, 
  BadgeDollarSign, 
  Send, 
  CheckCircle, 
  Contact,
  Mail,
  Phone,
  RefreshCw
} from 'lucide-react'

const refundSections = [
  {
    id: 1,
    title: "Project Initiation",
    icon: <PlayCircle className="w-6 h-6" />,
    content: (
      <>
        <p className="text-slate-600 mb-4 text-sm leading-relaxed">
          Work begins only after:
        </p>
        <ul className="space-y-3">
          {[
            "Client confirmation of service scope.",
            "Advance payment as per agreed quotation."
          ].map((item, i) => (
            <li key={i} className="flex items-start text-sm text-slate-600">
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3 shrink-0 mt-1.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </>
    )
  },
  {
    id: 2,
    title: "Delivery Timelines",
    icon: <Clock className="w-6 h-6" />,
    content: (
      <>
        <p className="mb-4 text-slate-600 text-sm">Each project&apos;s delivery time varies depending on:</p>
        <ul className="space-y-3 mb-6">
          {[
            "Research complexity",
            "Word count / chapter length",
            "Journal or university requirements"
          ].map((item, i) => (
            <li key={i} className="flex items-start text-sm text-slate-600">
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3 shrink-0 mt-1.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="bg-blue-50 border border-blue-100 px-5 py-3 rounded-2xl text-blue-900 font-medium text-sm inline-block">
          Estimated delivery timelines are <strong className="text-blue-700">always communicated in writing</strong> before project commencement.
        </div>
      </>
    )
  },
  {
    id: 3,
    title: "Revisions",
    icon: <RefreshCcw className="w-6 h-6" />,
    content: (
      <>
        <p className="text-slate-600 leading-relaxed text-sm mb-3">
          We provide <strong className="text-slate-900">one complimentary revision</strong> for each deliverable within <strong className="text-slate-900">7 days of delivery</strong>, if the revision request aligns with the original scope.
        </p>
        <p className="text-slate-600 leading-relaxed text-sm">
          Additional changes or new requirements may incur extra charges.
        </p>
      </>
    )
  },
  {
    id: 4,
    title: "Refund Policy",
    icon: <BadgeDollarSign className="w-6 h-6" />,
    content: (
      <>
        <p className="text-slate-600 leading-relaxed text-sm mb-4">
          Refunds are not applicable once the work has begun or been delivered.<br/>
          However, <strong className="text-slate-900">partial refunds</strong> may be considered in cases where:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Payment was made by error or duplication.",
            "The service could not be initiated due to unforeseen internal issues."
          ].map((item, i) => (
            <li key={i} className="flex items-start text-sm text-slate-600">
              <div className="w-1.5 h-1.5 bg-red-400 rounded-full mr-3 shrink-0 mt-1.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="bg-slate-50 border border-slate-200 px-5 py-3 rounded-xl text-slate-600 text-sm">
          Refund decisions are made at the discretion of <strong className="text-slate-900">The Research Partner management</strong>.
        </div>
      </>
    )
  },
  {
    id: 5,
    title: "Delivery Method",
    icon: <Send className="w-6 h-6" />,
    content: (
      <>
        <p className="mb-4 text-slate-600 text-sm">All completed work is shared via:</p>
        <ul className="space-y-3">
          {[
            "Email",
            "Secure cloud storage link (Google Drive / Dropbox)"
          ].map((item, i) => (
            <li key={i} className="flex items-start text-sm text-slate-600">
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3 shrink-0 mt-1.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </>
    )
  },
  {
    id: 6,
    title: "Quality Assurance",
    icon: <CheckCircle className="w-6 h-6" />,
    content: (
      <>
        <p className="text-slate-600 leading-relaxed text-sm mb-4">
          Before delivery, all work undergoes:
        </p>
        <ul className="space-y-3">
          {[
            "Plagiarism checks",
            "Formatting verification",
            "Quality review by senior researchers"
          ].map((item, i) => (
            <li key={i} className="flex items-start text-sm text-slate-600">
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3 shrink-0 mt-1.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </>
    )
  }
]

export default function RefundPolicyPage() {
  return (
    <MainLayout>
      <div className="pt-36 lg:pt-40 pb-20 bg-slate-50 min-h-screen relative overflow-hidden">
        {/* Dynamic Backgrounds */}
        <div className="absolute top-0 right-0 w-1/2 h-[500px] bg-blue-100/40 rounded-full blur-[120px] -z-10 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-40 left-0 w-1/2 h-[400px] bg-amber-50/60 rounded-full blur-[100px] -z-10 -translate-x-1/3" />

        <Container>
          {/* Page Header */}
          <div className="max-w-3xl mx-auto text-center mb-10 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center space-x-2 bg-blue-100/50 border border-blue-200/50 px-3 py-1.5 rounded-full mb-4"
            >
              <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-[9px] font-black tracking-widest text-blue-700 uppercase">
                Customer Satisfaction
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4"
            >
              Refund & Delivery <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">Policy</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base text-slate-600 font-medium max-w-xl mx-auto"
            >
               At <span className="text-slate-900 font-bold">The Research Partner</span>, we aim to maintain transparency and fairness in every transaction.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest"
            >
              Last Updated — October 2025
            </motion.div>
          </div>

          <div className="max-w-3xl mx-auto flex flex-col gap-6 relative">
            
            {/* Main Content Feed layout */}
            <div className="bg-white rounded-4xl border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.02)] overflow-hidden">
              <div className="divide-y divide-slate-100">
                {refundSections.map((section, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx }}
                    key={section.id} 
                    className="p-6 md:p-10 hover:bg-slate-50/50 transition-colors duration-300 group relative"
                  >
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm border border-blue-100/50">
                        {section.icon}
                      </div>
                      <h2 className="text-xl font-bold text-slate-900">{section.id}. {section.title}</h2>
                    </div>
                    
                    <div className="pl-0 sm:pl-16">
                      {section.content}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Contact Box (Integrated into single flow) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full bg-slate-900 rounded-4xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden mt-4"
            >
              {/* Background graphic */}
              <div className="absolute -top-20 -right-10 opacity-[0.05]">
                <Contact className="w-[300px] h-[300px]" />
              </div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="max-w-md">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600/20 rounded-2xl text-blue-400 mb-6 border border-blue-500/20">
                    <Contact className="w-6 h-6" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3">7. Contact for Refund or Support</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Our compliance team is entirely dedicated to ensuring your trust. If you have any inquiries regarding data usage, privacy rights, or this policy, please reach out directly.
                  </p>
                </div>

                <div className="space-y-4 shrink-0 mt-4 md:mt-0">
                  <a href="mailto:researchpartner27@gmail.com" className="flex items-center p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group w-full sm:w-auto sm:pr-6">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mr-4 shrink-0 text-slate-400 group-hover:text-amber-400 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Email Primary</p>
                      <p className="text-sm font-bold">researchpartner27@gmail.com</p>
                    </div>
                  </a>

                  <a href="mailto:vevekpdy@gmail.com" className="flex items-center p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group w-full sm:w-auto sm:pr-6">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mr-4 shrink-0 text-slate-400 group-hover:text-amber-400 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Email Secondary</p>
                      <p className="text-sm font-bold">vevekpdy@gmail.com</p>
                    </div>
                  </a>
                  
                  <a href="tel:+918825807575" className="flex items-center p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group w-full sm:w-auto sm:pr-6">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mr-4 shrink-0 text-slate-400 group-hover:text-amber-400 transition-colors">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Direct Hotline</p>
                      <p className="text-sm font-bold">+91 88258 07575</p>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>

          </div>
        </Container>
      </div>
    </MainLayout>
  )
}
