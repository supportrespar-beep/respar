import React from 'react'
import Link from 'next/link'
import { MainLayout } from '@/components/layout/main-layout'
import { ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Research Hub | Research Partner',
  description: 'Explore our curated collection of academic guides and research links.'
}

export default function ResearchHubPage() {
  return (
    <MainLayout>
      <section className="bg-white min-h-screen py-24 px-4 font-sans text-black">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <Link href="/" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-black mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-black text-black border-b-4 border-black inline-block pb-2 mb-6">
              Research Hub
            </h1>
            <p className="text-xl text-gray-700">
              Explore our curated collection of academic guides and research links.
            </p>
          </div>

          <ul className="space-y-12">
            <li>
              <Link href="/research-hub/scopus-indexing" className="group block">
                <h2 className="text-2xl font-bold text-black group-hover:text-rp-blue-600 transition-colors mb-2">
                  → The Strategic Pathway to Scopus-Indexed Publication
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">
                  A comprehensive guide on how to prepare your manuscript for high-impact journals, focusing on methodology and ethics.
                </p>
              </Link>
            </li>
            <li>
              <Link href="/research-hub/thesis-structuring" className="group block">
                <h2 className="text-2xl font-bold text-black group-hover:text-rp-blue-600 transition-colors mb-2">
                  → Structuring Your Doctoral Thesis for Academic Excellence
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">
                  Learn the standard five-chapter model and the role of logic and flow in presenting a groundbreaking PhD thesis.
                </p>
              </Link>
            </li>
            <li>
              <a href="#" target="_blank" rel="nofollow" className="group block">
                <h2 className="text-2xl font-bold text-black group-hover:text-rp-blue-600 transition-colors mb-2">
                  → External Resource: Advanced Economics Notes
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">
                  Verified external materials for PhD scholars. (Please check original copyrights before citing).
                </p>
              </a>
            </li>
          </ul>

          <div className="mt-24 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-400">
              Copyright Notice: The resources provided here are for private study and research purposes. Respar.in does not claim ownership of external linked content. Please ensure proper citation of all authors to maintain academic integrity.
            </p>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
