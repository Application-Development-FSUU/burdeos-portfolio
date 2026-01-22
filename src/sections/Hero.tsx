import avatar from "../assets/profile.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden py-20 sm:py-28 bg-gradient-to-b from-brand-50/70 via-white to-purple-50"
    >
      <div className="text-center">
        <div className="mt-8 flex justify-center relative">
          {/* subtle mood circle behind the photo */}
          <div className="absolute -inset-x-10 -top-6 h-48 w-48 mx-auto rounded-full bg-brand-100/50 blur-2xl opacity-70 pointer-events-none" />
          <div className="relative">
            <img
              src={avatar}
              alt="Portrait of Phoebe Burdeos, Full-Stack Developer"
              className="h-36 w-36 sm:h-40 sm:w-40 rounded-full ring-2 ring-brand-200 object-cover shadow-lg"
              loading="lazy"
            />
          </div>
        </div>

        <span className="mt-6 inline-block px-3 py-1 text-xs rounded-full bg-brand-100 text-brand-700">
          Full-Stack Developer
        </span>

        <h1 className="mt-7 text-4xl sm:text-5xl font-bold tracking-tight text-brand-700">
          Phoebe Burdeos
        </h1>

        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          21-year-old developer passionate about building impactful digital
          experiences through clean code and thoughtful design.
        </p>

        {/* Intentional action area */}
        <div className="mt-9 flex items-center justify-center gap-3">
          <a
            href="#projects"
            className="px-5 py-2.5 rounded-md bg-brand-600 text-white font-medium hover:bg-brand-700 transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            Contact me
          </a>
          <a
            href="/resume.pdf"
            download="Phoebe-Burdeos-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Phoebe Burdeos resume PDF in a new tab"
            className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}