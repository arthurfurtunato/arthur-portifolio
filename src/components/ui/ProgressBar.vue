<script setup lang="ts">
// ProgressBar.vue — Barra de progresso neon
//
// Conceito: computed a partir de props.
// O clamp garante 0–100 mesmo se alguém passar 120 ou -5.
// role="progressbar" + aria-valuenow fazem leitores de tela
// anunciarem o percentual.

import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    label: string
    size?: 'sm' | 'md'
  }>(),
  {
    size: 'md',
  },
)

const clamped = computed(() => Math.min(100, Math.max(0, props.value)))
</script>

<template>
  <div
    role="progressbar"
    :aria-valuenow="clamped"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-label="label"
    class="w-full bg-dark-border rounded-full overflow-hidden"
    :class="size === 'sm' ? 'h-1.5' : 'h-2.5'"
  >
    <!-- v-if: com 0% o brilho (shadow) apareceria como um ponto solto -->
    <div
      v-if="clamped > 0"
      class="h-full bg-neon-green rounded-full transition-all duration-700 shadow-[0_0_8px_var(--color-neon-green)]"
      :style="{ width: `${clamped}%` }"
    ></div>
  </div>
</template>
