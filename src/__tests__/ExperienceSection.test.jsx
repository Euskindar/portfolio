import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ExperienceSection } from '../components/ExperienceSection';
import { content } from '../content';

function renderExperienceSection(props = {}) {
  return render(
    <ExperienceSection
      head={{ kicker: 'experiencia', hash: 'experiencia', type: 'feature', titleId: 'experiencia-title', title: content.es.experience.title }}
      t={content.es}
      {...props}
    />
  )
}

function renderExperienceSectionEN(props = {}) {
  return render(
    <ExperienceSection
      head={{ kicker: 'experiencia', hash: 'experiencia', type: 'feature', titleId: 'experiencia-title', title: content.en.experience.title }}
      t={content.en}
      {...props}
    />
  )
}

describe('ExperienceSection', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('renderiza el encabezado de la sección', () => {
    renderExperienceSection()
    expect(screen.getByText(content.es.experience.title)).toBeInTheDocument()
  })

  it('muestra una entrada por puesto con empresa, rol y fechas', () => {
    renderExperienceSection()
    for (const item of content.es.experience.items) {
      expect(screen.getByText(item.company)).toBeInTheDocument()
      expect(screen.getByText(item.role)).toBeInTheDocument()
      expect(screen.getByText(item.dates)).toBeInTheDocument()
    }
  })

  it('muestra el estado pendiente cuando no hay experiencia', () => {
    renderExperienceSection({ t: { ...content.es, experience: { ...content.es.experience, items: [] } } })
    expect(screen.getByText(content.es.experience.empty)).toBeInTheDocument()
  })

  describe('idioma', () => {
    it('renderiza en inglés cuando se pasa content.en', () => {
      renderExperienceSectionEN()
      expect(screen.getByText(content.en.experience.title)).toBeInTheDocument()
    })
  })
})
