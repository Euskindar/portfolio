import { SectionHead, PendingPanel, ProjectCase } from './Sections'

export function ProjectsSection({ head, slideIndex, setSlideIndex, t }) {
  const n = t.projects.items.length
  const prevIndex = (slideIndex - 1 + n) % n
  const nextIndex = (slideIndex + 1) % n
  const peeked = [prevIndex, slideIndex, nextIndex]
  const positions = ['peek-left', 'active', 'peek-right']

  return (
    <section id="proyectos" className="section" aria-labelledby="proyectos-title">
      <SectionHead {...head} />
      {t.projects.items.length ? (
        <div className="carousel">
          {peeked.map((index, i) => (
            <button
              key={t.projects.items[index].slug}
              id={`case-${t.projects.items[index].slug}`}
              className={`case-wrapper ${positions[i]}`}
              onClick={() => setSlideIndex(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSlideIndex(index)
                }
              }}
            >
              <ProjectCase project={t.projects.items[index]} t={t} />
            </button>
          ))}
          <div className="carousel__indicators" role="tablist" aria-label={t.projects.title}>
            {t.projects.items.map((project, index) => (
              <button
                key={project.slug}
                className={`indicator${index === slideIndex ? ' active' : ''}`}
                role="tab"
                aria-selected={index === slideIndex}
                aria-label={project.name}
                aria-controls={`case-${project.slug}`}
                tabIndex={index === slideIndex ? 0 : -1}
                onClick={() => setSlideIndex(index)}
              />
            ))}
          </div>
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
