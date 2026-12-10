<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import type { RouteLocationRaw } from 'vue-router'
import { useWindowScroll } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { useLocaleStore } from '@/stores/locale'

const { y } = useWindowScroll()
const isScrolled = computed(() => y.value > 60)
const mobileMenuOpen = ref(false)

function toggleMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMenu() {
  mobileMenuOpen.value = false
}

// Locale: storeToRefs para reatividade, toggleLocale direto da store
const localeStore = useLocaleStore()
const { locale, currentLocale } = storeToRefs(localeStore)
const { toggleLocale } = localeStore

// navLinks como computed: atualiza automaticamente quando o idioma muda.
//
// Com a rota /roadmap, um href="#sobre" puro deixaria de funcionar:
// em /roadmap ele procuraria #sobre NA PÁGINA DO ROADMAP. Por isso as
// âncoras apontam para a home ({ path: '/', hash }) via RouterLink —
// o scrollBehavior do router faz o scroll suave até a seção.
interface NavLink {
  key: string
  label: string
  to: RouteLocationRaw
}

const navLinks = computed<NavLink[]>(() => [
  { key: 'about', label: locale.value.nav.about, to: { path: '/', hash: '#sobre' } },
  { key: 'projects', label: locale.value.nav.projects, to: { path: '/', hash: '#projetos' } },
  { key: 'experience', label: locale.value.nav.experience, to: { path: '/', hash: '#experiencia' } },
  { key: 'roadmap', label: locale.value.nav.roadmap, to: { name: 'roadmap' } },
])

// Destaque só para o Roadmap: as âncoras da home são todas a
// mesma rota ('/'), então o "ativo" automático do RouterLink
// acenderia as três ao mesmo tempo.
const route = useRoute()
function isActive(link: NavLink) {
  return link.key === 'roadmap' && route.name === 'roadmap'
}
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled
      ? 'bg-dark-bg/90 backdrop-blur-md border-b border-dark-border'
      : 'bg-transparent'"
  >
    <div class="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
      <!-- Logo / nome -->
      <RouterLink
        :to="{ path: '/', hash: '#inicio' }"
        class="font-mono text-neon-green text-sm hover:opacity-80 transition-opacity"
      >
        arthurfurtunato<span class="animate-blink">_</span>
      </RouterLink>

      <!-- Nav desktop -->
      <nav class="hidden md:flex items-center gap-8">
        <RouterLink
          v-for="link in navLinks"
          :key="link.key"
          :to="link.to"
          class="font-mono text-sm hover:text-neon-green transition-colors duration-200"
          :class="isActive(link) ? 'text-neon-green' : 'text-dark-muted'"
        >
          {{ link.label }}
        </RouterLink>

        <!-- Toggle de idioma PT | EN -->
        <button
          class="font-mono text-xs border border-dark-border rounded px-2 py-1 hover:border-neon-green transition-colors duration-200"
          :aria-label="currentLocale === 'pt' ? 'Switch to English' : 'Mudar para Português'"
          @click="toggleLocale"
        >
          <span :class="currentLocale === 'pt' ? 'text-neon-green' : 'text-dark-muted'">PT</span>
          <span class="text-dark-muted mx-1">|</span>
          <span :class="currentLocale === 'en' ? 'text-neon-green' : 'text-dark-muted'">EN</span>
        </button>

        <a
          href="https://github.com/arthurfurtunato"
          target="_blank"
          rel="noopener noreferrer"
          class="font-mono text-sm border border-neon-green text-neon-green px-4 py-1.5 rounded hover:bg-neon-green hover:text-dark-bg transition-all duration-200"
        >
          GitHub
        </a>
      </nav>

      <!-- Botão hamburger — visível apenas em mobile -->
      <button
        class="md:hidden flex flex-col gap-1.5 p-2 text-dark-muted hover:text-neon-green transition-colors"
        aria-label="Menu"
        @click="toggleMenu"
      >
        <span
          class="block w-5 h-0.5 bg-current transition-all duration-300"
          :class="mobileMenuOpen ? 'rotate-45 translate-y-2' : ''"
        ></span>
        <span
          class="block w-5 h-0.5 bg-current transition-all duration-300"
          :class="mobileMenuOpen ? 'opacity-0' : ''"
        ></span>
        <span
          class="block w-5 h-0.5 bg-current transition-all duration-300"
          :class="mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''"
        ></span>
      </button>
    </div>

    <!-- Menu mobile -->
    <div
      v-show="mobileMenuOpen"
      class="md:hidden border-t border-dark-border bg-dark-bg/95 backdrop-blur-md"
    >
      <nav class="flex flex-col px-6 py-4 gap-4">
        <RouterLink
          v-for="link in navLinks"
          :key="link.key"
          :to="link.to"
          class="font-mono text-sm hover:text-neon-green transition-colors py-2"
          :class="isActive(link) ? 'text-neon-green' : 'text-dark-muted'"
          @click="closeMenu"
        >
          {{ link.label }}
        </RouterLink>

        <!-- Toggle de idioma no menu mobile -->
        <button
          class="font-mono text-xs border border-dark-border rounded px-2 py-1.5 w-fit hover:border-neon-green transition-colors duration-200"
          @click="toggleLocale"
        >
          <span :class="currentLocale === 'pt' ? 'text-neon-green' : 'text-dark-muted'">PT</span>
          <span class="text-dark-muted mx-1">|</span>
          <span :class="currentLocale === 'en' ? 'text-neon-green' : 'text-dark-muted'">EN</span>
        </button>
      </nav>
    </div>
  </header>
</template>
