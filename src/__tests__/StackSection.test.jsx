import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { StackSection } from '../components/StackSection';
import { content } from '../content';

function renderStackSection(props = {}) {
  return render(
    <StackSection
      head={{ kicker: 'stack', hash: 'stack', type: 'feature', titleId: 'stack-title', title: content.es.stack.title }}
      t={content.es}
      {...props}
    />
  )
}

function renderStackSectionEN(props = {}) {
  return render(
    <StackSection
      head={{ kicker: 'stack', hash: 'stack', type: 'feature', titleId: 'stack-title', title: content.en.stack.title }}
      t={content.en}
      {...props}
    />
  )
}

describe('StackSection', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('renderiza el encabezado de la sección', () => {
    renderStackSection()
    expect(screen.getByText(content.es.stack.title)).toBeInTheDocument()
  })

  it('muestra las etiquetas de nivel localizadas', () => {
    renderStackSection()
    expect(screen.getAllByText(content.es.stack.levels.production).length).toBeGreaterThan(0)
    expect(screen.getAllByText(content.es.stack.levels.certified).length).toBeGreaterThan(0)
  })

  it('muestra cada tecnología con su nota de evidencia', () => {
    renderStackSection()
    const first = content.es.stack.groups[0].items[0]
    expect(screen.getByText(first.name)).toBeInTheDocument()
    expect(screen.getByText(first.note)).toBeInTheDocument()
  })

  it('muestra el nivel de cada tecnología', () => {
    renderStackSection()
    for (const group of content.es.stack.groups) {
      for (const item of group.items) {
        const levelEls = screen.getAllByText(content.es.stack.levels[item.level])
        expect(levelEls.length).toBeGreaterThan(0)
        levelEls.forEach(el => {
          expect(el).toHaveAttribute('data-level', item.level)
        })
      }
    }
  })

  it('muestra la nota general del stack', () => {
    renderStackSection()
    expect(screen.getByText(content.es.stack.note)).toBeInTheDocument()
  })

  describe('idioma', () => {
    it('renderiza en inglés cuando se pasa content.en', () => {
      renderStackSectionEN()
      expect(screen.getByText(content.en.stack.title)).toBeInTheDocument()
    })
  })
})
