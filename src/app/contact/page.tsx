import React from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Container } from '@/components/common/container'
import { SubpageHero } from '@/components/sections/subpage-hero'
import { ContactForm } from '@/components/sections/contact/contact-form'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function ContactPage() {
  return (
    <MainLayout>
      <SubpageHero 
        accent="Get in Touch"
        title="We're Here to Help"
        subtitle="Let's make your research publication-ready. From writing to submission, we’re with you every step of the way."
      />

      <section className="py-24 bg-white relative overflow-hidden">
        <Container>
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Contact Information */}
            <div className="w-full lg:w-1/3 space-y-12">
              <div>
                <h2 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">Contact</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Email Us</p>
                      <a href="mailto:sony.032r@gmail.com" className="text-slate-600 hover:text-blue-600 transition-colors">sony.032r@gmail.com</a>
                      <br />
                      <a href="mailto:kavisony0802@gmail.com" className="text-slate-600 hover:text-blue-600 transition-colors">kavisony0802@gmail.com</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Call / WhatsApp</p>
                      <a href="tel:+919952345934" className="text-slate-600 hover:text-blue-600 transition-colors">+91 99523 45934</a>
                      <p className="text-xs text-slate-400 mt-1">(Available Mon–Sat, 9:00 AM – 7:00 PM IST)</p>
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

              {/* Confidentiality Guarantee */}
              <div className="p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600 opacity-20 blur-2xl -translate-y-12 translate-x-12" />
                <h3 className="text-xl font-bold mb-4 relative z-10 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                  Confidentiality Guarantee
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed relative z-10">
                  Your privacy is important to us. All communications, documents, and project details are handled with strict confidentiality and academic integrity.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="w-full lg:w-2/3">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </MainLayout>
  )
}
