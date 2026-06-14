import React from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Container } from '@/components/common/container'
import { SubpageHero } from '@/components/sections/subpage-hero'
import { Mail, Phone, MapPin } from 'lucide-react'
import Image from 'next/image'

export default function ContactPage() {
  return (
    <MainLayout>
      <SubpageHero 
        accent="Get in Touch"
        title="We're Here to Help"
        subtitle="Let's make your research publication-ready. From writing to submission, we’re with you every step of the way."
      />

      <section className="py-12 lg:py-16 bg-white relative overflow-hidden">
        <Container>
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Contact Information */}
            <div className="w-full lg:w-1/3 space-y-10">
              <div>
                <h2 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">Contact</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Email Us</p>
                      <a href="mailto:support.respar@gmail.com" className="text-slate-600 hover:text-blue-600 transition-colors">support.respar@gmail.com</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Call / WhatsApp</p>
                      <a href="tel:+917358345934" className="text-slate-600 hover:text-emerald-600 transition-colors">+91 73583 45934</a>
                      <p className="text-xs text-slate-400 mt-1">(Available Mon–Sat, 9:00 AM – 7:00 PM IST)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Instagram</p>
                      <a href="https://instagram.com/RESEARCH__PARTNERS" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-pink-600 transition-colors">@RESEARCH__PARTNERS</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                        <path d="M21.582 6.186a2.616 2.616 0 0 0-1.846-1.846C18.106 4 12 4 12 4s-6.106 0-7.736.34a2.616 2.616 0 0 0-1.846 1.846C2 7.816 2 12 2 12s0 4.184.34 5.814a2.616 2.616 0 0 0 1.846 1.846C5.894 20 12 20 12 20s6.106 0 7.736-.34a2.616 2.616 0 0 0 1.846-1.846C22 16.184 22 12 22 12s0-4.184-.418-5.814zM9.912 15.115V8.885L15.347 12l-5.435 3.115z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">YouTube</p>
                      <a href="https://www.youtube.com/@researchpartner771" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-red-600 transition-colors">@researchpartner771</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Office Location</p>
                      <p className="text-slate-600">Karaikudi, Tamil Nadu, India</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column Area */}
            <div className="w-full lg:w-2/3 flex flex-col gap-6">
              
              {/* Direct WhatsApp Contact Area */}
              <div className="w-full bg-white/60 backdrop-blur-xl border border-slate-100 rounded-[2.5rem] shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] p-8 md:p-10 text-center relative overflow-hidden group flex flex-col justify-center items-center">
                <div className="absolute -top-24 -right-24 w-40 h-40 bg-emerald-100 rounded-full blur-3xl opacity-50 transition-transform duration-700 group-hover:scale-150" />
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-100 rounded-full blur-3xl opacity-50 transition-transform duration-700 group-hover:scale-150" />
                
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-20 h-20 bg-emerald-500 rounded-[1.5rem] flex items-center justify-center mb-6 shadow-[0_10px_20px_-5px_rgba(16,185,129,0.4)] transform transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105">
                    <svg viewBox="0 0 24 24" fill="white" className="w-10 h-10">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                    </svg>
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-black mb-3 tracking-tight text-slate-900">Let's chat directly!</h3>
                  <p className="text-slate-500 text-base mb-8 max-w-sm mx-auto leading-relaxed">
                    Skip the forms. Connect with our academic experts instantly on WhatsApp for consultation and support.
                  </p>
                  
                  <a 
                    href="https://wa.me/917358345934" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-emerald-500 text-white rounded-2xl font-bold text-base hover:bg-emerald-600 transition-all shadow-[0_10px_20px_-10px_rgba(16,185,129,0.5)] hover:shadow-[0_15px_30px_-10px_rgba(16,185,129,0.6)] transform hover:-translate-y-1 border-0 outline-none focus:outline-none focus:ring-4 focus:ring-emerald-500/30"
                  >
                    <span>Start WhatsApp Chat</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                  
                  <p className="mt-6 text-xs text-slate-400 font-medium px-4">
                    * We reply within minutes during business hours.
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {/* Instagram Card */}
                <a 
                  href="https://instagram.com/RESEARCH__PARTNERS" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full p-8 rounded-[2.5rem] bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white relative overflow-hidden flex flex-col justify-between group hover:-translate-y-1 transition-transform shadow-lg"
                >
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md mb-6 border border-white/20">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-1">Follow Us on Instagram</h3>
                    <p className="text-white/80 text-sm">@RESEARCH__PARTNERS</p>
                  </div>
                </a>

                {/* Confidentiality Guarantee */}
                <div className="w-full p-8 rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden flex flex-col justify-between shadow-lg">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 opacity-20 blur-2xl -translate-y-8 translate-x-8" />
                  <div className="relative z-10 mb-4">
                    <h3 className="text-lg font-bold flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                      Confidentiality
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Your privacy is important. All project details are handled with strict confidentiality.
                    </p>
                  </div>
                  <div className="relative z-10 w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/10 mt-auto">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-blue-400">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </Container>
      </section>
    </MainLayout>
  )
}
