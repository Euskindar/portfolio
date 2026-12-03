import { useEffect, useRef, useState, useCallback } from 'react'
import { SectionHead, PendingPanel, ProjectCase } from './Sections'

// Carrusel en capas: cartas apiladas con efecto de profundidad (size + blur).
// Autoplay con línea de progreso, rebote elástico entre cartas, flechas,
// arrastre, rueda y teclas.
const AUTOPLAY_INTERVAL = 6000 // ms
const SPRING_DURATION = 520 // ms (con overshoot)

export function ProjectsSection({ head, slideIndex, setSlideIndex, t }) {
  const n = t.projects.items.length
  const [activeIndex, setActiveIndex] = useState(slideIndex)
  const [isAutoplay, setIsAutoplay] = useState(true)
  const [progress, setProgress] = useState(0)
  const [dragStart, setDragStart] = useState(null)
  const [dragOffset, setDragOffset] = useState(0)
  const carouselRef = useRef(null)
  const autoplayTimerRef = useRef(null)
  const progressTimerRef = useRef(null)
  const prevSlideIndexRef = useRef(slideIndex)

  // Sincronizar activeIndex con slideIndex (prop) — usar ref para evitar setState síncrono en effect
  useEffect(() => {
    if (slideIndex !== prevSlideIndexRef.current) {
      setActiveIndex(slideIndex)
      prevSlideIndexRef.current = slideIndex
    }
  }, [slideIndex])

  // Autoplay con línea de progreso
  const advance = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % n)
    setProgress(0)
  }, [n])

  const goTo = useCallback((index) => {
    setActiveIndex(index)
    setProgress(0)
    // Sincronizar con la prop
    setSlideIndex(index)
  }, [setSlideIndex])

  // Autoplay con línea de progreso
  useEffect(() => {
    if (!isAutoplay || n < 2) return

    let start = null
    const tick = (ts) => {
      if (!start) start = ts
      const elapsed = ts - start
      const p = Math.min(elapsed / AUTOPLAY_INTERVAL, 1)
      setProgress(p)
      if (p >= 1) {
        advance()
        start = ts
      }
    }

    progressTimerRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(progressTimerRef.current)
  }, [isAutoplay, advance, n])

  // Timer de avance
  useEffect(() => {
    if (!isAutoplay || n < 2) return
    autoplayTimerRef.current = setTimeout(() => {
      advance()
    }, AUTOPLAY_INTERVAL)
    return () => clearTimeout(autoplayTimerRef.current)
  }, [isAutoplay, advance, n])

  // Teclado
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setActiveIndex((prev) => (prev - 1 + n) % n)
        setProgress(0)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        advance()
      } else if (e.key === ' ') {
        e.preventDefault()
        setIsAutoplay((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [n, advance])

  // Arrastre (drag)
  const handlePointerDown = (e) => {
    if (e.target.closest('.indicator')) return
    setDragStart({ x: e.clientX, index: activeIndex })
    setIsAutoplay(false)
  }

  const handlePointerMove = (e) => {
    if (!dragStart) return
    const dx = e.clientX - dragStart.x
    setDragOffset(dx)
  }

  const handlePointerUp = () => {
    if (!dragStart) return
    const threshold = 80
    if (Math.abs(dragOffset) > threshold) {
      const dir = dragOffset > 0 ? -1 : 1
      setActiveIndex((prev) => (prev + dir + n) % n)
    }
    setDragStart(null)
    setDragOffset(0)
  }

  // Rueda del ratón: desactivada (el usuario pidió navegación solo con clics/flechas)

  // Posiciones para las cartas: [prev, active, next]
  const prevIndex = (activeIndex - 1 + n) % n
  const nextIndex = (activeIndex + 1) % n

  // Mapeo de índice a posición visual (para el efecto de capas)
  const indexToPosition = (idx) => {
    if (idx === activeIndex) return 'active'
    if (idx === prevIndex) return 'peek-left'
    if (idx === nextIndex) return 'peek-right'
    return 'hidden'
  }

  return (
    <section id="proyectos" className="section" aria-labelledby="proyectos-title">
      <SectionHead {...head} />
      {t.projects.items.length ? (
        <div
          className="carousel"
          ref={carouselRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{ touchAction: 'pan-y' }}
        >
          {t.projects.items.map((project, index) => {
            const pos = indexToPosition(index)
            const isActive = pos === 'active'
            const isPeek = pos === 'peek-left' || pos === 'peek-right'

            return (
              <button
                key={project.slug}
                id={`case-${project.slug}`}
                className={`case-wrapper ${pos}`}
                style={{
                  transition: `opacity ${SPRING_DURATION}ms cubic-bezier(0.34, 1.56, 0.64, 1),
                               transform ${SPRING_DURATION}ms cubic-bezier(0.34, 1.56, 0.64, 1),
                               filter ${SPRING_DURATION}ms ease`,
                  filter: isPeek ? 'blur(2px)' : isActive ? 'none' : 'blur(4px)',
                  transform: isActive
                    ? 'translateX(0) scale(1)'
                    : isPeek
                      ? pos === 'peek-left'
                        ? `translateX(-110%) scale(0.88)`
                        : `translateX(110%) scale(0.88)`
                      : 'translateX(0) scale(0.7) opacity(0)',
                  zIndex: isActive ? 2 : isPeek ? 1 : 0,
                }}
                onClick={() => goTo(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    goTo(index)
                  }
                }}
                aria-label={project.name}
                aria-current={isActive ? 'true' : undefined}
              >
                <ProjectCase project={project} t={t} />
              </button>
            )
          })}

          {/* Línea de progreso del autoplay */}
          <div className="carousel__progress" aria-hidden="true">
            <div className="carousel__progress-bar" style={{ width: `${progress * 100}%` }} />
          </div>

          {/* Indicadores */}
          <div className="carousel__indicators" role="tablist" aria-label={t.projects.title}>
            {t.projects.items.map((project, index) => (
              <button
                key={project.slug}
                className={`indicator${index === activeIndex ? ' active' : ''}`}
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={project.name}
                aria-controls={`case-${project.slug}`}
                tabIndex={index === activeIndex ? 0 : -1}
                onClick={() => goTo(index)}
              />
            ))}
          </div>

          {/* Controles de navegación */}
          <button
            className="carousel__nav carousel__nav--prev"
            onClick={() => {
              setActiveIndex((prev) => (prev - 1 + n) % n)
              setProgress(0)
              setIsAutoplay(false)
            }}
            aria-label="Anterior"
          >
            ‹
          </button>
          <button
            className="carousel__nav carousel__nav--next"
            onClick={() => {
              advance()
              setIsAutoplay(false)
            }}
            aria-label="Siguiente"
          >
            ›
          </button>

          {/* Botón de autoplay */}
          <button
            className="carousel__autoplay"
            onClick={() => setIsAutoplay((prev) => !prev)}
            aria-label={isAutoplay ? 'Pausar autoplay' : 'Reanudar autoplay'}
            title={isAutoplay ? 'Pausar autoplay' : 'Reanudar autoplay'}
          >
            {isAutoplay ? '⏸' : '▶'}
          </button>
        </div>
      ) : (
        <PendingPanel
          badge={t.pendingBadge}
          title={t.projects.empty}
          note={t.projects.emptyNote}
          action={{ href: links.github, label: t.projects.emptyAction }}
        />
      )}
    </section>
  )
}

const links = { github: 'https://github.com/Euskindar' }
