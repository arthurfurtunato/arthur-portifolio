import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import RoadmapPhaseCard from '@/components/ui/RoadmapPhaseCard.vue'
import en from '@/locales/en'
import type { RoadmapPhase } from '@/types'

function makePhase(overrides: Partial<RoadmapPhase> = {}): RoadmapPhase {
  return {
    id: 'rag',
    number: 3,
    title: 'RAG',
    summary: 'Ground the model.',
    deliverable: 'Questions with citations',
    estimatedHours: 35,
    estimatedWeeks: 9,
    progress: 50,
    status: 'active',
    items: [
      {
        id: 'a',
        kind: 'study',
        status: 'done',
        title: 'Embeddings',
        resources: [{ title: 'pgvector', url: 'https://github.com/pgvector/pgvector' }],
      },
      { id: 'b', kind: 'build', status: 'todo', title: 'Ingestion pipeline' },
    ],
    ...overrides,
  }
}

const labels = en.roadmap.phaseCard

describe('RoadmapPhaseCard', () => {
  it('mostra fase, estimativa e percentual', () => {
    const wrapper = mount(RoadmapPhaseCard, {
      props: { phase: makePhase(), labels, isCurrent: false },
    })
    expect(wrapper.text()).toContain('Phase 3')
    expect(wrapper.text()).toContain('~35h · ~9 weeks')
    expect(wrapper.text()).toContain('50%')
  })

  it('a fase atual começa com os itens abertos; as outras, fechados', () => {
    const current = mount(RoadmapPhaseCard, {
      props: { phase: makePhase(), labels, isCurrent: true },
    })
    expect(current.find('ul').isVisible()).toBe(true)

    const other = mount(RoadmapPhaseCard, {
      props: { phase: makePhase(), labels, isCurrent: false },
    })
    expect(other.find('ul').attributes('style')).toContain('display: none')
  })

  it('abre e fecha a lista pelo botão', async () => {
    const wrapper = mount(RoadmapPhaseCard, {
      props: { phase: makePhase(), labels, isCurrent: false },
    })
    const button = wrapper.find('button')
    expect(button.attributes('aria-expanded')).toBe('false')
    await button.trigger('click')
    expect(button.attributes('aria-expanded')).toBe('true')
  })

  it('sem links, não mostra os botões de código e post', () => {
    const wrapper = mount(RoadmapPhaseCard, {
      props: { phase: makePhase(), labels, isCurrent: false },
    })
    expect(wrapper.text()).not.toContain('code →')
    expect(wrapper.text()).not.toContain('post →')
  })

  it('fase concluída mostra os links de código e post', () => {
    const phase = makePhase({
      status: 'done',
      progress: 100,
      links: {
        code: 'https://github.com/arthurfurtunato/rubric/releases/tag/v0.3-rag',
        post: 'https://arthurfurtunato.dev/blog/rag',
      },
    })
    const wrapper = mount(RoadmapPhaseCard, { props: { phase, labels, isCurrent: false } })
    const hrefs = wrapper.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toContain(phase.links?.code)
    expect(hrefs).toContain(phase.links?.post)
  })
})
