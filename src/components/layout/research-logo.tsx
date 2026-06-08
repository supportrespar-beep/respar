import React from 'react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface ResearchLogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

import Image from 'next/image'

export function ResearchLogo({ className, size = 'md' }: ResearchLogoProps) {
  const imageSizes = {
    sm: { w: 180, h: 72 },
    md: { w: 220, h: 88 },
    lg: { w: 300, h: 120 }
  }

  return (
    <Link href="/" className={cn("flex items-center group", className)}>
      <Image 
        src="/assets/logo.png" 
        alt="Research Partner Logo" 
        width={imageSizes[size].w} 
        height={imageSizes[size].h} 
        className="object-contain"
      />
    </Link>
  )
}

