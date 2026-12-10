// ============================================
// Interfaces TypeScript do Portfólio
// Sempre defina os tipos ANTES de criar
// componentes ou stores que os usam.
// ============================================

// Texto localizado: tem versão PT e EN.
// Usado nas stores para campos que precisam de tradução.
export interface LocalizedString {
  pt: string
  en: string
}

// --------------------------------------------------
// Project — versão "resolvida" (strings planas)
// Usada pelos componentes de UI (ex: ProjectCard).
// --------------------------------------------------
export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  repoUrl?: string
  liveUrl?: string
  featured: boolean
  imageUrl?: string
}

// --------------------------------------------------
// ProjectData — versão "localizada" (LocalizedString)
// Usada pela store. As seções resolvem para Project
// antes de passar para os componentes UI.
// --------------------------------------------------
export interface ProjectData extends Omit<Project, 'title' | 'description'> {
  title: LocalizedString
  description: LocalizedString
}

// --------------------------------------------------
// Experience — versão "resolvida" (strings planas)
// Usada pelo ExperienceSection para renderizar.
// --------------------------------------------------
export interface Experience {
  id: string
  company: string          // nome próprio — não muda entre idiomas
  role: string
  period: string           // datas — não traduzidas
  description: string[]   // bullets de responsabilidades
  techStack: string[]
}

// --------------------------------------------------
// ExperienceData — versão "localizada"
// Usada pela store.
// --------------------------------------------------
export interface ExperienceData extends Omit<Experience, 'role' | 'description'> {
  role: LocalizedString
  description: LocalizedString[]
}

// ==================================================
// Roadmap de AI Engineer
// Mesmo padrão de Project/ProjectData: a versão "Data"
// (LocalizedString) mora em src/data/roadmap.ts, e a
// store resolve para strings planas antes de passar
// para os componentes de UI.
// ==================================================

// Tipo do item: estudar, construir no projeto, ou publicar o post da fase
export type RoadmapItemKind = 'study' | 'build' | 'share'

// Status que você edita à mão no arquivo de dados
export type RoadmapItemStatus = 'todo' | 'doing' | 'done'

// Status da fase — nunca editado à mão, sempre derivado dos itens
export type RoadmapPhaseStatus = 'upcoming' | 'active' | 'done'

// Material de estudo. O título é o nome original do material
// (vídeo, artigo, doc), por isso não é traduzido.
export interface RoadmapResource {
  title: string
  url: string
}

// Links que provam a fase concluída
export interface RoadmapPhaseLinks {
  code?: string // release/tag do GitHub ao fim da fase (ex: v0.3-rag)
  post?: string // post da fase (blog ou LinkedIn)
}

export interface RoadmapItemData {
  id: string
  kind: RoadmapItemKind
  title: LocalizedString
  status: RoadmapItemStatus
  resources?: RoadmapResource[]
}

export interface RoadmapPhaseData {
  id: string
  number: number
  title: LocalizedString
  summary: LocalizedString
  deliverable: LocalizedString // o que o projeto ganha nesta fase
  estimatedHours: number
  items: RoadmapItemData[]
  links?: RoadmapPhaseLinks
}

export interface RoadmapData {
  startDate: string // ISO (YYYY-MM-DD) — dia 1 da semana 1
  hoursPerWeek: number
  totalWeeks: number
  project: {
    name: string
    repoUrl?: string // vazio até o repositório existir
  }
  phases: RoadmapPhaseData[]
}

// Versões "resolvidas" — strings planas + progresso calculado
export interface RoadmapItem extends Omit<RoadmapItemData, 'title'> {
  title: string
}

export interface RoadmapPhase extends Omit<RoadmapPhaseData, 'title' | 'summary' | 'deliverable' | 'items'> {
  title: string
  summary: string
  deliverable: string
  items: RoadmapItem[]
  progress: number // 0–100, só itens "done" contam
  status: RoadmapPhaseStatus
  estimatedWeeks: number
}

export interface SocialLink {
  label: string
  url: string
  icon: string
}
