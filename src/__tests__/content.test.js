import { describe, it, expect } from 'vitest';
import { content, links, sections } from '../content.js';

// Paridad bilingüe y coherencia de datos. Los nombres de clave son el contrato
// entre content.js y la UI: si una cadena nueva no se añade en ES y EN, el
// cambio de idioma rompe una vista. Estos tests lo detectan en CI.

function flattenKeys(obj, prefix = '') {
  return Object.keys(obj)
    .sort()
    .flatMap((k) => {
      const path = prefix ? `${prefix}.${k}` : k
      const value = obj[k]
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        return flattenKeys(value, path)
      }
      return [path]
    })
}

describe('paridad bilingüe', () => {
  it('ES y EN exponen exactamente las mismas claves', () => {
    expect(flattenKeys(content.en)).toEqual(flattenKeys(content.es))
  })
})

describe('enlaces', () => {
  it('los campos de evidencia están definidos (vacíos marcan pendiente)', () => {
    expect(links).toHaveProperty('linkedin')
    expect(links).toHaveProperty('cv')
    expect(links).toHaveProperty('github')
    expect(links).toHaveProperty('email')
  })
})

describe('secciones del grafo', () => {
  it('cada sección tiene id, hash, tipo y nodo', () => {
    for (const s of sections) {
      expect(s).toHaveProperty('id')
      expect(s).toHaveProperty('hash')
      expect(s).toHaveProperty('type')
      expect(s).toHaveProperty('node')
    }
  })

  it('el rail del contenido tiene una entrada por cada sección', () => {
    expect(content.es.rail).toHaveLength(sections.length)
    expect(content.en.rail).toHaveLength(sections.length)
  })

  it('los ids de sección son únicos', () => {
    const ids = sections.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})