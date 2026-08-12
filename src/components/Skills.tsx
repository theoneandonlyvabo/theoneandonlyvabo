// src/components/Skills.tsx

import { primarySkillRows, operateIcons, relatedSkillIcons } from '../constants'
import { Kicker, Reveal, SplitReveal } from './Reveal'

const cardStyle: React.CSSProperties = {
  width: '110px',
  height: '110px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'var(--glass-bg)',
  border: '1px solid var(--glass-border-soft)',
  borderRadius: '18px',
  backdropFilter: 'blur(18px) saturate(160%)',
  WebkitBackdropFilter: 'blur(18px) saturate(160%)',
  boxShadow: 'var(--glass-shadow)',
}

const iconName = (src: string) => {
  const file = src.split('/').pop()!.replace('.png', '')
  return file.charAt(0).toUpperCase() + file.slice(1)
}

export default function Skills() {

  return (

    <section id="skills" style={{
      padding: 'var(--space-xl) var(--space-md)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-xl)',
    }}>

      <Reveal>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--space-sm)',
        textAlign: 'center',
      }}>
        <Kicker>03 — toolkit</Kicker>
        <h2 style={{
          fontFamily: 'var(--font-main)',
          fontSize: 'var(--text-lg)',
          fontWeight: '700',
          letterSpacing: '-0.05em',
          color: 'var(--text)',
        }}>
          <SplitReveal text="things i'm good at" />
        </h2>
      </div>
      </Reveal>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-md)',
        alignItems: 'center',
      }}>
        
        {primarySkillRows.map((row, ri) => (
          <Reveal key={ri} delay={ri * 120}>
          <div style={{
            display: 'flex',
            gap: 'var(--space-md)',
            alignItems: 'center',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}>
            {row.map(src => (
              <div key={src} className="skill-card" style={cardStyle}>
                <img src={src} alt={iconName(src)} title={iconName(src)} style={{ height: '52px', width: 'auto' }} />
              </div>
            ))}
          </div>
          </Reveal>
        ))}
        
      </div>

      <Reveal delay={160}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}>
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-sm)',
          color: 'var(--text)',
          marginRight: '5px',
        }}>
          Oh, and ofcourse I can operate
        </span>
        {operateIcons.map(src => (
          <img key={src} src={src} alt={iconName(src)} title={iconName(src)} style={{ height: '25px', width: 'auto' }} />
        ))}
      </div>
      </Reveal>

      <Reveal delay={200}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--space-md)',
        width: '100%',
        marginTop: 'var(--space-md)',
      }}>
        <span style={{
          fontFamily: 'var(--font-main)',
          fontSize: 'var(--text-md)',
          fontWeight: '500',
          color: 'var(--text)',
        }}>
          Related Skills
        </span>
        <div style={{
          display: 'flex',
          gap: 'var(--space-md)',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {relatedSkillIcons.map(src => (
            <div key={src} className="skill-card" style={cardStyle}>
              <img src={src} alt={iconName(src)} title={iconName(src)} style={{ height: '52px', width: 'auto' }} />
            </div>
          ))}
        </div>
      </div>
      </Reveal>

    </section>
  )
}