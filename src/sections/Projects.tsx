import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-16 border-t border-gray-100">
      <h2 className="text-2xl font-semibold">Projects</h2>
      <div className="mt-6 grid sm:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article
            key={p.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:shadow-md hover:-translate-y-1"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold text-lg">{p.title}</h3>
              {p.link && (
                <a
                  href={p.link}
                  className="text-sm text-brand-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded"
                  target="_blank"
                  rel="noreferrer"
                >
                  View
                </a>
              )}
            </div>
            <p className="mt-2 text-gray-700 text-sm">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}