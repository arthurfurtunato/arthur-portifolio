// ============================================================
// Store do Roadmap — Pinia
//
// O conteúdo mora em src/data/roadmap.ts (dados puros).
// Esta store só DERIVA coisas a partir dele:
//   - resolve LocalizedString → string no idioma ativo
//   - calcula progresso e status de cada fase
//   - descobre a fase atual e a semana atual
//
// As regras de cálculo são funções puras exportadas abaixo.
// Assim dá para testá-las sem montar componente nem Pinia
// (ver src/stores/__tests__/roadmap.spec.ts) — igual a testar
// um service sem subir o controller no backend.
// ============================================================

import { ref, computed } from 'vue'
import { defineStore, storeToRefs } from 'pinia'
import { roadmap } from '@/data/roadmap'
import { useLocaleStore } from '@/stores/locale'
import type {
  LocalizedString,
  RoadmapItemData,
  RoadmapPhase,
  RoadmapPhaseData,
  RoadmapPhaseStatus,
} from '@/types'

const MS_PER_DAY = 24 * 60 * 60 * 1000

// ------------------------------------------------------------
// Regras puras
// ------------------------------------------------------------

// Percentual de itens concluídos (0–100). "doing" não conta.
export function calcPhaseProgress(items: RoadmapItemData[]): number {
  if (items.length === 0) return 0
  const done = items.filter((item) => item.status === 'done').length
  return Math.round((done / items.length) * 100)
}

// done: tudo concluído · active: algo começou · upcoming: nada começou
export function calcPhaseStatus(items: RoadmapItemData[]): RoadmapPhaseStatus {
  if (items.length > 0 && items.every((item) => item.status === 'done')) return 'done'
  if (items.some((item) => item.status !== 'todo')) return 'active'
  return 'upcoming'
}

// Progresso geral ponderado pelas horas: concluir a fase de
// RAG (35h) pesa mais que concluir o setup (12h).
export function calcOverallProgress(phases: RoadmapPhaseData[]): number {
  const totalHours = phases.reduce((sum, phase) => sum + phase.estimatedHours, 0)
  if (totalHours === 0) return 0
  const doneHours = phases.reduce(
    (sum, phase) => sum + (calcPhaseProgress(phase.items) / 100) * phase.estimatedHours,
    0,
  )
  return Math.round((doneHours / totalHours) * 100)
}

// A fase atual é a primeira que ainda não foi concluída.
// Com tudo concluído, a última fase continua sendo exibida.
export function findCurrentPhaseIndex(phases: RoadmapPhaseData[]): number {
  const index = phases.findIndex((phase) => calcPhaseStatus(phase.items) !== 'done')
  return index === -1 ? phases.length - 1 : index
}

// 'YYYY-MM-DD' → Date à meia-noite no fuso LOCAL.
// (new Date('2027-01-05') seria meia-noite UTC, que no Brasil
// ainda é dia 4 às 21h.)
export function parseLocalDate(iso: string): Date {
  const [year = 0, month = 1, day = 1] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

// Semana 1 começa no startDate. Antes disso, semana 0.
// Sem limite superior: se passar das ~50 semanas, a página
// mostra a verdade (ex: semana 54) em vez de esconder.
export function calcCurrentWeek(startDate: string, today: Date): number {
  const days = Math.round(
    (startOfDay(today).getTime() - parseLocalDate(startDate).getTime()) / MS_PER_DAY,
  )
  if (days < 0) return 0
  return Math.floor(days / 7) + 1
}

export function calcDaysUntilStart(startDate: string, today: Date): number {
  const days = Math.round(
    (parseLocalDate(startDate).getTime() - startOfDay(today).getTime()) / MS_PER_DAY,
  )
  return Math.max(days, 0)
}

export function calcEstimatedWeeks(hours: number, hoursPerWeek: number): number {
  return Math.ceil(hours / hoursPerWeek)
}

// ------------------------------------------------------------
// Store
// ------------------------------------------------------------

export const useRoadmapStore = defineStore('roadmap', () => {
  const { currentLocale } = storeToRefs(useLocaleStore())

  // "Hoje" fica num ref para que os testes possam controlar a data
  const today = ref(new Date())

  const t = (text: LocalizedString) => text[currentLocale.value]

  const phases = computed<RoadmapPhase[]>(() =>
    roadmap.phases.map((phase) => ({
      ...phase,
      title: t(phase.title),
      summary: t(phase.summary),
      deliverable: t(phase.deliverable),
      items: phase.items.map((item) => ({ ...item, title: t(item.title) })),
      progress: calcPhaseProgress(phase.items),
      status: calcPhaseStatus(phase.items),
      estimatedWeeks: calcEstimatedWeeks(phase.estimatedHours, roadmap.hoursPerWeek),
    })),
  )

  const currentPhase = computed<RoadmapPhase | undefined>(
    () => phases.value[findCurrentPhaseIndex(roadmap.phases)],
  )

  const overallProgress = computed(() => calcOverallProgress(roadmap.phases))

  const totalHours = computed(() =>
    roadmap.phases.reduce((sum, phase) => sum + phase.estimatedHours, 0),
  )

  const currentWeek = computed(() => calcCurrentWeek(roadmap.startDate, today.value))
  const hasStarted = computed(() => currentWeek.value > 0)
  const daysUntilStart = computed(() => calcDaysUntilStart(roadmap.startDate, today.value))
  const startDate = computed(() => parseLocalDate(roadmap.startDate))

  const totalWeeks = roadmap.totalWeeks
  const hoursPerWeek = roadmap.hoursPerWeek
  const project = roadmap.project

  function setToday(date: Date) {
    today.value = date
  }

  return {
    phases,
    currentPhase,
    overallProgress,
    totalHours,
    currentWeek,
    hasStarted,
    daysUntilStart,
    startDate,
    totalWeeks,
    hoursPerWeek,
    project,
    setToday,
  }
})
