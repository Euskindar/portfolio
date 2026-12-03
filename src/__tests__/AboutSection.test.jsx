import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AboutSection } from '../components/AboutSection';
import { content } from '../content';

function renderAboutSection(props = {}) {
  return render(
    <AboutSection
      head={{ kicker: 'sobre-mi', hash: 'sobre-mi', type: 'feature', titleId: 'sobre-mi-title', title: content.es.about.title }}
      t={content.es}
      {...props}
    />
  )
}

function renderAboutSectionEN(props = {}) {
  return render(
    <AboutSection
      head={{ kicker: 'sobre-mi', hash: 'sobre-mi', type: 'feature', titleId: 'sobre-mi-title', title: content.en.about.title }}
      t={content.en}
      {...props}
    />
  )
}

describe('AboutSection', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('renderiza el encabezado de la sección', () => {
    renderAboutSection()
    expect(screen.getByText(content.es.about.title)).toBeInTheDocument()
  })

  it('muestra cada paso del método con su número, etiqueta y texto', () => {
    renderAboutSection()
    for (const step of content.es.about.steps) {
      expect(screen.getByText(step.n)).toBeInTheDocument()
      expect(screen.getByText(step.label)).toBeInTheDocument()
      expect(screen.getByText(step.text)).toBeInTheDocument()
    }
  })

  it('alterna la clase method__step--left / method__step--right', () => {
    renderAboutSection()
    const steps = screen.getAllByRole('listitem')
    steps.forEach((step, i) => {
      if (i % 2 === 0) {
        expect(step).toHaveClass('method__step--left')
      } else {
        expect(step).toHaveClass('method__step--right')
      }
    })
  })

  describe('idioma', () => {
    it('renderiza en inglés cuando se pasa content.en', () => {
      renderAboutSectionEN()
      expect(screen.getByText(content.en.about.title)).toBeInTheDocument()
    })
  })
})
