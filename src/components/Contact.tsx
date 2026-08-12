// src/components/Contact.tsx

import { contactEmail, socials } from '../constants'
import { Kicker, Reveal, SplitReveal } from './Reveal'

export default function Contact() {
  return (
    <section id="contact" style={{
      borderTop: '1px solid var(--line)',
      padding: 'var(--space-xl) var(--space-md)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-lg)',
      textAlign: 'center',
    }}>

      <Reveal>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--space-sm)',
      }}>
        <Kicker>04 — reach out</Kicker>

        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-sm)',
          color: 'var(--dim)',
        }}>
          still reading?
        </span>

        <h2 style={{
          fontFamily: 'var(--font-main)',
          fontSize: 'var(--text-lg)',
          fontWeight: '700',
          letterSpacing: '-0.05em',
          color: 'var(--text)',
        }}>
          <SplitReveal text="let's figure something out together." />
        </h2>
      </div>
      </Reveal>

      <Reveal delay={120}>
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--text-md)',
        color: 'var(--text)',
        lineHeight: '1.8',
        maxWidth: '480px',
      }}>
        I'm always open to discussing new opportunities, collaborations, and ambitious projects. anything.
      </p>
      </Reveal>

      <Reveal delay={200}>
      <div style={{
        display: 'flex',
        gap: 'var(--space-lg)',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
      }}>
        {socials.map(s => (
          <a key={s.name} href={s.href} target="_blank" rel="noreferrer" style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-sm)',
            color: 'var(--text)',
            textDecoration: 'underline',
            textUnderlineOffset: '4px',
          }}>
            {s.name}
          </a>
        ))}
      </div>
      </Reveal>

      <Reveal delay={260}>
      <a
        href={`mailto:${contactEmail}`}
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-sm)',
          color: 'var(--text)',
          textDecoration: 'underline',
          textUnderlineOffset: '4px',
        }}
      >
        contact me →
      </a>
      </Reveal>

    </section>
  )
}