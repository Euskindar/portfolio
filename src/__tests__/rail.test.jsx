import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import App from '../App.jsx';
import { content, sections } from '../content.js';

function renderApp() {
  return render(<App />)
}

describe('rail de commits', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  it('muestra un enlace por cada seccion con su ancla', () => {
    renderApp()
    sections.forEach((section, index) => {
      // El nombre accesible del link del rail es su label (texto visible)
      const label = content.es.rail[index].label
      const link = screen.getByRole('link', { name: new RegExp(label, 'i') })
      expect(link).toBeInTheDocument()
      expect(link).toHaveAttribute('href', `#${section.id}`)
    })
  })

  it('muestra el hash y el tipo de cada commit', () => {
    renderApp()
    // El rail muestra "<hash> · <tipo>" como texto completo del commit__hash.
    for (const section of sections) {
      const full = `${section.hash} · ${section.type}`
      expect(screen.getByText(full)).toBeInTheDocument()
    }
  })

  it('traduce el rail al cambiar de idioma', () => {
    renderApp()
    expect(screen.getByText(content.es.rail[0].label)).toBeInTheDocument()

    const langSwitch = screen.getByRole('button', { name: /cambiar a ingl/i })
    fireEvent.click(langSwitch)

    expect(screen.getByText(content.en.rail[0].label)).toBeInTheDocument()
  })
})