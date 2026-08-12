import { useEffect, useState } from 'react'
import { heroName, heroProfile, heroWords, heroTagline } from '../constants'

export default function Hero() {
    const [index, setIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
        setIndex(prev => (prev + 1) % heroWords.length)
        }, 2000)
        return () => clearInterval(interval)
    }, [])

    return (
        <section style={{
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: 'var(--space-lg) var(--space-md)',
            gap: '10px',
        }}>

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
                color: 'var(--text)',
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