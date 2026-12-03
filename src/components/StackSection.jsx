import { SectionHead } from './Sections'

export function StackSection({ head, t }) {
  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <SectionHead {...head} />
      <div className="stack">
        {t.stack.groups.map((group) => (
          <div className="stack__group" key={group.id}>
            <h3 className="stack__label">{group.label}</h3>
            <ul className="stack__items">
              {group.items.map((item) => (
                <li className="stack__item" key={item.name}>
                  <span className="stack__name">{item.name}</span>
                  <span className="stack__level" data-level={item.level}>
                    {t.stack.levels[item.level]}
                  </span>
                  {item.note ? <span className="stack__evidence">{item.note}</span> : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="stack__note">{t.stack.note}</p>
    </section>
  )
}
