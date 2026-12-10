<!--
  RoadmapOverviewSection — topo da página /roadmap

  Mostra o progresso geral, a semana atual (ou a contagem
  regressiva antes do início) e o projeto contínuo.
  Lê as stores e passa strings prontas para os primitivos.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import { useRoadmapStore } from '@/stores/roadmap'
import { useLocaleStore } from '@/stores/locale'
import { fillTemplate, formatDate } from '@/utils/format'

const roadmapStore = useRoadmapStore()
const { overallProgress, currentWeek, hasStarted, daysUntilStart, startDate, totalHours } =
  storeToRefs(roadmapStore)
const { totalWeeks, project } = roadmapStore

const { locale, currentLocale } = storeToRefs(useLocaleStore())
const t = computed(() => locale.value.roadmap)

const timeline = computed(() =>
  hasStarted.value
    ? fillTemplate(t.value.stats.week, { week: currentWeek.value, total: totalWeeks })
    : fillTemplate(t.value.stats.startsIn, { days: daysUntilStart.value }),
)

const startLabel = computed(() =>
  fillTemplate(t.value.stats.startsOn, { date: formatDate(startDate.value, currentLocale.value) }),
)

const hoursLabel = computed(() => fillTemplate(t.value.stats.hours, { hours: totalHours.value }))
</script>

<template>
  <section class="pt-32 pb-12 px-6">
    <div class="max-w-5xl mx-auto">
      <SectionTitle :title="t.title" :subtitle="t.subtitle" />

      <!-- Números principais -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-dark-surface border border-dark-border rounded-lg p-6">
          <p class="text-4xl font-bold text-neon-green font-mono">{{ overallProgress }}%</p>
          <p class="text-dark-muted text-sm mt-1 mb-4">{{ t.stats.overall }}</p>
          <ProgressBar :value="overallProgress" :label="t.stats.overall" />
        </div>

        <div class="bg-dark-surface border border-dark-border rounded-lg p-6">
          <p class="text-2xl font-bold text-dark-text font-mono">{{ timeline }}</p>
          <p class="text-dark-muted text-sm mt-2">{{ startLabel }}</p>
          <p class="text-dark-muted text-sm">{{ hoursLabel }}</p>
        </div>

        <!-- Projeto contínuo -->
        <div class="bg-dark-surface border border-dark-border rounded-lg p-6">
          <p class="font-mono text-xs text-dark-muted mb-1">{{ t.project.label }}</p>
          <p class="text-2xl font-bold text-neon-cyan font-mono mb-2">{{ project.name }}</p>
          <p class="text-dark-muted text-sm leading-relaxed mb-3">{{ t.project.description }}</p>
          <a
            v-if="project.repoUrl"
            :href="project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="font-mono text-xs text-neon-cyan hover:underline"
          >
            {{ t.project.repo }} →
          </a>
          <p v-else class="font-mono text-xs text-dark-muted">{{ t.project.repoPending }}</p>
        </div>
      </div>

      <!-- Como ler / como o progresso é atualizado -->
      <p
        class="font-mono text-xs text-dark-muted border-l-2 border-neon-green pl-4 leading-relaxed max-w-3xl"
      >
        {{ t.howItWorks }}
      </p>
    </div>
  </section>
</template>
