import { SectionHead, PendingPanel, ExperienceCase } from './Sections'

export function ExperienceSection({ head, t }) {
  return (
    <section id="experiencia" className="section" aria-labelledby="experiencia-title">
      <SectionHead {...head} />
      {t.experience.items.length ? (
        <div className="exp-list">
          {t.experience.items.map((item) => (
            <ExperienceCase item={item} key={item.company} />
          ))}
        </div>
      ) : (
        <PendingPanel
          badge={t.pendingBadge}
          title={t.experience.empty}
          note={t.experience.emptyNote}
        />
      )}
    </section>
  )
}
