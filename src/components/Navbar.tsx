// src/components/Navbar.tsx

import { useState } from 'react'
import { toggleTheme } from '../theme'

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)

const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
)

export default function Navbar() {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === 'dark'
  )

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: 'var(--glass-bg)',
      borderBottom: '1px solid var(--glass-border-soft)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 'var(--space-lg)',
      padding: '14px var(--space-lg)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      flexWrap: 'wrap',
    }}>
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
      <a href="https://skalarsolutions.com" target="_blank">Skalar Solutions</a>

      <button
        onClick={() => {
          toggleTheme()
          setDark(!dark)
        }}
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        style={{
          position: 'absolute',
          right: 'var(--space-lg)',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          border: '1px solid var(--glass-border-soft)',
          background: 'var(--glass-bg)',
          color: 'var(--text)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {dark ? <SunIcon /> : <MoonIcon />}
      </button>
    </nav>
  )
}