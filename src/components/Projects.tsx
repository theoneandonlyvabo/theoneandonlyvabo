// src/components/Projects.tsx

import { useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import type { EmblaCarouselType, EmblaEventType } from 'embla-carousel'
import { projects, projectsHeading, projectsTagline } from '../constants'

type Project = typeof projects[0]

const TWEEN_FACTOR_BASE = 0.7
const SLIDE_SPACING = 'var(--space-md)'
const CARD_WIDTH = 'min(460px, 88vw)'

const clamp = (value: number, min = 0, max = 1): number =>
  Math.min(Math.max(value, min), max)

function cover(project: Project): { type: 'image' | 'none'; src: string } {
  if (project.imageCount > 0) return { type: 'image', src: `/src/assets/projects/${project.slug}/1.png` }
  return { type: 'none', src: '' }
}

const styles = {
  section: {
    borderTop: '1px solid var(--line)',
    padding: 'var(--space-xl) 0',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  header: {
    textAlign: 'center',
    maxWidth: '620px',
    padding: '0 var(--space-md)',
    marginBottom: 'var(--space-xl)',
  },
  heading: {
    fontFamily: 'var(--font-main)',
    fontSize: 'var(--text-lg)',
    fontWeight: 700,
    letterSpacing: '-0.05em',
    color: 'var(--text)',
    marginBottom: 'var(--space-md)',
  },
  subtitle: {
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-md)',
    color: 'var(--text)',
    lineHeight: 1.8,
  },
  viewport: {
    width: '100%',
    overflow: 'hidden',
  },
  container: {
    display: 'flex',
    marginLeft: `calc(${SLIDE_SPACING} * -1)`,
  },
  slide: {
    flex: '0 0 auto',
    minWidth: 0,
    paddingLeft: SLIDE_SPACING,
    width: `calc(${CARD_WIDTH} + ${SLIDE_SPACING})`,
  },
  // The tween target: the WHOLE card (frame + image + overlay) scales as one
  // unit, so unfocused cards actually look smaller against the section
  // background instead of a static gray box with shrinking content inside.
  card: {
    position: 'relative',
    width: '100%',
    aspectRatio: '4 / 3',
    borderRadius: '16px',
    overflow: 'hidden',
    background: 'var(--dim)',
    transformOrigin: 'center',
  },
  media: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    pointerEvents: 'none',
  },
  dim: {
    position: 'absolute',
    inset: 0,
    background: '#000',
    pointerEvents: 'none',
  },
  scrim: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.12) 55%, transparent 100%)',
    pointerEvents: 'none',
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 'var(--space-sm)',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    transition: 'opacity 0.35s ease',
  },
  cardTitle: {
    fontFamily: 'var(--font-main)',
    fontSize: 'var(--text-lg)',
    fontWeight: 700,
    letterSpacing: '-0.05em',
    color: '#fff',
  },
  cardDesc: {
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-md)',
    color: 'rgba(255,255,255,0.82)',
    lineHeight: 1.6,
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  tagRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '4px',
    flexWrap: 'wrap',
  },
  role: {
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-sm)',
    color: 'rgba(255,255,255,0.9)',
    marginRight: '4px',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-md)',
    marginTop: 'var(--space-xl)',
    width: '100%',
    maxWidth: '620px',
    padding: '0 var(--space-md)',
  },
  arrow: {
    flex: '0 0 auto',
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    border: '1px solid var(--line)',
    background: 'var(--bg)',
    color: 'var(--text)',
    fontSize: '16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dots: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    flex: 1,
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: 'var(--line)',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    transition: 'background 0.3s ease',
  },
  pill: {
    height: '28px',
    padding: '0 14px',
    borderRadius: '14px',
    background: 'var(--text)',
    color: 'var(--bg)',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-sm)',
    display: 'flex',
    alignItems: 'center',
    whiteSpace: 'nowrap',
    transition: 'all 0.35s ease',
    textTransform: 'capitalize',
  },
} as const

function Card({ project, isSelected }: { project: Project; isSelected: boolean }) {
  const c = cover(project)
  return (
    <div style={styles.card} data-tween="scale">
      {c.type === 'image' && (
        <img src={c.src} alt={project.title} style={styles.media} />
      )}
      <div style={styles.dim} data-dim />
      <div style={{ ...styles.scrim, opacity: isSelected ? 1 : 0 }} />
      <div style={{ ...styles.overlay, opacity: isSelected ? 1 : 0 }}>
        <h3 style={styles.cardTitle}>{project.title}</h3>
        <p style={styles.cardDesc}>{project.description}</p>
        <div style={styles.tagRow}>
          <span style={styles.role}>{project.role}</span>
          {project.stack.map((tech, i) => (
            <img
              key={i}
              src={`/src/assets/stack/${tech.toLowerCase()}.png`}
              alt={tech}
              style={{ height: '22px', width: 'auto' }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    containScroll: false,
    duration: 28,
  })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const tweenFactor = useRef(0)
  const tweenNodes = useRef<HTMLElement[]>([])

  const setTweenNodes = useCallback((api: EmblaCarouselType) => {
    tweenNodes.current = api.slideNodes().map(
      (slideNode) => slideNode.querySelector('[data-tween="scale"]') as HTMLElement
    )
  }, [])

  const setTweenFactor = useCallback((api: EmblaCarouselType) => {
    tweenFactor.current = TWEEN_FACTOR_BASE * api.scrollSnapList().length
  }, [])

  const tweenScale = useCallback((api: EmblaCarouselType, eventName?: EmblaEventType) => {
    const engine = api.internalEngine()
    const scrollProgress = api.scrollProgress()
    const slidesInView = api.slidesInView()
    const isScrollEvent = eventName === 'scroll'

    api.scrollSnapList().forEach((snap, snapIndex) => {
      let diffToTarget = snap - scrollProgress
      const slidesInSnap = engine.slideRegistry[snapIndex]

      slidesInSnap.forEach((slideIndex) => {
        if (isScrollEvent && !slidesInView.includes(slideIndex)) return

        if (engine.options.loop) {
          engine.slideLooper.loopPoints.forEach((loopItem) => {
            const target = loopItem.target()
            if (slideIndex === loopItem.index && target !== 0) {
              const sign = Math.sign(target)
              if (sign === -1) diffToTarget = snap - (1 + scrollProgress)
              if (sign === 1) diffToTarget = snap + (1 - scrollProgress)
            }
          })
        }

        const tween = 1 - Math.abs(diffToTarget * tweenFactor.current)
        const scale = clamp(tween)
        const node = tweenNodes.current[slideIndex]
        if (!node) return
        // 0.8x for fully-unfocused neighbors, up to 1.08x for the centered card.
        node.style.transform = `scale(${0.8 + scale * 0.28})`
        // Raise the more-focused card above its neighbors so its enlarged
        // edges overlap them on top, instead of being clipped underneath.
        node.style.zIndex = String(Math.round(scale * 100))
        const dim = node.querySelector('[data-dim]') as HTMLElement | null
        if (dim) dim.style.opacity = String(clamp(0.5 - scale * 0.5, 0, 0.5))
      })
    })
  }, [])

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = (api: EmblaCarouselType) => setSelectedIndex(api.selectedScrollSnap())

    const run = () => {
      setTweenNodes(emblaApi)
      setTweenFactor(emblaApi)
      tweenScale(emblaApi)
      onSelect(emblaApi)
    }

    run()
    emblaApi
      .on('reInit', run)
      .on('scroll', tweenScale)
      .on('slideFocus', tweenScale)
      .on('select', onSelect)

    return () => {
      emblaApi
        .off('reInit', run)
        .off('scroll', tweenScale)
        .off('slideFocus', tweenScale)
        .off('select', onSelect)
    }
  }, [emblaApi, setTweenNodes, setTweenFactor, tweenScale])

  return (
    <section id="projects" style={styles.section}>
      <div style={styles.header}>
        <h2 style={styles.heading}>{projectsHeading}</h2>
        <p style={styles.subtitle}>{projectsTagline}</p>
      </div>

      <div ref={emblaRef} style={styles.viewport}>
        <div style={styles.container}>
          {projects.map((project, i) => (
            <div key={project.slug} style={styles.slide}>
              <Card project={project} isSelected={i === selectedIndex} />
            </div>
          ))}
        </div>
      </div>

      <div style={styles.nav}>
        <button style={styles.arrow} onClick={() => emblaApi?.scrollPrev()}>←</button>

        <div style={styles.dots}>
          {projects.map((project, i) =>
            i === selectedIndex ? (
              <button key={project.slug} style={styles.pill} onClick={() => emblaApi?.scrollTo(i)}>
                {project.title}
              </button>
            ) : (
              <button
                key={project.slug}
                style={styles.dot}
                onClick={() => emblaApi?.scrollTo(i)}
                aria-label={project.title}
              />
            )
          )}
        </div>

        <button style={styles.arrow} onClick={() => emblaApi?.scrollNext()}>→</button>
      </div>
    </section>
  )
}
