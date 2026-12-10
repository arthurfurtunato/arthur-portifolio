import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import {
  calcPhaseProgress,
  calcPhaseStatus,
  calcOverallProgress,
  findCurrentPhaseIndex,
  calcCurrentWeek,
  calcDaysUntilStart,
  calcEstimatedWeeks,
  parseLocalDate,
  useRoadmapStore,
} from '@/stores/roadmap'
import { useLocaleStore } from '@/stores/locale'
import { roadmap } from '@/data/roadmap'
import type { RoadmapItemData, RoadmapItemStatus, RoadmapPhaseData } from '@/types'

function item(status: RoadmapItemStatus, id = Math.random().toString()): RoadmapItemData {
  return { id, kind: 'study', status, title: { pt: 'x', en: 'x' } }
}

function phase(id: string, hours: number, statuses: RoadmapItemStatus[]): RoadmapPhaseData {
  return {
    id,
    number: 0,
    title: { pt: id, en: id },
    summary: { pt: '', en: '' },
    deliverable: { pt: '', en: '' },
    estimatedHours: hours,
    items: statuses.map((s) => item(s)),
  }
}

describe('calcPhaseProgress', () => {
  it('conta só itens done', () => {
    expect(calcPhaseProgress([item('done'), item('doing'), item('todo'), item('todo')])).toBe(25)
  })

  it('arredonda para inteiro', () => {
    expect(calcPhaseProgress([item('done'), item('todo'), item('todo')])).toBe(33)
  })

  it('fase sem itens é 0%', () => {
    expect(calcPhaseProgress([])).toBe(0)
  })
})

describe('calcPhaseStatus', () => {
  it('upcoming quando nada começou', () => {
    expect(calcPhaseStatus([item('todo'), item('todo')])).toBe('upcoming')
  })

  it('active quando algum item está em andamento ou concluído', () => {
    expect(calcPhaseStatus([item('doing'), item('todo')])).toBe('active')
    expect(calcPhaseStatus([item('done'), item('todo')])).toBe('active')
  })

  it('done só quando todos estão concluídos', () => {
    expect(calcPhaseStatus([item('done'), item('done')])).toBe('done')
  })

  it('fase vazia não conta como concluída', () => {
    expect(calcPhaseStatus([])).toBe('upcoming')
  })
})

describe('calcOverallProgress', () => {
  it('pondera pelas horas de cada fase', () => {
    const phases = [phase('a', 10, ['done']), phase('b', 30, ['todo'])]
    // 10h concluídas de 40h = 25%, não 50% (média simples)
    expect(calcOverallProgress(phases)).toBe(25)
  })
})

describe('findCurrentPhaseIndex', () => {
  it('é a primeira fase não concluída', () => {
    const phases = [phase('a', 1, ['done']), phase('b', 1, ['todo']), phase('c', 1, ['todo'])]
    expect(findCurrentPhaseIndex(phases)).toBe(1)
  })

  it('com tudo concluído, fica na última', () => {
    const phases = [phase('a', 1, ['done']), phase('b', 1, ['done'])]
    expect(findCurrentPhaseIndex(phases)).toBe(1)
  })
})

describe('datas', () => {
  it('parseLocalDate usa o fuso local (não UTC)', () => {
    const date = parseLocalDate('2027-01-05')
    expect(date.getFullYear()).toBe(2027)
    expect(date.getMonth()).toBe(0)
    expect(date.getDate()).toBe(5)
  })

  it('semana 0 antes do início', () => {
    expect(calcCurrentWeek('2027-01-05', new Date(2027, 0, 4))).toBe(0)
  })

  it('semana 1 no dia do início e nos 6 dias seguintes', () => {
    expect(calcCurrentWeek('2027-01-05', new Date(2027, 0, 5))).toBe(1)
    expect(calcCurrentWeek('2027-01-05', new Date(2027, 0, 11, 23, 59))).toBe(1)
  })

  it('semana 2 a partir do 8º dia', () => {
    expect(calcCurrentWeek('2027-01-05', new Date(2027, 0, 12))).toBe(2)
  })

  it('não limita o total: atraso aparece como semana > 50', () => {
    expect(calcCurrentWeek('2027-01-05', new Date(2028, 0, 25))).toBe(56)
  })

  it('dias até o início, e 0 depois que começou', () => {
    expect(calcDaysUntilStart('2027-01-05', new Date(2026, 11, 26))).toBe(10)
    expect(calcDaysUntilStart('2027-01-05', new Date(2027, 2, 1))).toBe(0)
  })

  it('semanas estimadas arredondam para cima', () => {
    expect(calcEstimatedWeeks(30, 4)).toBe(8)
    expect(calcEstimatedWeeks(12, 4)).toBe(3)
  })
})

describe('useRoadmapStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('resolve os textos no idioma ativo', () => {
    const locale = useLocaleStore()
    const store = useRoadmapStore()

    locale.setLocale('en')
    expect(store.phases[1]?.title).toBe('How LLMs work')

    locale.setLocale('pt')
    expect(store.phases[1]?.title).toBe('Como LLMs funcionam')
  })

  it('mostra a contagem regressiva antes do início', () => {
    const store = useRoadmapStore()
    store.setToday(new Date(2026, 11, 26))
    expect(store.hasStarted).toBe(false)
    expect(store.daysUntilStart).toBe(10)
  })
})

// ------------------------------------------------------------
// Integridade do arquivo de dados — protege as edições à mão
// ------------------------------------------------------------
describe('src/data/roadmap.ts', () => {
  const allItems = roadmap.phases.flatMap((p) => p.items)

  it('ids de fases e itens são únicos', () => {
    const phaseIds = roadmap.phases.map((p) => p.id)
    expect(new Set(phaseIds).size).toBe(phaseIds.length)
    const itemIds = allItems.map((i) => i.id)
    expect(new Set(itemIds).size).toBe(itemIds.length)
  })

  it('fases numeradas em sequência a partir de 0', () => {
    expect(roadmap.phases.map((p) => p.number)).toEqual(roadmap.phases.map((_, i) => i))
  })

  it('todo texto tem versão PT e EN preenchidas', () => {
    const texts = [
      ...roadmap.phases.flatMap((p) => [p.title, p.summary, p.deliverable]),
      ...allItems.map((i) => i.title),
    ]
    for (const text of texts) {
      expect(text.pt.trim()).not.toBe('')
      expect(text.en.trim()).not.toBe('')
    }
  })

  it('todo link é https', () => {
    const urls = [
      ...allItems.flatMap((i) => i.resources ?? []).map((r) => r.url),
      ...roadmap.phases.flatMap((p) => [p.links?.code, p.links?.post]).filter(Boolean),
      roadmap.project.repoUrl,
    ].filter((url): url is string => Boolean(url))
    for (const url of urls) expect(url).toMatch(/^https:\/\//)
  })

  it('toda fase termina com o post (share)', () => {
    for (const p of roadmap.phases) expect(p.items[p.items.length - 1]?.kind).toBe('share')
  })

  it('a data de início é uma data ISO válida', () => {
    expect(roadmap.startDate).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(Number.isNaN(parseLocalDate(roadmap.startDate).getTime())).toBe(false)
  })
})
