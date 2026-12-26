
import SectionHeading from '../components/common/SectionHeading';

const highlights = [
  {
    icon: '🎯',
    title: 'My Approach',
    description: 'Clean code and user-focused solutions.',
  },
  {
    icon: '📚',
    title: 'My Learning',
    description: 'Always exploring and improving my skills.',
  },
  {
    icon: '🚀',
    title: 'My Goal',
    description: 'Build useful digital products that solve real-world problems.',
  },
];

export default function About() {
  return (
    <section className="min-h-screen px-5 py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

        <div>
          <SectionHeading
            eyebrow="Get to Know Me"
            title="About Me"
          />

          <p className="mt-6 leading-8 text-slate-400">
            I'm Yesuf Esmael, a Software Engineering student at
            Jimma University with a strong interest in frontend
            development. I enjoy creating modern, responsive,
            and user-friendly websites that turn ideas into
            practical digital solutions.
          </p>

          <p className="mt-5 leading-8 text-slate-400">
            My work focuses on HTML, CSS, Tailwind CSS,
            JavaScript, TypeScript, and React. Through continuous
            learning and hands-on projects, I'm developing the
            skills needed to build effective web applications
            and deliver meaningful user experiences.
          </p>

          <p className="mt-5 leading-8 text-slate-400">
            I'm always looking for opportunities to collaborate,
            contribute to interesting projects, and grow as a
            frontend developer.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {highlights.map((highlight) => (
            <div
              key={highlight.title}
              className={`rounded-2xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 ${
                highlight.title === 'My Goal' ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="text-3xl">
                {highlight.icon}
              </div>

              <h3 className="mt-5 text-xl font-bold text-cyan-400">
                {highlight.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-400">
                {highlight.description}
              </p>
            </div>
          ))}

          <a
            href="#contact"
            className="rounded-lg bg-cyan-400 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Let's Work Together
          </a>
        </div>

      </div>
    </section>
  );
}