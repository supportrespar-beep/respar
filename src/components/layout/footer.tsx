'use client'

import React from 'react'
import { ResearchLogo } from './research-logo'
import { footerContent } from '@/data/content'
import { Container } from '@/components/common/container'
import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#002966] text-white pt-20 pb-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & Description */}
          <div className="lg:col-span-1">
            <div className="bg-white p-2 inline-block rounded-xl mb-8 shadow-2xl">
              <ResearchLogo size="sm" />
            </div>
            <p className="text-blue-100/80 text-sm leading-relaxed mb-8 max-w-xs">
              {footerContent.contact.description}
            </p>
            <div className="flex space-x-5">
              {/* Optional Social Icons */}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-xl font-bold mb-8 tracking-tight border-l-4 border-orange-500 pl-4">
              {footerContent.company.title}
            </h3>
            <ul className="space-y-4">
              {footerContent.company.links.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-blue-100/70 hover:text-white transition-all hover:translate-x-1 inline-block text-sm font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-xl font-bold mb-8 tracking-tight border-l-4 border-orange-500 pl-4">
              {footerContent.support.title}
            </h3>
            <ul className="space-y-4">
              {footerContent.support.links.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-blue-100/70 hover:text-white transition-all hover:translate-x-1 inline-block text-sm font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xl font-bold mb-8 tracking-tight border-l-4 border-orange-500 pl-4">
              GET IN TOUCH
            </h3>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0" />
                <span className="text-blue-100/80 leading-relaxed">
                  {footerContent.contact.address}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                <a href={`mailto:${footerContent.contact.email}`} className="text-blue-100/80 hover:text-white transition-colors">
                  {footerContent.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs tracking-wide">
          <p className="text-blue-100/40 mb-4 md:mb-0 uppercase">
            Copyright © {new Date().getFullYear()} - respar.in - All rights reserved
          </p>
          <div className="flex space-x-8 text-blue-100/40 uppercase">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}


