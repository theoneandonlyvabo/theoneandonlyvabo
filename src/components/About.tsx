import { useState } from 'react'
import { aboutText } from '../constants'
import { Kicker, Reveal, SplitReveal } from './Reveal'

const firstLetter = aboutText.charAt(0)
const restOfText = aboutText.slice(1)

const AVATARS = [
    { src: '/assets/stack/chatgpt.png', tooltip: 'ChatGPT' },
    { src: '/assets/stack/claude.png', tooltip: 'Claude' },
]

function AvatarStack() {
    const [hovered, setHovered] = useState<number | null>(null)
    const spread = hovered !== null

    return (
        <div
            style={{ display: 'flex', alignItems: 'center', marginRight: '10px' }}
            onMouseLeave={() => setHovered(null)}
        >
            {AVATARS.map((a, i) => {
                const isHovered = hovered === i
                return (
                    <div
                        key={i}
                        onMouseEnter={() => setHovered(i)}
                        style={{
                            position: 'relative',
                            marginLeft: i === 0 ? 0 : spread ? '4px' : '-7px',
                            transform: isHovered ? 'translateY(-4px) scale(1.12)' : 'none',
                            zIndex: isHovered ? 10 : AVATARS.length - i,
                            transition:
                                'margin 0.3s cubic-bezier(0.4,0,0.2,1), transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                            cursor: 'pointer',
                        }}
                    >
                        <img
                            src={a.src}
                            alt={a.tooltip}
                            style={{ width: '25px', height: '25px', borderRadius: '50%', display: 'block' }}
                        />
                        <span style={{
                            position: 'absolute',
                            bottom: 'calc(100% + 6px)',
                            left: '50%',
                            transform: `translateX(-50%) translateY(${isHovered ? '0' : '4px'})`,
                            padding: '3px 7px',
                            borderRadius: '6px',
                            background: 'var(--text)',
                            color: 'var(--bg)',
                            fontSize: '11px',
                            fontFamily: 'var(--font-body)',
                            whiteSpace: 'nowrap',
                            opacity: isHovered ? 1 : 0,
                            pointerEvents: 'none',
                            transition: 'opacity 0.2s ease, transform 0.2s ease',
                        }}>
                            {a.tooltip}
                        </span>
                    </div>
                )
            })}
        </div>
    )
}

export default function About() {
    return (
        <section id="about" style={{
            padding: 'var(--space-xl) var(--space-md)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
        }}>

            <div className="glass" style={{
                borderRadius: '14px',
                padding: 'var(--space-xl) var(--space-lg)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                maxWidth: '780px',
                width: '100%',
            }}>

            <Kicker>01 — about</Kicker>

            <h2 style={{
                fontFamily: 'var(--font-main)',
                fontSize: 'var(--text-lg)',
                fontWeight: '700',
                letterSpacing: '-0.05em',
                color: 'var(--text)',
                marginTop: 'var(--space-sm)',
                marginBottom: 'var(--space-xl)',
            }}>
                <SplitReveal text="who is airel adrivano, really?" />
            </h2>

            <Reveal>
            <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-md)',
                color: 'var(--text)',
                lineHeight: '1.8',
                textAlign: 'justify',
                maxWidth: '620px',
                marginBottom: 'var(--space-xl)',
            }}>
                <span style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 700,
                    fontSize: '4.6em',
                    lineHeight: '0.78',
                    float: 'left',
                    paddingRight: '10px',
                }}>
                    {firstLetter}
                </span>
                {restOfText}
            </p>
            </Reveal>

            <Reveal delay={120}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
            }}>
                <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--text)',
                    marginRight: '10px',
                }}>
                    Biography written fully by
                </p>

                <AvatarStack />

                <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--text)',
                }}>
                    +1
                </p>
            </div>
            </Reveal>

            </div>

        </section>
    )
}