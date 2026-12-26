
import { skills } from '../data/portfolio';
import SectionHeading from '../components/common/SectionHeading';

export default function Skills() {
  return (
    <section className="min-h-screen px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <SectionHeading
          eyebrow="My Expertise"
          title="Skills & Technologies"
          description="I use modern frontend technologies to build responsive, attractive, and maintainable web applications."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <article
              key={skill.name}
              className={`rounded-2xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-2 ${skill.hoverColor}`}
            >
              <div className={`text-5xl ${skill.iconColor}`}>
                <i className={skill.icon} aria-hidden="true" />
              </div>

              <h3 className="mt-6 text-xl font-bold">
                {skill.name}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                {skill.description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}