import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import App from '../App.jsx';
import { content } from '../content.js';

function renderApp() {
  return render(<App />)
}

describe('secciones con contenido real', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  describe('proyectos', () => {
    it('muestra un caso por proyecto con su nombre y su status', () => {
      renderApp()
      for (const project of content.es.projects.items) {
        expect(screen.getByText(project.name)).toBeInTheDocument()
        // El status se muestra en el panel branches y en la tarjeta del caso.
        expect(screen.getAllByText(project.status).length).toBeGreaterThan(0)
      }
    })

    it('traduce los nombres de proyecto al cambiar a inglés', () => {
      renderApp()
      fireEvent.click(screen.getByRole('button', { name: /cambiar a ingl/i }))
      expect(screen.getByText(content.en.projects.items[0].name)).toBeInTheDocument()
    })

    it('muestra un indicador por proyecto y al pulsarlo muestra ese proyecto', () => {
      renderApp()
      const indicators = screen.getAllByRole('tab')
      expect(indicators.length).toBe(content.es.projects.items.length)
      // El primer indicador está activo por defecto.
      expect(indicators[0]).toHaveAttribute('aria-selected', 'true')
      // Pulsar el segundo indicador muestra el segundo proyecto.
      fireEvent.click(indicators[1])
      expect(screen.getByText(content.es.projects.items[1].name)).toBeInTheDocument()
    })

    it('muestra la tarjeta activa y las vecinas asomando (peek) en el carrusel', () => {
      renderApp()
      // La tarjeta activa siempre está visible.
      expect(screen.getByText(content.es.projects.items[0].name)).toBeInTheDocument()
      // Las tarjetas vecinas (anterior y siguiente) también se renderizan.
      const activeIdx = 0
      const prevIdx = (activeIdx - 1 + content.es.projects.items.length) % content.es.projects.items.length
      const nextIdx = (activeIdx + 1) % content.es.projects.items.length
      expect(screen.getByText(content.es.projects.items[prevIdx].name)).toBeInTheDocument()
      expect(screen.getByText(content.es.projects.items[nextIdx].name)).toBeInTheDocument()
    })
  })

  describe('experiencia', () => {
    it('muestra una entrada por puesto con empresa, rol y fechas', () => {
      renderApp()
      for (const item of content.es.experience.items) {
        expect(screen.getByText(item.company)).toBeInTheDocument()
        expect(screen.getByText(item.role)).toBeInTheDocument()
        expect(screen.getByText(item.dates)).toBeInTheDocument()
      }
    })
  })

  describe('stack', () => {
    it('muestra las etiquetas de nivel localizadas', () => {
      renderApp()
      expect(screen.getAllByText(content.es.stack.levels.production).length).toBeGreaterThan(0)
      expect(screen.getAllByText(content.es.stack.levels.certified).length).toBeGreaterThan(0)
    })

    it('muestra cada tecnología con su nota de evidencia', () => {
      renderApp()
      const first = content.es.stack.groups[0].items[0]
      expect(screen.getByText(first.name)).toBeInTheDocument()
      expect(screen.getByText(first.note)).toBeInTheDocument()
    })
  })
})