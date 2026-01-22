export type Project = {
  title: string
  description: string
  tags: string[]
  link?: string
}

export const projects: Project[] = [
  {
    title: 'Clean UI Components',
    description: 'A small library of accessible, reusable components built with React and Tailwind.',
    tags: ['React', 'Tailwind', 'TypeScript'],
    link: '#',
  },
  {
    title: 'API-powered Dashboard',
    description: 'Dashboard consuming a public API with charts and filters, optimized for performance.',
    tags: ['Vite', 'React Query', 'Chart.js'],
    link: '#',
  },
]
