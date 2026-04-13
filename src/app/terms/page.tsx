'use client'

import React from 'react'
import { Container } from '@/components/common/container'
import { MainLayout } from '@/components/layout/main-layout'
import { motion } from 'framer-motion'
import { 
  FileText, 
  Layers, 
  UserCheck, 
  Copyright, 
  EyeOff, 
  CreditCard, 
  FileCheck, 
  ShieldAlert, 
  History, 
  Contact,
  Mail
} from 'lucide-react'

const termsSections = [
  {
    id: 1,
    title: "Scope of Services",
    icon: <Layers className="w-6 h-6" />,
    content: (
      <>
        <p className="text-slate-600 mb-4 text-sm leading-relaxed">
          The Research Partner provides academic consultancy, research writing support, and publication assistance.
        </p>
        <div className="bg-red-50/80 border border-red-100/50 p-4 rounded-2xl flex gap-4 shadow-sm text-sm">
          <p className="text-red-900 leading-relaxed font-medium">
            We do <strong className="text-red-700 font-extrabold">not</strong> create, sell, or promote ghostwritten academic work intended for unethical use. All services provided are for <strong className="text-slate-900 border-b border-red-400">educational and reference purposes</strong> only.
          </p>
        </div>
      </>
    )
  },
  {
    id: 2,
    title: "Service Use",
    icon: <UserCheck className="w-6 h-6" />,
    content: (
      <>
        <p className="mb-4 text-slate-600 text-sm">Clients are expected to:</p>
        <ul className="space-y-3">
          {[
            "Provide accurate project details and requirements.",
            "Use our deliverables responsibly and ethically.",
            "Refrain from reselling or redistributing our content without permission."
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
    id: 3,
    title: "Intellectual Property",
    icon: <Copyright className="w-6 h-6" />,
    content: (
      <>
        <p className="text-slate-600 leading-relaxed text-sm mb-3">
          All materials, content, and resources on our website are the intellectual property of <strong className="text-slate-900">The Research Partner</strong>.
        </p>
        <p className="text-slate-600 leading-relaxed text-sm">
          Reproduction or redistribution of any part of our content without written consent is strictly prohibited.
        </p>
      </>
    )
  },
  {
    id: 4,
    title: "Confidentiality",
    icon: <EyeOff className="w-6 h-6" />,
    content: (
      <>
        <p className="text-slate-600 leading-relaxed text-sm mb-3">
          All client documents, data, and communication are treated with <strong className="text-slate-900">strict confidentiality</strong>.
        </p>
        <p className="text-slate-600 leading-relaxed text-sm">
          We will not disclose, share, or publish any part of your research without your explicit consent.
        </p>
      </>
    )
  },
  {
    id: 5,
    title: "Payment & Delivery",
    icon: <CreditCard className="w-6 h-6" />,
    content: (
      <ul className="space-y-3">
        {[
          "Services commence only after payment confirmation.",
          "Delivery timelines are provided in advance and depend on project complexity.",
          "Final deliverables are shared electronically (via email or secure cloud link)."
        ].map((item, i) => (
          <li key={i} className="flex items-start text-sm text-slate-600">
            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3 shrink-0 mt-1.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )
  },
  {
    id: 6,
    title: "Plagiarism & Authenticity",
    icon: <FileCheck className="w-6 h-6" />,
    content: (
      <>
        <p className="text-slate-600 leading-relaxed text-sm mb-3">
          All work is verified for originality using industry-standard plagiarism-check tools (e.g., Turnitin).
        </p>
        <div className="inline-flex bg-green-50 text-green-800 font-medium px-4 py-3 rounded-xl border border-green-100 text-sm items-center gap-3">
          We guarantee 100% plagiarism-free work aligned with strict academic integrity standards.
        </div>
      </>
    )
  },
  {
    id: 7,
    title: "Limitation of Liability",
    icon: <ShieldAlert className="w-6 h-6" />,
    content: (
      <>
        <p className="mb-4 text-slate-600 text-sm">While we strive for accuracy and reliability, <strong className="text-slate-900">The Research Partner</strong> shall not be held liable for:</p>
        <ul className="space-y-3">
          {[
            "Rejections or modifications made by academic institutions or publishers.",
            "Delays due to incomplete client input or external factors.",
            "Any misuse of materials by clients beyond the agreed scope."
          ].map((item, i) => (
            <li key={i} className="flex items-start text-sm text-slate-600">
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full mr-3 shrink-0 mt-1.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </>
    )
  },
  {
    id: 8,
    title: "Changes to Terms",
    icon: <History className="w-6 h-6" />,
    content: (
      <p className="text-slate-600 leading-relaxed text-sm">
        We reserve the right to update or modify these Terms & Conditions without prior notice. Updates will be actively reflected on this page.
      </p>
    )
  }
]

export default function TermsConditionsPage() {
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
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-[9px] font-black tracking-widest text-blue-700 uppercase">
                Legal & Compliance
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4"
            >
              Terms & <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">Conditions</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base text-slate-600 font-medium max-w-xl mx-auto"
            >
               Welcome to <span className="text-slate-900 font-bold">The Research Partner</span>. By using our website and services, you agree to these legal terms.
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
                {termsSections.map((section, idx) => (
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
                  
                  <h3 className="text-2xl font-bold mb-3">9. Contact</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    For any questions, clarifications, or support regarding these terms of service, please email our team directly.
                  </p>
                </div>

                <div className="space-y-4 shrink-0 mt-4 md:mt-0">
                  <a href="mailto:researchpartner27@gmail.com" className="flex items-center p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group w-full sm:w-auto sm:pr-6">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mr-4 shrink-0 text-slate-400 group-hover:text-amber-400 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Email Support</p>
                      <p className="text-sm font-bold">researchpartner27@gmail.com</p>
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
