export default function Navbar() {
  const links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="font-semibold text-gray-900">Phoebe Burdeos</a>
        <nav className="hidden md:flex gap-6 text-sm">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-gray-600 hover:text-gray-900">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="md:inline-flex hidden px-3 py-1.5 rounded-md bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
          Get in touch
        </a>
      </div>
    </header>
  )
}
