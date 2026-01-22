export default function Footer() {
  return (
    <footer className="mt-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Phoebe Burdeos. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/phoebeburdeos1"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded-sm"
            aria-label="Phoebe's GitHub"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/phoebe-burdeos-960b343a6/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded-sm"
            aria-label="Phoebe's LinkedIn"
          >
            LinkedIn
          </a>
          <a
            href="mailto:ma.burdeos@urios.edu.ph"
            className="hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded-sm"
            aria-label="Email Phoebe"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}