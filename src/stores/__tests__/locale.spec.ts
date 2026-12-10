import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { detectInitialLocale, useLocaleStore, LOCALE_STORAGE_KEY } from '@/stores/locale'

describe('detectInitialLocale', () => {
  it('a escolha salva tem prioridade sobre o navegador', () => {
    expect(detectInitialLocale('en', ['pt-BR'])).toBe('en')
    expect(detectInitialLocale('pt', ['en-US'])).toBe('pt')
  })

  it('navegador em português → PT', () => {
    expect(detectInitialLocale(null, ['pt-BR', 'en'])).toBe('pt')
    expect(detectInitialLocale(null, ['pt'])).toBe('pt')
    expect(detectInitialLocale(null, ['PT-pt'])).toBe('pt')
  })

  it('qualquer outro idioma → EN', () => {
    expect(detectInitialLocale(null, ['en-US'])).toBe('en')
    expect(detectInitialLocale(null, ['es-ES', 'pt-BR'])).toBe('en')
    expect(detectInitialLocale(null, [])).toBe('en')
  })

  it('ignora valor salvo inválido', () => {
    expect(detectInitialLocale('fr', ['pt-BR'])).toBe('pt')
  })
})

describe('useLocaleStore', () => {
  beforeEach(() => {
    window.localStorage.clear()
    setActivePinia(createPinia())
  })

  it('salva a escolha ao alternar o idioma', () => {
    const store = useLocaleStore()
    const initial = store.currentLocale
    store.toggleLocale()
    expect(store.currentLocale).not.toBe(initial)
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe(store.currentLocale)
  })

  it('não salva nada só por detectar o idioma', () => {
    useLocaleStore()
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBeNull()
  })

  it('usa a escolha salva numa nova visita', () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, 'pt')
    expect(useLocaleStore().currentLocale).toBe('pt')
  })

  it('atualiza o lang do <html>', async () => {
    const store = useLocaleStore()
    store.setLocale('pt')
    await Promise.resolve()
    expect(document.documentElement.lang).toBe('pt-BR')
  })
})
