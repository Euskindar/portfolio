import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import App from '../App.jsx';
import { content } from '../content.js';

function renderApp() {
  return render(<App />)
}

describe('App', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.lang = ''
    document.title = ''
  })

  it('renderiza el nombre del repositorio', () => {
    renderApp()
    expect(screen.getByText(/portfolio/i)).toBeInTheDocument()
  })

  describe('idioma', () => {
    it('arranca en español por defecto', () => {
      renderApp()
      expect(screen.getByText(new RegExp(content.es.hero.title[0]))).toBeInTheDocument()
      expect(document.documentElement.lang).toBe('es')
    })

    it('cambia a inglés al pulsar el conmutador y actualiza el documento', () => {
      renderApp()
      const langSwitch = screen.getByRole('button', { name: /cambiar a ingl/i })
      fireEvent.click(langSwitch)

      expect(screen.getByText(new RegExp(content.en.hero.title[0]))).toBeInTheDocument()
      expect(document.documentElement.lang).toBe('en')
      expect(window.localStorage.getItem('portfolio:lang')).toBe('en')
    })

    it('vuelve a español al pulsar el conmutador otra vez', () => {
      renderApp()
      const langSwitch = screen.getByRole('button', { name: /cambiar a ingl/i })
      fireEvent.click(langSwitch)

      // En inglés el conmutador etiqueta "Switch to English"; pulsarlo vuelve a ES
      const backToEs = screen.getByRole('button', { name: /switch to english/i })
      fireEvent.click(backToEs)

      expect(screen.getByText(new RegExp(content.es.hero.title[0]))).toBeInTheDocument()
      expect(document.documentElement.lang).toBe('es')
    })
  })

  describe('tema', () => {
    it('arranca en claro si no hay data-theme', () => {
      renderApp()
      const themeSwitch = screen.getByRole('switch')
      expect(themeSwitch).toHaveAttribute('aria-checked', 'false')
    })

    it('cambia a oscuro al pulsar el conmutador', () => {
      renderApp()
      const themeSwitch = screen.getByRole('switch')
      fireEvent.click(themeSwitch)

      expect(themeSwitch).toHaveAttribute('aria-checked', 'true')
      expect(document.documentElement.dataset.theme).toBe('dark')
    })
  })

  describe('URL limpia (S12)', () => {
    it('al pulsar "Ver el trabajo" no deja hash en la URL', () => {
      renderApp()
      const verElTrabajo = screen.getByText(content.es.hero.secondary)
      fireEvent.click(verElTrabajo)

      // La URL debe seguir siendo la base, sin hash
      expect(window.location.hash).toBe('')
    })

    it('al pulsar un enlace del rail no deja hash en la URL', () => {
      renderApp()
      // El rail usa "Proyectos" como label; buscar el enlace dentro del rail
      const rail = screen.getByRole('navigation', { name: /grafo de commits/i })
      const railLink = rail.querySelector('a.commit')
      fireEvent.click(railLink)

      expect(window.location.hash).toBe('')
    })
  })
})