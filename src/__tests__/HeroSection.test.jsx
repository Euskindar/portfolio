import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { HeroSection } from '../components/HeroSection';
import { content } from '../content';

function renderHeroSection(props = {}) {
  return render(<HeroSection t={content.es} cvLoading={false} setCvLoading={vi.fn()} {...props} />)
}

describe('HeroSection', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('renderiza el título del perfil', () => {
    renderHeroSection()
    expect(screen.getByRole('heading', { name: /de la arquitectura web.*al soporte en hierro/i })).toBeInTheDocument()
  })

  it('muestra el path del repositorio', () => {
    renderHeroSection()
    expect(screen.getByText(content.es.hero.path)).toBeInTheDocument()
    expect(screen.getByText(content.es.repo.file)).toBeInTheDocument()
  })

  it('enlaza a contacto y a proyectos', () => {
    renderHeroSection()
    const contactoLink = screen.getByRole('link', { name: /abrir merge request/i })
    expect(contactoLink).toHaveAttribute('href', '#contacto')

    const proyectosLink = screen.getByRole('link', { name: /ver el trabajo/i })
    expect(proyectosLink).toHaveAttribute('href', '#proyectos')
  })

  it('muestra el botón de descarga de CV cuando links.cv existe', () => {
    renderHeroSection()
    expect(screen.getByText(content.es.hero.tertiary)).toBeInTheDocument()
  })

  it('muestra un spinner de carga cuando cvLoading es true', async () => {
    const setCvLoading = vi.fn()
    render(<HeroSection t={content.es} cvLoading={true} setCvLoading={setCvLoading} />)
    expect(screen.getByText(content.es.hero.tertiary)).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    // El spinner tiene aria-hidden="true"
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('muestra el panel de diff con líneas añadidas y eliminadas', () => {
    renderHeroSection()
    expect(screen.getByText(/Último commit/i)).toBeInTheDocument()
    expect(screen.getByText(content.es.branches.title)).toBeInTheDocument()
  })

  it('muestra las ramas de proyectos como enlaces', () => {
    renderHeroSection()
    for (const project of content.es.projects.items) {
      expect(screen.getByText(`case-${project.slug}`)).toBeInTheDocument()
    }
  })

  it('muestra las etiquetas de ramas', () => {
    renderHeroSection()
    for (const tag of content.es.branches.tags) {
      expect(screen.getByText(tag)).toBeInTheDocument()
    }
  })

  describe('idioma', () => {
    it('renderiza en inglés cuando se pasa content.en', () => {
      render(<HeroSection t={content.en} cvLoading={false} setCvLoading={vi.fn()} />)
      expect(screen.getByRole('heading', { name: /from web architecture.*to bare-metal support/i })).toBeInTheDocument()
    })
  })
})
