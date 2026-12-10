<!--
  RoadmapPhasesSection — lista das fases do roadmap

  A store já entrega as fases resolvidas no idioma ativo.
  Esta seção só decide qual é a atual e repassa os rótulos
  para o primitivo RoadmapPhaseCard.

  Conceito: :key="phase.id" (estável) — ao trocar o idioma,
  o Vue reaproveita os mesmos cards e só atualiza os textos.
  Por isso a fase que o visitante abriu continua aberta.
  Uma key que mudasse com o idioma recriaria os cards e
  fecharia tudo de novo.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import RoadmapPhaseCard from '@/components/ui/RoadmapPhaseCard.vue'
import { useRoadmapStore } from '@/stores/roadmap'
import { useLocaleStore } from '@/stores/locale'

const { phases, currentPhase } = storeToRefs(useRoadmapStore())
const { locale } = storeToRefs(useLocaleStore())
const t = computed(() => locale.value.roadmap)
</script>

<template>
  <section class="pb-24 px-6">
    <div class="max-w-5xl mx-auto">
      <SectionTitle :title="t.phases.title" :subtitle="t.phases.subtitle" />

      <!-- Linha do tempo: borda à esquerda + cards -->
      <ol class="flex flex-col gap-6 border-l border-dark-border pl-6 md:pl-8">
        <li v-for="phase in phases" :key="phase.id" class="relative">
          <!-- Marcador na linha do tempo -->
          <span
            class="absolute -left-[31px] md:-left-[39px] top-7 w-3 h-3 rounded-full border-2"
            :class="
              phase.status === 'done'
                ? 'bg-neon-green border-neon-green'
                : phase.id === currentPhase?.id
                  ? 'bg-dark-bg border-neon-green'
                  : 'bg-dark-bg border-dark-border'
            "
            aria-hidden="true"
          ></span>

          <RoadmapPhaseCard
            :phase="phase"
            :labels="t.phaseCard"
            :is-current="phase.id === currentPhase?.id"
          />
        </li>
      </ol>
    </div>
  </section>
</template>
