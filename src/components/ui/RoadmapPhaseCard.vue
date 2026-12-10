<!--
  RoadmapPhaseCard — card de uma fase do roadmap

  Primitivo UI: recebe a fase já resolvida (strings planas +
  progresso calculado) e os rótulos traduzidos via props.
  Não acessa store nenhuma — quem decide o que mostrar é a
  RoadmapPhasesSection.

  Conceitos:
  - ref() inicializado a partir de uma prop: a fase atual
    começa aberta, as outras fechadas. Depois disso o estado
    é local do card (não reage mais à prop — e tudo bem).
  - aria-expanded / aria-controls: o botão avisa leitores de
    tela se a lista está aberta e qual elemento ele controla.
-->
<script setup lang="ts">
import { ref, computed } from 'vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'
import { fillTemplate } from '@/utils/format'
import type { Locale } from '@/locales/pt'
import type { RoadmapPhase, RoadmapItemKind, RoadmapItemStatus } from '@/types'

const props = defineProps<{
  phase: RoadmapPhase
  labels: Locale['roadmap']['phaseCard']
  isCurrent: boolean
}>()

const isOpen = ref(props.isCurrent)
const itemsId = computed(() => `phase-${props.phase.id}-items`)

const estimate = computed(() =>
  fillTemplate(props.labels.estimate, {
    hours: props.phase.estimatedHours,
    weeks: props.phase.estimatedWeeks,
  }),
)

const hasLinks = computed(() => Boolean(props.phase.links?.code || props.phase.links?.post))

// Classes completas (nunca template string) — o Tailwind só
// gera no build as classes que encontra escritas por inteiro.
const statusPillClass = computed(() => {
  if (props.phase.status === 'done') return 'border-neon-green text-neon-green'
  if (props.phase.status === 'active') return 'border-neon-cyan text-neon-cyan'
  return 'border-dark-border text-dark-muted'
})

const cardClass = computed(() => {
  if (props.isCurrent) return 'border-neon-green shadow-[0_0_24px_rgba(0,255,135,0.08)]'
  if (props.phase.status === 'done') return 'border-neon-green/40'
  return 'border-dark-border'
})

function kindClass(kind: RoadmapItemKind): string {
  if (kind === 'study') return 'text-neon-cyan border-neon-cyan/40'
  if (kind === 'build') return 'text-neon-green border-neon-green/40'
  return 'text-neon-purple border-neon-purple/40'
}

function itemTitleClass(status: RoadmapItemStatus): string {
  if (status === 'done') return 'text-dark-muted line-through decoration-neon-green/60'
  if (status === 'doing') return 'text-dark-text'
  return 'text-dark-text/90'
}
</script>

<template>
  <article
    class="bg-dark-surface border rounded-lg p-6 transition-colors duration-300"
    :class="cardClass"
  >
    <!-- Cabeçalho -->
    <div class="flex flex-wrap items-center gap-3 mb-3">
      <span class="font-mono text-xs text-dark-muted uppercase tracking-wider">
        {{ labels.phase }} {{ phase.number }}
      </span>
      <span class="font-mono text-xs border rounded-full px-2 py-0.5" :class="statusPillClass">
        {{ labels.status[phase.status] }}
      </span>
      <span
        v-if="isCurrent"
        class="font-mono text-xs bg-neon-green text-dark-bg rounded-full px-2 py-0.5"
      >
        {{ labels.current }}
      </span>
      <span class="font-mono text-xs text-dark-muted ml-auto">{{ estimate }}</span>
    </div>

    <h3 class="text-xl font-semibold text-dark-text mb-2">{{ phase.title }}</h3>
    <p class="text-dark-muted text-sm leading-relaxed mb-4">{{ phase.summary }}</p>

    <p class="text-sm mb-5">
      <span class="font-mono text-neon-green">{{ labels.deliverable }} →</span>
      <span class="text-dark-text ml-1.5">{{ phase.deliverable }}</span>
    </p>

    <!-- Progresso -->
    <div class="flex items-center gap-3">
      <ProgressBar :value="phase.progress" :label="`${labels.phase} ${phase.number}`" size="sm" />
      <span class="font-mono text-xs text-dark-muted w-10 text-right">{{ phase.progress }}%</span>
    </div>

    <!-- Provas da fase concluída -->
    <div v-if="hasLinks" class="flex flex-wrap gap-3 mt-5">
      <a
        v-if="phase.links?.code"
        :href="phase.links.code"
        target="_blank"
        rel="noopener noreferrer"
        class="font-mono text-xs border border-neon-green text-neon-green px-3 py-1.5 rounded hover:bg-neon-green hover:text-dark-bg transition-colors duration-200"
      >
        {{ labels.links.code }} →
      </a>
      <a
        v-if="phase.links?.post"
        :href="phase.links.post"
        target="_blank"
        rel="noopener noreferrer"
        class="font-mono text-xs border border-neon-purple text-neon-purple px-3 py-1.5 rounded hover:bg-neon-purple hover:text-dark-bg transition-colors duration-200"
      >
        {{ labels.links.post }} →
      </a>
    </div>

    <!-- Itens -->
    <button
      type="button"
      class="font-mono text-xs text-dark-muted hover:text-neon-green transition-colors duration-200 mt-5"
      :aria-expanded="isOpen"
      :aria-controls="itemsId"
      @click="isOpen = !isOpen"
    >
      {{ isOpen ? '▾' : '▸' }} {{ isOpen ? labels.hideItems : labels.showItems }} ({{
        phase.items.length
      }})
    </button>

    <ul v-show="isOpen" :id="itemsId" class="mt-4 flex flex-col gap-3">
      <li v-for="item in phase.items" :key="item.id" class="flex gap-3">
        <!-- Ícone de status -->
        <span class="mt-0.5 w-4 shrink-0 font-mono text-sm leading-5" aria-hidden="true">
          <span v-if="item.status === 'done'" class="text-neon-green">✓</span>
          <span v-else-if="item.status === 'doing'" class="text-neon-cyan animate-pulse">●</span>
          <span v-else class="text-dark-muted">○</span>
        </span>
        <span class="sr-only">{{ labels.itemStatus[item.status] }}:</span>

        <div class="flex-1 min-w-0">
          <p class="text-sm leading-5">
            <span
              class="font-mono text-[10px] uppercase tracking-wider border rounded px-1.5 py-0.5 mr-2 align-middle"
              :class="kindClass(item.kind)"
            >
              {{ labels.kinds[item.kind] }}
            </span>
            <span :class="itemTitleClass(item.status)">{{ item.title }}</span>
          </p>

          <ul v-if="item.resources?.length" class="mt-1.5 flex flex-col gap-1">
            <li v-for="resource in item.resources" :key="resource.url">
              <a
                :href="resource.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-xs text-dark-muted hover:text-neon-cyan transition-colors duration-200 break-words"
              >
                ↗ {{ resource.title }}
              </a>
            </li>
          </ul>
        </div>
      </li>
    </ul>
  </article>
</template>
