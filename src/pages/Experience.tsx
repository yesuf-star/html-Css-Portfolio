
import { experiences } from '../data/portfolio';
import SectionHeading from '../components/common/SectionHeading';

export default function Experience() {
  return (
    <section className="min-h-screen px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <SectionHeading
          eyebrow="My Journey"
          title="Experience & Journey"
          description="My development journey, practical experience, and continuous growth through learning and building projects."
        />

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {experiences.map((experience) => (
            <article
              key={experience.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-400">
                  {experience.period}
                </span>

                <span className="text-sm text-slate-500">
                  {experience.category}
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-bold">
                {experience.title}
              </h3>

              <h4 className="mt-2 font-medium text-cyan-400">
                {experience.organization}
              </h4>

              <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-400">
                {experience.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="text-cyan-400">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full bg-white/5 px-3 py-2 text-xs text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}