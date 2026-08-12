// src/components/Projects.tsx

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import type { EmblaCarouselType } from 'embla-carousel'
import { projects, projectsHeading, projectsTagline } from '../constants'
import { Kicker, Reveal, SplitReveal } from './Reveal'

type Project = typeof projects[0]

const TWEEN_FACTOR_BASE = 0.7
const SLIDE_SPACING = 'var(--space-md)'
const CARD_WIDTH = 'min(460px, 88vw)'

const DOT_SIZE = 12
const PILL_HEIGHT = 28
// Shared px/ms rate so the pill's width and height grow at the same visual
// speed instead of both using one duration for two very different distances
// (height only travels 20px; width travels however far the title needs).
const PILL_GROW_RATE = 0.25
const PILL_HEIGHT_MS = Math.round((PILL_HEIGHT - DOT_SIZE) / PILL_GROW_RATE)

const clamp = (value: number, min = 0, max = 1): number =>
  Math.min(Math.max(value, min), max)

function cover(project: Project): { type: 'image' | 'none'; src: string } {
  if (project.imageCount > 0) return { type: 'image', src: `/assets/projects/${project.slug}/1.png` }
  return { type: 'none', src: '' }
}

const styles = {
  section: {
    padding: 'var(--space-xl) 0',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  // overflow-x: hidden here forces overflow-y to compute as "auto" (a real
  // scroll container), not "visible" - there's no CSS combo that clips one
  // axis while truly leaving the other unclipped. So instead the box is
  // padded tall enough that the scaled-up center card (max 1.08x) never
  // exceeds it in the first place; overflow:hidden then never needs to clip.
  viewport: {
    width: '100%',
    overflow: 'hidden',
    paddingTop: 'var(--space-lg)',
    paddingBottom: 'var(--space-lg)',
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
  // The tween target: the WHOLE card (image + text block) scales as one
  // unit, so unfocused cards actually look smaller against the section
  // background instead of a static gray box with shrinking content inside.
  card: {
    position: 'relative',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '18px',
    overflow: 'hidden',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border-soft)',
    backdropFilter: 'blur(18px) saturate(160%)',
    WebkitBackdropFilter: 'blur(18px) saturate(160%)',
    boxShadow: 'var(--glass-shadow)',
    transformOrigin: 'center',
  },
  imageWrap: {
    width: '100%',
    aspectRatio: '16 / 10',
    background: 'var(--glass-bg-strong)',
    position: 'relative',
    overflow: 'hidden',
  },
  media: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    pointerEvents: 'none',
    transition: 'transform 0.6s var(--ease-out)',
  },
  content: {
    padding: 'var(--space-lg)',
    display: 'flex',
    flexDirection: 'column',
  },
  cardTitle: {
    fontFamily: 'var(--font-main)',
    fontSize: 'var(--text-lg)',
    fontWeight: 700,
    letterSpacing: '-0.05em',
    color: 'var(--text)',
  },
  cardDesc: {
    marginTop: 'var(--space-lg)',
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-sm)',
    color: 'var(--text)',
    lineHeight: 1.6,
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  tagRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    marginTop: 'var(--space-lg)',
    flexWrap: 'wrap',
  },
  role: {
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-sm)',
    color: 'var(--text)',
    marginRight: '4px',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-md)',
    marginTop: 'var(--space-lg)',
    width: '100%',
    maxWidth: '620px',
  },
  arrow: {
    flex: '0 0 auto',
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    border: '1px solid var(--glass-border)',
    background: 'var(--glass-bg)',
    color: 'var(--text)',
    fontSize: '16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
  },
  dots: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    flex: 1,
  },
  dot: {
    width: `${DOT_SIZE}px`,
    height: `${DOT_SIZE}px`,
    borderRadius: '50%',
    background: 'var(--dim)',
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
    textTransform: 'capitalize',
  },
  // Off-screen clone used only to measure each pill's natural width ahead of
  // time, so the real pill can animate width as an explicit px value instead
  // of "auto" (which doesn't interpolate at the same rate as height does).
  pillMeasure: {
    position: 'absolute',
    top: 0,
    left: 0,
    visibility: 'hidden',
    pointerEvents: 'none',
    padding: '0 14px',
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-sm)',
    whiteSpace: 'nowrap',
    textTransform: 'capitalize',
  },
  tooltip: {
    position: 'absolute',
    bottom: 'calc(100% + 8px)',
    left: '50%',
    background: 'var(--text)',
    color: 'var(--bg)',
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-sm)',
    padding: '2px 8px',
    borderRadius: '6px',
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
    transition: 'opacity 0.2s ease, transform 0.2s ease',
  },
  imageOverlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(0,0,0,0.55)',
    transition: 'opacity 0.3s ease',
  },
  overlayIconGh: {
    height: '40px',
    width: 'auto',
    display: 'block',
    filter: 'invert(1)',
    transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
  },
} as const

const LockIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)

function StackRow({ role, stack }: { role: string; stack: string[] }) {
  const [hovered, setHovered] = useState<number | null>(null)
  return (
    <div style={styles.tagRow} onMouseLeave={() => setHovered(null)}>
      <span style={styles.role}>{role}</span>
      {stack.map((tech, i) => {
        const isHovered = hovered === i
        return (
          <div
            key={i}
            onMouseEnter={() => setHovered(i)}
            style={{
              position: 'relative',
              transform: isHovered ? 'translateY(-4px) scale(1.15)' : 'none',
              zIndex: isHovered ? 10 : 1,
              transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
              cursor: 'pointer',
            }}
          >
            <img
              src={`/assets/stack/${tech.toLowerCase()}.png`}
              alt={tech}
              style={{
                height: '22px',
                width: 'auto',
                display: 'block',
                filter: isHovered ? 'grayscale(0)' : 'grayscale(1)',
                opacity: isHovered ? 1 : 0.6,
                transition: 'filter 0.3s ease, opacity 0.3s ease',
              }}
            />
            <span
              style={{
                ...styles.tooltip,
                transform: `translateX(-50%) translateY(${isHovered ? '0' : '4px'})`,
                opacity: isHovered ? 1 : 0,
              }}
            >
              {tech}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function Card({ project }: { project: Project }) {
  const c = cover(project)
  const [imgHover, setImgHover] = useState(false)
  const [ghHover, setGhHover] = useState(false)
  const isPrivate = project.link === 'private'

  return (
    <div style={styles.card} data-tween="scale">
      <div
        style={styles.imageWrap}
        onMouseEnter={() => setImgHover(true)}
        onMouseLeave={() => { setImgHover(false); setGhHover(false) }}
      >
        {c.type === 'image' && (
          <img
            src={c.src}
            alt={project.title}
            style={{
              ...styles.media,
              transform: imgHover ? 'scale(1.04)' : 'scale(1)',
            }}
          />
        )}
        <div
          style={{
            ...styles.imageOverlay,
            opacity: imgHover ? 1 : 0,
            pointerEvents: imgHover ? 'auto' : 'none',
          }}
        >
          {isPrivate ? (
            <span style={{ display: 'flex', cursor: 'default' }}>
              <LockIcon />
            </span>
          ) : (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} on GitHub`}
              onMouseEnter={() => setGhHover(true)}
              onMouseLeave={() => setGhHover(false)}
              style={{ display: 'flex', cursor: 'pointer' }}
            >
              <img
                src="/assets/stack/github.png"
                alt=""
                style={{
                  ...styles.overlayIconGh,
                  transform: ghHover ? 'scale(1.15)' : 'scale(1)',
                }}
              />
            </a>
          )}
        </div>
      </div>
      <div style={styles.content}>
        <h3 style={styles.cardTitle}>{project.title}</h3>
        <p style={styles.cardDesc}>{project.description}</p>
        <StackRow role={project.role} stack={project.stack} />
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
  const [pillWidths, setPillWidths] = useState<number[]>([])
  const measureRefs = useRef<(HTMLSpanElement | null)[]>([])

  const [arrowHover, setArrowHover] = useState<'prev' | 'next' | null>(null)


  useLayoutEffect(() => {
    setPillWidths(measureRefs.current.map((el) => (el ? Math.ceil(el.getBoundingClientRect().width) : 0)))
  }, [])

  const setTweenNodes = useCallback((api: EmblaCarouselType) => {
    tweenNodes.current = api.slideNodes().map(
      (slideNode) => slideNode.querySelector('[data-tween="scale"]') as HTMLElement
    )
  }, [])

  const setTweenFactor = useCallback((api: EmblaCarouselType) => {
    tweenFactor.current = TWEEN_FACTOR_BASE * api.scrollSnapList().length
  }, [])

  const tweenScale = useCallback((api: EmblaCarouselType) => {
    const engine = api.internalEngine()
    const scrollProgress = api.scrollProgress()
    const slideCount = tweenNodes.current.length

    const tweenByIndex = new Array(slideCount).fill(0)
    const diffByIndex = new Array(slideCount).fill(Infinity)

    api.scrollSnapList().forEach((snap, snapIndex) => {
      let diffToTarget = snap - scrollProgress
      const slidesInSnap = engine.slideRegistry[snapIndex]

      slidesInSnap.forEach((slideIndex) => {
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
        tweenByIndex[slideIndex] = clamp(tween)
        diffByIndex[slideIndex] = diffToTarget
      })
    })

    // Scale falls off steeply next to the focused card, then flattens once
    // neighbors hit the 0.8x floor. Left alone, that makes the gap between
    // distant cards read wider than the gap next to the focused one (nothing
    // is shrinking to fill it). Compensate with a cumulative inward
    // translateX, walked out from the focused card, so every edge-to-edge
    // gap ends up the same width regardless of how much a card has shrunk.
    let focusIndex = 0
    let minAbsDiff = Infinity
    diffByIndex.forEach((diff, idx) => {
      if (Math.abs(diff) < minAbsDiff) {
        minAbsDiff = Math.abs(diff)
        focusIndex = idx
      }
    })

    const visualScale = (idx: number) => 0.8 + tweenByIndex[idx] * 0.28
    const cardWidth = tweenNodes.current[focusIndex]?.offsetWidth ?? 0
    const translateByIndex = new Array(slideCount).fill(0)
    // Even slide counts have one card exactly opposite the focus that both
    // walks would reach; leave it uncompensated rather than pick a winner.
    const half = slideCount % 2 === 0 ? slideCount / 2 - 1 : Math.floor(slideCount / 2)

    let cum = 0
    for (let step = 1; step <= half; step++) {
      const idx = (focusIndex + step) % slideCount
      const prevIdx = (focusIndex + step - 1) % slideCount
      cum += cardWidth * ((visualScale(idx) + visualScale(prevIdx)) / 2 - 1)
      translateByIndex[idx] = cum
    }

    cum = 0
    for (let step = 1; step <= half; step++) {
      const idx = (focusIndex - step + slideCount) % slideCount
      const prevIdx = (focusIndex - step + 1 + slideCount) % slideCount
      cum += cardWidth * ((visualScale(idx) + visualScale(prevIdx)) / 2 - 1)
      translateByIndex[idx] = -cum
    }

    tweenNodes.current.forEach((node, slideIndex) => {
      if (!node) return
      const t = tweenByIndex[slideIndex]
      node.style.transform = `translateX(${translateByIndex[slideIndex]}px) scale(${visualScale(slideIndex)})`
      // Raise the more-focused card above its neighbors so its enlarged
      // edges overlap them on top, instead of being clipped underneath.
      node.style.zIndex = String(Math.round(t * 100))
      node.style.opacity = String(0.6 + t * 0.4)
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
      <Reveal>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--space-sm)',
          textAlign: 'center',
          maxWidth: '620px',
          padding: '0 var(--space-md)',
          marginBottom: 'var(--space-lg)',
        }}>
          <Kicker>02 — selected work</Kicker>
          <h2 style={{
            fontFamily: 'var(--font-main)',
            fontSize: 'var(--text-lg)',
            fontWeight: '700',
            letterSpacing: '-0.05em',
            color: 'var(--text)',
          }}>
            <SplitReveal text={projectsHeading} />
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-md)',
            color: 'var(--text)',
            lineHeight: '1.7',
          }}>
            {projectsTagline}
          </p>
        </div>
      </Reveal>

      <div ref={emblaRef} style={styles.viewport}>
        <div style={styles.container}>
          {projects.map((project) => (
            <div key={project.slug} style={styles.slide}>
              <Card project={project} />
            </div>
          ))}
        </div>
      </div>

      <div aria-hidden style={{ position: 'relative' }}>
        {projects.map((project, i) => (
          <span
            key={project.slug}
            ref={(el) => { measureRefs.current[i] = el }}
            style={styles.pillMeasure}
          >
            {i + 1}
          </span>
        ))}
      </div>

      <div style={styles.nav}>
        <button
          style={{
            ...styles.arrow,
            background: arrowHover === 'prev' ? 'var(--text)' : 'var(--bg)',
            color: arrowHover === 'prev' ? 'var(--bg)' : 'var(--text)',
            transition: 'background 0.2s ease, color 0.2s ease',
          }}
          onMouseEnter={() => setArrowHover('prev')}
          onMouseLeave={() => setArrowHover(null)}
          onClick={() => emblaApi?.scrollPrev()}
        >←</button>

        <div style={styles.dots}>
          {projects.map((project, i) => {
            const isActive = i === selectedIndex
            const measuredWidth = pillWidths[i] || null
            const targetWidth = isActive ? measuredWidth : DOT_SIZE
            const widthMs = measuredWidth
              ? Math.round((measuredWidth - DOT_SIZE) / PILL_GROW_RATE)
              : PILL_HEIGHT_MS

            return (
              <button
                key={project.slug}
                aria-label={project.title}
                onClick={() => emblaApi?.scrollTo(i)}
                style={{
                  ...styles.pill,
                  overflow: 'hidden',
                  minWidth: 0,
                  flexShrink: 0,
                  width: targetWidth ? `${targetWidth}px` : 'auto',
                  height: isActive ? `${PILL_HEIGHT}px` : `${DOT_SIZE}px`,
                  padding: isActive ? '0 14px' : 0,
                  borderRadius: isActive ? '5px' : '50%',
                  background: isActive ? 'var(--text)' : 'var(--dim)',
                  color: isActive ? 'var(--bg)' : 'transparent',
                  transitionProperty: 'width, padding, height, border-radius, background, color',
                  transitionDuration: `${widthMs}ms, ${widthMs}ms, ${PILL_HEIGHT_MS}ms, ${PILL_HEIGHT_MS}ms, ${PILL_HEIGHT_MS}ms, ${PILL_HEIGHT_MS}ms`,
                  transitionTimingFunction: 'ease',
                }}
              >
                {i + 1}
              </button>
            )
          })}
        </div>

        <button
          style={{
            ...styles.arrow,
            background: arrowHover === 'next' ? 'var(--text)' : 'var(--bg)',
            color: arrowHover === 'next' ? 'var(--bg)' : 'var(--text)',
            transition: 'background 0.2s ease, color 0.2s ease',
          }}
          onMouseEnter={() => setArrowHover('next')}
          onMouseLeave={() => setArrowHover(null)}
          onClick={() => emblaApi?.scrollNext()}
        >→</button>
      </div>
    </section>
  )
}
