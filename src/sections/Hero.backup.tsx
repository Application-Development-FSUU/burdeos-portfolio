export default function Hero() {
  return (
    <section id="home" className="py-20 sm:py-28">
      <div className="text-center">
        <span className="inline-block px-3 py-1 text-xs rounded-full bg-brand-100 text-brand-700">Full-Stack Developer</span>
        <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">Phoebe Burdeos</h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          21-year-old developer passionate about building impactful digital experiences through clean code and thoughtful design.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <a href="#projects" className="px-4 py-2 rounded-md bg-brand-600 text-white font-medium hover:bg-brand-700">View projects</a>
          <a href="#contact" className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-50">Contact me</a>
        </div>
      </div>
    </section>
  )
}
