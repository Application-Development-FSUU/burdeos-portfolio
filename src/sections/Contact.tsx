 export default function Contact() {
  return (
    <section id="contact" className="py-16 border-t border-gray-100">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="mt-4 text-gray-700">I’m open to opportunities, collaborations, and interesting problems.</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a href="mailto:ma.burdeos@urios.edu.ph" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-brand-600 text-white font-medium hover:bg-brand-700 transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400" aria-label="Email Phoebe Burdeos">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M1.5 6.75A2.25 2.25 0 013.75 4.5h16.5a2.25 2.25 0 012.25 2.25v10.5A2.25 2.25 0 0120.25 21.5H3.75A2.25 2.25 0 011.5 19.25V6.75zm2.62-.75a.75.75 0 00-.62.75v.26l8.5 5.31 8.5-5.31V6.75a.75.75 0 00-.62-.75H4.12zM21 9.64l-7.94 4.96a1.5 1.5 0 01-1.62 0L3.5 9.64v9.61c0 .414.336.75.75.75h15.5a.75.75 0 00.75-.75V9.64z"/></svg>
          Email me
        </a>
        <a href="https://github.com/phoebeburdeos1" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400" aria-label="Open Phoebe's GitHub profile in a new tab">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.424 2.865 8.175 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.607.069-.607 1.004.07 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.833.091-.647.35-1.088.636-1.339-2.221-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.706.115 2.505.337 1.909-1.295 2.748-1.026 2.748-1.026.546 1.378.203 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.337 4.695-4.566 4.944.359.309.679.919.679 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48A10.019 10.019 0 0022 12.017C22 6.484 17.523 2 12 2z" clipRule="evenodd"/></svg>
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/phoebe-burdeos-960b343a6/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400" aria-label="Open Phoebe's LinkedIn profile in a new tab">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.05c.53-1 1.82-2.2 3.75-2.2 4.01 0 4.75 2.64 4.75 6.08V24h-4v-7.3c0-1.74-.03-3.98-2.43-3.98-2.43 0-2.81 1.9-2.81 3.86V24h-4V8z"/></svg>
          LinkedIn
        </a>
      </div>
    </section>
  )
}
