import { useEffect, useRef, useState } from 'react'
import { heroName, heroProfile, heroWords, heroTagline } from '../constants'

const GHOST_LINES = ['BACKEND SYSTEMS', '& PRODUCT ARCH']

export default function Hero() {
    const [index, setIndex] = useState(0)
    const sectionRef = useRef<HTMLElement>(null)
    const ghostRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const interval = setInterval(() => {
        setIndex(prev => (prev + 1) % heroWords.length)
        }, 2000)
        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        const section = sectionRef.current
        const ghost = ghostRef.current
        if (!section || !ghost) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

        let raf = 0
        const onMove = (e: MouseEvent) => {
            const rect = section.getBoundingClientRect()
            const dx = (e.clientX - rect.left) / rect.width - 0.5
            const dy = (e.clientY - rect.top) / rect.height - 0.5
            cancelAnimationFrame(raf)
            raf = requestAnimationFrame(() => {
                ghost.style.transform = `translate(${dx * -28}px, ${dy * -18}px)`
            })
        }
        section.addEventListener('mousemove', onMove)
        return () => {
            section.removeEventListener('mousemove', onMove)
            cancelAnimationFrame(raf)
        }
    }, [])

    return (
        <section ref={sectionRef} style={{
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: 'var(--space-lg) var(--space-md)',
            gap: '10px',
        }}>

        <div ref={ghostRef} aria-hidden style={{
            position: 'absolute',
            zIndex: -1,
            top: '8%',
            left: 0,
            right: 0,
            fontFamily: 'var(--font-main)',
            fontWeight: 800,
            fontSize: 'clamp(44px, 13vw, 148px)',
            lineHeight: 1.02,
            whiteSpace: 'nowrap',
            userSelect: 'none',
            pointerEvents: 'none',
            color: 'transparent',
            WebkitTextStroke: '1.5px var(--line)',
            opacity: 0.55,
        }}>
            {GHOST_LINES.map(line => <div key={line}>{line}</div>)}
        </div>

        <div
            className="hero-rise"
            style={{ animationDelay: '0.1s', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginTop: 'var(--space-xl)' }}
        >
            
        <img
            src={heroProfile}
            alt={heroName}
            style={{
                marginTop: 'var(--space-xl)',
                width: '70px',
                height: '70px',
                borderRadius: '5px',
                objectFit: 'cover',
            }}
        />

        <h1 style={{
            marginTop: 'var(--space-xl)',
            fontFamily: 'var(--font-main)',
            fontSize: 'var(--text-xl)',
            fontWeight: '700',
            letterSpacing: '-0.05em',
            color: 'var(--text)',
        }}>
            {heroName}
        </h1>

        </div>

        <p
            key={heroWords[index]}
            style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-md)',
                color: 'var(--accent)',
                animation: 'wordIn 0.5s ease forwards',
            }}
        >
            {heroWords[index]}
        </p>

        <p
            className="hero-rise"
            style={{
                animationDelay: '0.35s',
                marginTop: 'var(--space-sm)',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--text)',
            }}
        >
            Backend Systems · Product Architecture · Co-founder @ Skalar Solutions
        </p>

        <div className="hero-rise" style={{ animationDelay: '0.5s' }}>
        <a href="#about" style={{
            fontFamily: 'var(--font-body)',
            marginTop: 'var(--space-xl)',
            display: 'inline-block',
            fontSize: 'var(--text-sm)',
            color: 'var(--text)',
            animation: 'breathe 4s infinite',
        }}>
            Scroll Down ↓
        </a>
        </div>

        <div
            className="hero-rise"
            style={{
                animationDelay: '0.6s',
                marginTop: 'var(--space-xl)',
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-md)',
                color: 'var(--text)',
                maxWidth: '620px',
                marginBottom: 'var(--space-lg)',
            }}
        >
            {heroTagline}
        </div>

    </section>
  )
}