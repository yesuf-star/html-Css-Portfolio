
import { useMemo, useState } from 'react';
import { projects } from '../data/portfolio';
import SectionHeading from '../components/common/SectionHeading';
import SearchInput from '../components/common/SearchInput';

export default function Projects() {
  const [search, setSearch] = useState('');

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return projects;

    return projects.filter((project) => {
      const searchableText = [
        project.name,
        project.description,
        ...project.technologies,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [search]);

  return (
    <section className="min-h-screen px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <SectionHeading
          eyebrow="My Work"
          title="Featured Projects"
          description="A selection of projects where I practiced building responsive interfaces and solving real frontend challenges."
        />

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-400">
            {filteredProjects.length} projects found
          </p>

          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search projects or technologies..."
          />
        </div>

        {filteredProjects.length > 0 ? (
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.name}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
              >
                <div className="h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.visibility = 'hidden';
                    }}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-disabled={project.liveUrl === '#'}
                      onClick={(event) => {
                        if (project.liveUrl === '#') {
                          event.preventDefault();
                        }
                      }}
                      className="flex-1 rounded-lg bg-cyan-400 px-4 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                    >
                      Live Demo
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-disabled={project.githubUrl === '#'}
                      onClick={(event) => {
                        if (project.githubUrl === '#') {
                          event.preventDefault();
                        }
                      }}
                      className="flex-1 rounded-lg border border-white/10 px-4 py-3 text-center text-sm font-semibold transition hover:border-cyan-400"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 px-5 py-16 text-center">
            <i className="fa-solid fa-magnifying-glass text-4xl text-slate-500" />

            <h3 className="mt-5 text-xl font-bold">
              No projects found
            </h3>

            <p className="mt-3 text-slate-400">
              Try searching with a different project name or technology.
            </p>

            <button
              onClick={() => setSearch('')}
              className="mt-6 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Clear Search
            </button>
          </div>
        )}

      </div>
    </section>
  );
}