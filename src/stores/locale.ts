// ============================================================
// Store de Idioma — Pinia
//
// Idioma inicial, em ordem de prioridade:
//   1. A escolha salva do visitante (localStorage)
//   2. O idioma do navegador: pt-* → PT, qualquer outro → EN
//
// Assim o recrutador de fora cai em inglês, o brasileiro cai
// em português, e quem clica no toggle não precisa clicar de
// novo na próxima visita.
// ============================================================

import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import pt from '@/locales/pt'
import en from '@/locales/en'

export type LocaleCode = 'pt' | 'en'

export const LOCALE_STORAGE_KEY = 'locale'

function isLocaleCode(value: unknown): value is LocaleCode {
  return value === 'pt' || value === 'en'
}

// Regra pura (testável): recebe a escolha salva e a lista de
// idiomas do navegador, devolve o idioma inicial.
export function detectInitialLocale(
  stored: string | null,
  browserLanguages: readonly string[],
): LocaleCode {
  if (isLocaleCode(stored)) return stored
  const preferred = browserLanguages[0]?.toLowerCase() ?? ''
  return preferred.startsWith('pt') ? 'pt' : 'en'
}

// localStorage pode lançar erro (modo privado, cookies bloqueados).
// Nesses casos o site simplesmente não lembra a escolha.
function readStoredLocale(): string | null {
  try {
    return window.localStorage.getItem(LOCALE_STORAGE_KEY)
  } catch {
    return null
  }
}

function writeStoredLocale(code: LocaleCode) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, code)
  } catch {
    // sem persistência — o toggle continua funcionando na sessão
  }
}

function browserLanguages(): readonly string[] {
  if (typeof navigator === 'undefined') return []
  return navigator.languages?.length ? navigator.languages : [navigator.language]
}

export const useLocaleStore = defineStore('locale', () => {
  const currentLocale = ref<LocaleCode>(detectInitialLocale(readStoredLocale(), browserLanguages()))

  // computed: retorna o objeto de tradução correto.
  // Quando currentLocale muda, todos os componentes que
  // dependem de `locale` re-renderizam automaticamente.
  const locale = computed(() => (currentLocale.value === 'pt' ? pt : en))

  // <html lang="..."> acompanha o idioma (leitores de tela e SEO)
  watch(
    currentLocale,
    (code) => {
      document.documentElement.lang = code === 'pt' ? 'pt-BR' : 'en'
    },
    { immediate: true },
  )

  function setLocale(code: LocaleCode) {
    currentLocale.value = code
    // Só salva quando o visitante escolhe — a detecção
    // automática não é gravada, para continuar "seguindo"
    // o navegador até alguém clicar no toggle.
    writeStoredLocale(code)
  }

  function toggleLocale() {
    setLocale(currentLocale.value === 'pt' ? 'en' : 'pt')
  }

  return { currentLocale, locale, setLocale, toggleLocale }
})
