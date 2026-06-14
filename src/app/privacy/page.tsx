'use client'

import React from 'react'
import { Container } from '@/components/common/container'
import { MainLayout } from '@/components/layout/main-layout'
import { motion } from 'framer-motion'
import { 
  ShieldCheck, 
  Database, 
  Settings, 
  Lock, 
  Cookie, 
  ExternalLink, 
  Scale, 
  History, 
  Contact,
  Mail,
  Phone
} from 'lucide-react'

const privacySections = [
  {
    id: 1,
    title: "Information We Collect",
    icon: <Database className="w-6 h-6" />,
    content: (
      <>
        <p className="mb-4 text-slate-600">We may collect the following types of information when you interact with our platform:</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-900 text-sm mb-1">Personal Details</h4>
            <p className="text-xs text-slate-500">Name, email, and phone number when filling out forms.</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <h4 className="font-bold text-slate-900 text-sm mb-1">Research Details</h4>
            <p className="text-xs text-slate-500">Topic, subject area, or technical requirements you provide.</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 sm:col-span-2">
            <h4 className="font-bold text-slate-900 text-sm mb-1">Technical Analytics</h4>
            <p className="text-xs text-slate-500">Non-personal information like browser type, device profiles, and website usage patterns.</p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 2,
    title: "How We Use Your Information",
    icon: <Settings className="w-6 h-6" />,
    content: (
      <>
        <ul className="space-y-3 mb-6">
          {[
            "Respond to your inquiries and provide requested services.",
            "Process quotations, consultations, or secured payments.",
            "Communicate proactive updates about your project.",
            "Improve our website infrastructure and user experience."
          ].map((item, i) => (
            <li key={i} className="flex items-start text-sm text-slate-600">
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3 shrink-0 mt-2" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="bg-blue-50/80 border border-blue-100/50 p-4 rounded-2xl flex items-center gap-4 shadow-sm">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-xl shrink-0"><ShieldCheck className="w-5 h-5"/></div>
          <p className="text-sm text-blue-900 font-medium">We <strong className="text-blue-700 font-black">never sell, rent, or trade</strong> your information to third parties.</p>
        </div>
      </>
    )
  },
  {
    id: 3,
    title: "Data Security",
    icon: <Lock className="w-6 h-6" />,
    content: (
      <p className="text-slate-600 leading-relaxed text-sm">
        We follow stringent digital and organizational measures to protect your information from unauthorized access, loss, or misuse. Access to personal data is heavily encrypted and strictly restricted to authorized core team members only.
      </p>
    )
  },
  {
    id: 4,
    title: "Cookies Policy",
    icon: <Cookie className="w-6 h-6" />,
    content: (
      <p className="text-slate-600 leading-relaxed text-sm">
        Our architecture relies on minimal cookies to improve core functionality and safely analyze traffic. You can actively disable cookies in your browser settings; however, certain interactive platform features may not function with optimal performance.
      </p>
    )
  },
  {
    id: 5,
    title: "Third-Party Links",
    icon: <ExternalLink className="w-6 h-6" />,
    content: (
      <p className="text-slate-600 leading-relaxed text-sm">
        For academic enrichment, our website may include external links to reputed academic resources or integrated third-party tools. We exclusively operate our core platform and are not responsible for the independent privacy practices of external domains.
      </p>
    )
  },
  {
    id: 6,
    title: "Your Data Rights",
    icon: <Scale className="w-6 h-6" />,
    content: (
      <div>
        <p className="text-slate-600 mb-4 text-sm">
          You maintain full sovereignty over your data. You may request access, correction, or permanent deletion of your personal information at any time.
        </p>
        <a href="mailto:support.respar@gmail.com" className="inline-flex items-center gap-2 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-slate-700 hover:text-blue-700 px-4 py-2 rounded-xl text-sm font-bold transition-all group">
          <Mail className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
          support.respar@gmail.com
        </a>
      </div>
    )
  },
  {
    id: 7,
    title: "Policy Updates",
    icon: <History className="w-6 h-6" />,
    content: (
      <p className="text-slate-600 leading-relaxed text-sm">
        We regularly audit and may update this Privacy Policy periodically to reflect emerging regulatory standards. All critical updates will be published simultaneously on this centralized portal.
      </p>
    )
  }
]

export default function PrivacyPolicyPage() {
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
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span className="text-[9px] font-black tracking-widest text-blue-700 uppercase">
              Data & Security
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4"
          >
            Privacy <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">Policy</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-base text-slate-600 font-medium max-w-xl mx-auto"
          >
             At <span className="text-slate-900 font-bold">The Research Partner</span>, we rigorously safeguard your academic pursuits and personal data globally.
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
              {privacySections.map((section, idx) => (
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
                
                <h3 className="text-2xl font-bold mb-3">8. Have Questions?</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Our compliance team is entirely dedicated to ensuring your trust. If you have any inquiries regarding data usage, privacy rights, or this policy, please reach out directly.
                </p>
              </div>

              <div className="space-y-4 shrink-0 mt-4 md:mt-0">
                <a href="mailto:support.respar@gmail.com" className="flex items-center p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group w-full sm:w-auto sm:pr-6">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mr-4 shrink-0 text-slate-400 group-hover:text-amber-400 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Email Support</p>
                    <p className="text-sm font-bold">support.respar@gmail.com</p>
                  </div>
                </a>
                
                <a href="tel:+917358345934" className="flex items-center p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group w-full sm:w-auto sm:pr-6">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mr-4 shrink-0 text-slate-400 group-hover:text-amber-400 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Direct Hotline</p>
                    <p className="text-sm font-bold">+91 73583 45934</p>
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
