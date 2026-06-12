// Ambient floating gold particles — atmospheric background
import { useEffect, useRef } from 'react'

export default function AmbientParticles() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const count = 18
    const particles = []

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      p.style.left          = `${Math.random() * 100}vw`
      p.style.bottom        = `-10px`
      p.style.width         = `${1 + Math.random() * 3}px`
      p.style.height        = p.style.width
      p.style.opacity       = `${0.05 + Math.random() * 0.15}`
      p.style.animationDuration  = `${12 + Math.random() * 20}s`
      p.style.animationDelay     = `${Math.random() * 15}s`
      container.appendChild(p)
      particles.push(p)
    }

    return () => particles.forEach(p => p.remove())
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  )
}
