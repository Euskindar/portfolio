import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import App from '../App.jsx';
import { content, links } from '../content.js';

function renderApp() {
  return render(<App />)
}

describe('contacto', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    vi.restoreAllMocks()
  })

  it('muestra el estado pendiente de LinkedIn cuando no hay perfil enlazado', () => {
    // links.linkedin está vacío en content.js
    if (!links.linkedin) {
      renderApp()
      expect(screen.getByText(content.es.contact.linkedinPending)).toBeInTheDocument()
    }
  })

  it('muestra el estado pendiente de CV cuando no hay PDF subido', () => {
    if (!links.cv) {
      renderApp()
      expect(screen.getByText(content.es.contact.cvPending)).toBeInTheDocument()
    }
  })

  it('muestra el correo en el canal Email', () => {
    renderApp()
    // El correo aparece como enlace mailto y en el boton (visually-hidden)
    expect(screen.getAllByText(links.email).length).toBeGreaterThan(0)
  })

  it('copia el correo al pulsar el botón y lo confirma', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.assign(navigator, { clipboard: { writeText } })

    renderApp()
    const copyButton = screen.getByRole('button', { name: /copiar direcci/i })
    fireEvent.click(copyButton)

    expect(writeText).toHaveBeenCalledWith(links.email)
    // "Copiada" aparece dos veces: en el boton y en el role=status
    expect(await screen.findAllByText(content.es.contact.copied)).toHaveLength(2)
  })
})