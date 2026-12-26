
export default function Home() {
  return (
    <section className="min-h-[calc(100vh-80px)]">
      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2">

        <div>
          <p className="mb-4 text-2xl font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Hi, I'm
          </p>

          <h1 className="text-4xl font-black leading-tight sm:text-6xl">
            Yesuf Esmael
          </h1>

          <p className="mt-6 max-w-xl leading-8 text-white">
            A Software Engineering student at Jimma University
            and a passionate Frontend Developer. I enjoy turning
            ideas into modern, responsive, and user-friendly
            websites using HTML, CSS, Tailwind CSS, JavaScript,
            TypeScript, and React. I'm continuously improving
            my skills and building practical projects to create
            meaningful digital experiences for individuals
            and businesses.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-xl bg-cyan-400 px-7 py-4 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20"
            >
              Hire Me →
            </a>

            <a
              href="/Yesuf-Esmael-CV.pdf"
              download
              className="rounded-xl border border-white/20 bg-white/5 px-7 py-4 font-semibold transition hover:-translate-y-1 hover:border-cyan-400 hover:bg-cyan-400/10"
            >
              ↓ Download CV
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-white/20 pt-8">
            <div>
              <p className="text-2xl font-bold">6+</p>
              <p className="text-sm text-slate-500">
                Technologies
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold">10+</p>
              <p className="text-sm text-slate-500">
                Projects Built
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold">100%</p>
              <p className="text-sm text-slate-500">
                Focused
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="/images/yus.jpg"
            alt="Yesuf Esmael"
            loading="eager"
            className="h-72 w-72 rounded-full object-cover sm:h-80 sm:w-80"
          />
        </div>

      </div>
    </section>
  );
}