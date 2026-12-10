// ============================================================
// Traduções em Inglês (EN)
//
// O tipo `Locale` importado de pt.ts garante que este objeto
// tenha exatamente a mesma estrutura que o PT. Se faltar
// alguma chave, o TypeScript vai reclamar na hora.
// ============================================================

import type { Locale } from './pt'

const en: Locale = {
  nav: {
    about: 'About',
    projects: 'Projects',
    experience: 'Experience',
    roadmap: 'Roadmap',
  },

  hero: {
    roles: [
      'Backend Developer',
      'Learning Vue 3',
      'Clean Code Lover',
      'AI Enthusiast',
    ],
    description:
      'Backend developer passionate about clean code, scalable systems, artificial intelligence, and now exploring the world of frontend.',
    cta: {
      projects: 'view projects',
      github: 'github',
    },
  },

  about: {
    title: 'About',
    subtitle: 'A little about who I am and what I do.',
    bio: {
      greeting: "Hi! I'm Arthur, a backend developer with",
      greetingAfter: 'years of experience building robust and scalable systems.',
      p2: 'I mainly work with NestJS and Node.js, and have experience with Python using Django and FastAPI, but have been exploring the frontend ecosystem — currently learning Vue 3 in practice by building this portfolio.',
      p3: 'I believe great systems are born from clean code, well-written tests, and a healthy dose of curiosity.',
      p4: "I'm currently excited about AI, and always trying to understand how to integrate these new technologies ethically and effectively into the projects I build.",
    },
    stats: {
      experience: 'years of experience',
      projects: 'projects delivered',
    },
    skills: [
      { category: 'Backend', items: ['Python', 'FastAPI', 'Node.js', 'NestJS', 'REST APIs'] },
      { category: 'Database', items: ['PostgreSQL', 'Redis', 'MongoDB', 'Firestore'] },
      { category: 'DevOps & Cloud', items: ['Docker', 'AWS', 'CI/CD', 'Linux'] },
      { category: 'Learning', items: ['Vue 3', 'Tailwind CSS'] },
    ],
  },

  projects: {
    label: '> projects',
    title: 'What I built',
    subtitle: 'Key personal and professional projects that showcase my growth as a developer.',
    filterAll: 'all',
    empty: {
      title: '> no projects found',
      hint: 'try another filter.',
    },
  },

  experience: {
    label: '> experience',
    title: 'Professional journey',
    subtitle: 'Companies and projects where I got my hands dirty.',
  },

  nowLearning: {
    title: 'Now learning',
    phase: 'Phase {n}',
    week: 'week {week} of ~{total}',
    startsOn: 'starts on {date}',
    overall: 'of the roadmap done',
    cta: 'see the full roadmap',
  },

  roadmap: {
    title: 'AI Engineer Roadmap',
    subtitle:
      'A year of applied LLM engineering, in public: ~4h a week and a single project that gains a new layer in every phase.',
    stats: {
      overall: 'overall progress',
      week: 'week {week} of ~{total}',
      startsIn: 'starts in {days} days',
      startsOn: 'kicks off on {date}',
      hours: '~{hours}h planned',
    },
    project: {
      label: 'ongoing project',
      description:
        'A study and exam assistant: it generates questions from study material, grades open-ended answers against a rubric and explains mistakes to the student.',
      repoPending: 'the repo goes public on day 1',
      repo: 'repository',
    },
    howItWorks:
      'Progress is updated by commit: every checked item has a date in the Git history. Finished phases get a link to the code at that stage and a post about what I learned.',
    phases: {
      title: 'Phases',
      subtitle: 'Study, build it into the project, and share what I learned.',
    },
    phaseCard: {
      phase: 'Phase',
      estimate: '~{hours}h · ~{weeks} weeks',
      deliverable: 'deliverable',
      current: 'current',
      showItems: 'show items',
      hideItems: 'hide items',
      status: {
        upcoming: 'upcoming',
        active: 'in progress',
        done: 'done',
      },
      kinds: {
        study: 'study',
        build: 'build',
        share: 'share',
      },
      itemStatus: {
        todo: 'to do',
        doing: 'in progress',
        done: 'done',
      },
      links: {
        code: 'code',
        post: 'post',
      },
    },
  },

  footer: {
    madeWith: 'made with Vue 3 + Tailwind CSS',
  },
}

export default en
