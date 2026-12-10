<script setup lang="ts">
// RoadmapView.vue — Página /roadmap
// Monta as seções do roadmap em sequência (mesmo padrão da HomeView).

import RoadmapOverviewSection from '@/components/sections/RoadmapOverviewSection.vue'
import RoadmapPhasesSection from '@/components/sections/RoadmapPhasesSection.vue'
</script>

<template>
  <div>
    <RoadmapOverviewSection />
    <RoadmapPhasesSection />
  </div>
</template>
