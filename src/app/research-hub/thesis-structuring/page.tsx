import React from 'react'
import Link from 'next/link'
import { MainLayout } from '@/components/layout/main-layout'
import { ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Structuring Your Doctoral Thesis for Academic Excellence | Research Hub',
  description: 'Effective Thesis Structuring for PhD Scholars.'
}

export default function ThesisStructuringArticle() {
  return (
    <MainLayout>
      <section className="bg-white min-h-screen py-24 px-4 font-sans text-black">
        <div className="max-w-3xl mx-auto">
          <Link href="/research-hub" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-black mb-12 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Research Hub
          </Link>

          <article className="prose prose-lg max-w-none prose-headings:font-black prose-headings:text-black prose-p:text-gray-700 prose-p:leading-relaxed">
            <div className="mb-12">
              <span className="text-sm font-bold uppercase tracking-widest text-[#002966] mb-4 block">
                Thesis Writing | Academic Resources
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-black leading-tight mb-6">
                Structuring Your Doctoral Thesis for Academic Excellence
              </h1>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">Introduction</h2>
                <p>
                  A PhD thesis is likely the most significant document a scholar will ever produce. While the research itself is the &quot;heart&quot; of the work, the &quot;structure&quot; is the skeleton that holds it together. A poorly structured thesis can obscure even the most groundbreaking findings.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">The Standard Five-Chapter Model</h2>
                
                <h3 className="text-xl font-bold mt-6 mb-3">Chapter I: Introduction:</h3>
                <p>
                  Clearly define the research problem, objectives, and the significance of the study. This sets the stage for the reader.
                </p>

                <h3 className="text-xl font-bold mt-6 mb-3">Chapter II: Literature Review:</h3>
                <p>
                  This is not just a summary of books; it is a critical analysis that identifies the &quot;Gap&quot; in existing knowledge that your research intends to fill.
                </p>

                <h3 className="text-xl font-bold mt-6 mb-3">Chapter III: Research Methodology:</h3>
                <p>
                  Detail your research design, population, sampling techniques, and the tools used for data collection.
                </p>

                <h3 className="text-xl font-bold mt-6 mb-3">Chapter IV: Data Analysis & Interpretation:</h3>
                <p>
                  Present your findings using clear tables, charts, and logical narrative. This is where your research converts data into knowledge.
                </p>

                <h3 className="text-xl font-bold mt-6 mb-3">Chapter V: Conclusion & Recommendations:</h3>
                <p>
                  Summarize your findings and suggest how they can be applied in real-world scenarios or future research.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">The Role of Logic & Flow</h2>
                <p>
                  Each chapter must transition logically into the next. Use &quot;Signposting&quot;—short sentences at the end of each section that explain what the next section will cover. This keeps the reader engaged and ensures your argument remains &quot;neat&quot; and easy to follow.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">Conclusion</h2>
                <p>
                  A well-structured thesis is the hallmark of a disciplined researcher. By following a logical flow and maintaining a consistent academic tone, you demonstrate your mastery over the subject matter.
                </p>
              </div>

              <div className="mt-12 p-8 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="font-bold text-xl mb-4">Struggling with your chapters?</p>
                <p className="mb-6">Contact Respar.in for professional thesis formatting and structural guidance.</p>
                <Link href="/#footer" className="inline-block bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
          </article>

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
