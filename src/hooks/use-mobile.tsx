import { useState, useEffect } from 'react'

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia(query).matches
    }
    return false
  })

  useEffect(() => {
    const media = window.matchMedia(query)
    const listener = () => setMatches(media.matches)
    
    media.addEventListener('change', listener)
    
    return () => media.removeEventListener('change', listener)
  }, [query])

  return matches
}

export function useMobile() {
  return useMediaQuery('(max-width: 768px)')
}

export function useTablet() {
  return useMediaQuery('(min-width: 769px) and (max-width: 1024px)')
}

export function useDesktop() {
  return useMediaQuery('(min-width: 1025px)')
}
