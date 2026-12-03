import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ContactSection } from '../components/ContactSection';
import { content, links } from '../content';

function renderContactSection(props = {}) {
  return render(
    <ContactSection
      head={{ kicker: 'contacto', hash: 'contacto', type: 'feature', titleId: 'contacto-title', title: content.es.contact.title, intro: content.es.contact.intro }}
      t={content.es}
      copied={false}
      copyEmail={vi.fn()}
      {...props}
    />
  )
}

function renderContactSectionEN(props = {}) {
  return render(
    <ContactSection
      head={{ kicker: 'contacto', hash: 'contacto', type: 'feature', titleId: 'contacto-title', title: content.en.contact.title, intro: content.en.contact.intro }}
      t={content.en}
      copied={false}
      copyEmail={vi.fn()}
      {...props}
    />
  )
}

describe('ContactSection', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('renderiza el encabezado de la sección', () => {
    renderContactSection()
    expect(screen.getByText(content.es.contact.title)).toBeInTheDocument()
  })

  it('muestra el enlace mailto del correo', () => {
    renderContactSection()
    const mailtoLink = screen.getByRole('link', { name: /correo/i })
    expect(mailtoLink).toHaveAttribute('href', `mailto:${links.email}`)
  })

  it('muestra el botón de copiar email', () => {
    renderContactSection()
    expect(screen.getByRole('button', { name: /copiar email/i })).toBeInTheDocument()
  })

  it('muestra el enlace de LinkedIn cuando links.linkedin existe', () => {
    renderContactSection()
    const linkedinLink = screen.getByRole('link', { name: /linkedin/i })
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/julen-perez-hernandez')
  })

  it('muestra el estado pendiente de CV cuando links.cv es null', () => {
    renderContactSection()
    expect(screen.getByText(content.es.contact.cvPending)).toBeInTheDocument()
  })

  it('muestra el enlace a GitHub', () => {
    renderContactSection()
    const githubLink = screen.getByRole('link', { name: /euskindar/i })
    expect(githubLink).toHaveAttribute('href', links.github)
  })

  it('muestra el estado pendiente de CV cuando links.cv es null', () => {
    renderContactSection()
    expect(screen.getByText(content.es.contact.cvPending)).toBeInTheDocument()
  })

  it('muestra el botón de volver al inicio del historial', () => {
    renderContactSection()
    expect(screen.getByRole('link', { name: /volver al inicio/i })).toHaveAttribute('href', '#perfil')
  })

  describe('idioma', () => {
    it('renderiza en inglés cuando se pasa content.en', () => {
      renderContactSectionEN()
      expect(screen.getByText(content.en.contact.title)).toBeInTheDocument()
    })
  })
})
