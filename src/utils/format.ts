// ============================================================
// Helpers de formatação — funções puras, sem Vue
//
// Os textos dos locales usam placeholders como
// 'semana {week} de ~{total}'. fillTemplate troca cada
// {chave} pelo valor correspondente.
// ============================================================

import type { LocaleCode } from '@/stores/locale'

export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}

// 5 de jan. de 2027 · Jan 5, 2027
export function formatDate(date: Date, code: LocaleCode): string {
  return new Intl.DateTimeFormat(code === 'pt' ? 'pt-BR' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}
