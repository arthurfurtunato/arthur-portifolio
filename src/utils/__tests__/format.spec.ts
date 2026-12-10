import { describe, it, expect } from 'vitest'
import { fillTemplate, formatDate } from '@/utils/format'

describe('fillTemplate', () => {
  it('troca cada {chave} pelo valor', () => {
    expect(fillTemplate('semana {week} de ~{total}', { week: 3, total: 50 })).toBe(
      'semana 3 de ~50',
    )
  })

  it('mantém placeholders sem valor (facilita achar o erro na tela)', () => {
    expect(fillTemplate('{a} e {b}', { a: 1 })).toBe('1 e {b}')
  })
})

describe('formatDate', () => {
  const date = new Date(2027, 0, 5)

  it('formata em inglês', () => {
    expect(formatDate(date, 'en')).toBe('Jan 5, 2027')
  })

  it('formata em português', () => {
    expect(formatDate(date, 'pt')).toMatch(/5 de jan\.? de 2027/)
  })
})
