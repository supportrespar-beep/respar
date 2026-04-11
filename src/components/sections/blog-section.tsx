'use client'

import React from 'react'
import { Container } from '@/components/common/container'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const posts = [
  {
    title: 'How to choose the right journal for your research paper?',
    excerpt: 'Selecting the perfect high-impact journal is critical for academic success. Learn the top factors to consider.',
    date: 'April 02, 2026',
    author: 'Admin',
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Top 10 PhD thesis drafting tips for 2025 scholars',
    excerpt: 'Writing your thesis can be daunting. We break down the process into actionable steps for PhD candidates.',
    date: 'March 28, 2026',
    author: 'Research Team',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Understanding ABDC and Scopus indexing standards',
    excerpt: 'A comprehensive guide on the requirements for papers to be indexed in top-tier academic databases.',
    date: 'March 20, 2026',
    author: 'Advisor',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=600'
  }
]

export function BlogSection() {
  return (
    <section id="blog" className="py-32 bg-[#F1F5F9]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl lg:text-3xl font-black text-primary mb-4 tracking-tight"
            >
              Academic Insights
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground"
            >
              Stay updated with the latest trends in research and publication.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/5 rounded-2xl px-10 py-7 font-black">
              View All Posts <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-4xl overflow-hidden shadow-2xl shadow-primary/5 flex flex-col h-full border border-primary/5"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image 
                  src={post.image} 
                  alt={post.title} 
                  width={600} 
                  height={400} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6 glass px-4 py-2 rounded-xl text-xs font-black text-primary uppercase tracking-widest">
                  Featured
                </div>
              </div>
              
              <div className="p-10 flex flex-col grow">
                <div className="flex items-center space-x-6 text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6">
                  <div className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {post.date}</div>
                  <div className="flex items-center"><User className="w-4 h-4 mr-2" /> {post.author}</div>
                </div>
                
                <h3 className="text-2xl font-black text-foreground mb-6 leading-tight group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-8 grow">
                  {post.excerpt}
                </p>

                <Link 
                  href="#"
                  className="inline-flex items-center text-primary font-black uppercase tracking-widest text-xs hover:gap-3 transition-all"
                >
                  Read More <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

import { Button } from '@/components/ui/button'
