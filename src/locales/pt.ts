// ============================================================
// Traduções em Português (PT-BR)
//
// Conceito: objeto JS simples com toda a UI text do site.
// O tipo `Locale` é inferido daqui e serve de contrato
// para os outros arquivos de idioma (ex: en.ts).
// ============================================================

const pt = {
  nav: {
    about: 'Sobre',
    projects: 'Projetos',
    experience: 'Experiência',
    roadmap: 'Roadmap',
  },

  hero: {
    roles: [
      'Backend Developer',
      'Aprendendo Vue 3',
      'Amante de Código Limpo',
      'Entusiasta de IA',
    ],
    description:
      'Desenvolvedor backend apaixonado por código limpo, sistemas escaláveis, inteligência artificial e agora explorando o mundo do frontend.',
    cta: {
      projects: 'ver projetos',
      github: 'github',
    },
  },

  about: {
    title: 'Sobre',
    subtitle: 'Um pouco sobre quem eu sou e o que faço.',
    bio: {
      greeting: 'Olá! Sou Arthur, desenvolvedor backend com',
      greetingAfter: 'de experiência construindo sistemas robustos e escaláveis.',
      p2: 'Trabalho principalmente com NestJS e NodeJS, e tenho experiência com Python usando Django e FastAPI, mas tenho explorado o ecossistema frontend — atualmente aprendendo Vue 3 na prática, construindo este portfólio.',
      p3: 'Acredito que bons sistemas nascem de código limpo, testes bem escritos e uma dose saudável de curiosidade.',
      p4: 'Atualmente estou animado com a IA, e sempre tentando entender como integrar essas novas tecnologias de forma ética e eficaz nos projetos que construo.',
    },
    stats: {
      experience: 'anos de experiência',
      projects: 'projetos entregues',
    },
    skills: [
      { category: 'Backend', items: ['Python', 'FastAPI', 'Node.js', 'NestJS', 'REST APIs'] },
      { category: 'Banco de Dados', items: ['PostgreSQL', 'Redis', 'MongoDB', 'Firestore'] },
      { category: 'DevOps & Cloud', items: ['Docker', 'AWS', 'CI/CD', 'Linux'] },
      { category: 'Aprendendo', items: ['Vue 3', 'Tailwind CSS'] },
    ],
  },

  projects: {
    label: '> projetos',
    title: 'O que eu construí',
    subtitle:
      'Principais projetos pessoais e profissionais que mostram minha evolução como desenvolvedor.',
    filterAll: 'todos',
    empty: {
      title: '> nenhum projeto encontrado',
      hint: 'tente outro filtro.',
    },
  },

  experience: {
    label: '> experiência',
    title: 'Trajetória profissional',
    subtitle: 'Empresas e projetos onde coloquei a mão na massa.',
  },

  nowLearning: {
    title: 'Aprendendo agora',
    phase: 'Fase {n}',
    week: 'semana {week} de ~{total}',
    startsOn: 'começa em {date}',
    overall: 'do roadmap concluído',
    cta: 'ver o roadmap completo',
  },

  roadmap: {
    title: 'Roadmap de AI Engineer',
    subtitle:
      'Um ano de engenharia aplicada com LLMs, em público: ~4h por semana e um único projeto que ganha uma camada nova a cada fase.',
    stats: {
      overall: 'progresso geral',
      week: 'semana {week} de ~{total}',
      startsIn: 'começa em {days} dias',
      startsOn: 'início em {date}',
      hours: '~{hours}h planejadas',
    },
    project: {
      label: 'projeto contínuo',
      description:
        'Assistente de estudos e provas: gera questões a partir de material de estudo, corrige respostas discursivas com rubrica e explica os erros ao aluno.',
      repoPending: 'o repositório fica público no dia 1',
      repo: 'repositório',
    },
    howItWorks:
      'O progresso é atualizado por commit: cada item marcado tem data no histórico do Git. Fases concluídas ganham o link do código daquela etapa e o post explicando o que aprendi.',
    phases: {
      title: 'Fases',
      subtitle: 'Estudar, construir no projeto e publicar o que aprendi.',
    },
    phaseCard: {
      phase: 'Fase',
      estimate: '~{hours}h · ~{weeks} semanas',
      deliverable: 'entrega',
      current: 'atual',
      showItems: 'ver itens',
      hideItems: 'esconder itens',
      status: {
        upcoming: 'em breve',
        active: 'em andamento',
        done: 'concluída',
      },
      kinds: {
        study: 'estudar',
        build: 'construir',
        share: 'publicar',
      },
      itemStatus: {
        todo: 'a fazer',
        doing: 'em andamento',
        done: 'concluído',
      },
      links: {
        code: 'código',
        post: 'post',
      },
    },
  },

  footer: {
    madeWith: 'feito com Vue 3 + Tailwind CSS',
  },
}

export default pt

// O tipo é inferido do objeto acima e exportado para que
// outros arquivos de locale possam implementar o mesmo contrato.
export type Locale = typeof pt
