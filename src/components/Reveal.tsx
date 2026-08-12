// src/components/Reveal.tsx

import type { ReactNode } from 'react'
import { useInView } from '../useInView'

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`reveal ${inView ? 'is-in' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function SplitReveal({ text }: { text: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>()
  const words = text.split(' ')
  return (
    <span ref={ref} className={`split-line ${inView ? 'is-in' : ''}`}>
      {words.map((word, i) => (
        <span key={i} className="split-word" style={{ transitionDelay: `${i * 70}ms` }}>
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  )
}

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <span style={{
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      fontWeight: 600,
      letterSpacing: '0.24em',
      textTransform: 'uppercase',
      color: 'var(--accent)',
    }}>
      {children}
    </span>
  )
}