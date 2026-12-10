<!--
  NowLearningSection — bloco "Aprendendo agora" na home

  Uma faixa compacta logo depois do Hero: fase atual, progresso
  e semana do roadmap, com link para a página completa.

  Conceito: <RouterLink> em vez de <a href>.
  O RouterLink troca de rota sem recarregar a página (SPA) —
  o <a> comum faria o navegador baixar o site de novo.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import { useRoadmapStore } from '@/stores/roadmap'
import { useLocaleStore } from '@/stores/locale'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { fillTemplate, formatDate } from '@/utils/format'

const roadmapStore = useRoadmapStore()
const { currentPhase, overallProgress, currentWeek, hasStarted, startDate } =
  storeToRefs(roadmapStore)
const { totalWeeks } = roadmapStore

const { locale, currentLocale } = storeToRefs(useLocaleStore())
const t = computed(() => locale.value.nowLearning)

const { el, isVisible } = useScrollReveal({ delay: 100 })

const phaseLabel = computed(() =>
  fillTemplate(t.value.phase, { n: currentPhase.value?.number ?? 0 }),
)

const timeline = computed(() =>
  hasStarted.value
    ? fillTemplate(t.value.week, { week: currentWeek.value, total: totalWeeks })
    : fillTemplate(t.value.startsOn, { date: formatDate(startDate.value, currentLocale.value) }),
)
</script>

<template>
  <section
    v-if="currentPhase"
    id="aprendendo"
    ref="el"
    :class="[
      'py-16 px-6 transition-all duration-700',
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
    ]"
  >
    <div
      class="max-w-5xl mx-auto bg-dark-surface border border-neon-green/40 rounded-lg p-6 md:p-8"
    >
      <p class="font-mono text-neon-green text-sm mb-4">
        &gt; {{ t.title.toLowerCase() }}<span class="animate-blink">_</span>
      </p>

      <div class="flex flex-col md:flex-row md:items-end gap-6">
        <div class="flex-1">
          <p class="font-mono text-xs text-dark-muted mb-1">{{ phaseLabel }} · {{ timeline }}</p>
          <h2 class="text-2xl md:text-3xl font-bold text-dark-text mb-2">
            {{ currentPhase.title }}
          </h2>
          <p class="text-dark-muted text-sm leading-relaxed max-w-2xl">
            {{ currentPhase.summary }}
          </p>
        </div>

        <RouterLink
          to="/roadmap"
          class="font-mono text-sm border border-neon-green text-neon-green px-4 py-2 rounded hover:bg-neon-green hover:text-dark-bg transition-colors duration-200 self-start md:self-auto whitespace-nowrap"
        >
          {{ t.cta }} →
        </RouterLink>
      </div>

      <div class="flex items-center gap-3 mt-6">
        <ProgressBar :value="overallProgress" :label="t.overall" />
        <span class="font-mono text-xs text-dark-muted whitespace-nowrap">
          {{ overallProgress }}% {{ t.overall }}
        </span>
      </div>
    </div>
  </section>
</template>
