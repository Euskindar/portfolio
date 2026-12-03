import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ProjectsSection } from '../components/ProjectsSection';
import { content } from '../content';

function renderProjectsSection(props = {}) {
  return render(
    <ProjectsSection
      head={{ kicker: 'proyectos', hash: 'proyectos', type: 'feature', titleId: 'proyectos-title', title: content.es.projects.title, intro: content.es.projects.intro }}
      slideIndex={0}
      setSlideIndex={vi.fn()}
      t={content.es}
      {...props}
    />
  )
}

function renderProjectsSectionEN(props = {}) {
  return render(
    <ProjectsSection
      head={{ kicker: 'proyectos', hash: 'proyectos', type: 'feature', titleId: 'proyectos-title', title: content.en.projects.title, intro: content.en.projects.intro }}
      slideIndex={0}
      setSlideIndex={vi.fn()}
      t={content.en}
      {...props}
    />
  )
}

describe('ProjectsSection', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('renderiza el encabezado de la sección', () => {
    renderProjectsSection()
    expect(screen.getByText(content.es.projects.title)).toBeInTheDocument()
    expect(screen.getByText(content.es.projects.intro)).toBeInTheDocument()
  })

  it('muestra un botón por proyecto en el carrusel', () => {
    renderProjectsSection()
    for (const project of content.es.projects.items) {
      expect(screen.getByText(project.name)).toBeInTheDocument()
    }
  })

  it('muestra un indicador por proyecto con role="tab"', () => {
    renderProjectsSection()
    const indicators = screen.getAllByRole('tab')
    expect(indicators.length).toBe(content.es.projects.items.length)
    // El primer indicador está activo por defecto.
    expect(indicators[0]).toHaveAttribute('aria-selected', 'true')
  })

  it('cambia el proyecto activo al pulsar un indicador', () => {
    const setSlideIndex = vi.fn()
    renderProjectsSection({ setSlideIndex })
    const indicators = screen.getAllByRole('tab')
    // Cambiar al segundo indicador.
    fireEvent.click(indicators[1])
    expect(setSlideIndex).toHaveBeenCalledWith(1)
  })

  it('muestra las tarjetas vecinas (peek) en el carrusel', () => {
    renderProjectsSection()
    // La tarjeta activa siempre está visible.
    expect(screen.getByText(content.es.projects.items[0].name)).toBeInTheDocument()
    // Las tarjetas vecinas (anterior y siguiente) también se renderizan.
    const prevIdx = (0 - 1 + content.es.projects.items.length) % content.es.projects.items.length
    const nextIdx = (0 + 1) % content.es.projects.items.length
    expect(screen.getByText(content.es.projects.items[prevIdx].name)).toBeInTheDocument()
    expect(screen.getByText(content.es.projects.items[nextIdx].name)).toBeInTheDocument()
  })

  it('muestra el estado pendiente cuando no hay proyectos', () => {
    renderProjectsSection({ t: { ...content.es, projects: { ...content.es.projects, items: [] } } })
    expect(screen.getByText(content.es.projects.empty)).toBeInTheDocument()
  })

  describe('accesibilidad', () => {
    it('los indicadores del carrusel tienen aria-label con el nombre del proyecto', () => {
      renderProjectsSection()
      for (const project of content.es.projects.items) {
        expect(screen.getByRole('tab', { name: project.name })).toBeInTheDocument()
      }
    })

    it('los indicadores tienen aria-controls apuntando al caso', () => {
      renderProjectsSection()
      const indicators = screen.getAllByRole('tab')
      for (const project of content.es.projects.items) {
        const indicator = screen.getByRole('tab', { name: project.name })
        expect(indicator).toHaveAttribute('aria-controls', `case-${project.slug}`)
      }
    })
  })

  describe('idioma', () => {
    it('renderiza en inglés cuando se pasa content.en', () => {
      renderProjectsSectionEN()
      expect(screen.getByText(content.en.projects.title)).toBeInTheDocument()
    })
  })
})
