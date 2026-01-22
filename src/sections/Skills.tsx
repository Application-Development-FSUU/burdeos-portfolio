const skillGroups = [
  {
    title: 'Core',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'REST'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-16 border-t border-gray-100">
      <h2 className="text-2xl font-semibold">Skills</h2>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillGroups.map((g) => (
          <div
            key={g.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <h3 className="font-medium">{g.title}</h3>
            <ul className="mt-2 text-sm text-gray-700 space-y-2">
              {g.items.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-brand-600">
                    <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0L3.296 9.96a1 1 0 111.414-1.414l3.04 3.04 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
