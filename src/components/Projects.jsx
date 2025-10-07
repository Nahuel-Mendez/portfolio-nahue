import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="container py-16">
      <div className="flex items-end justify-between mb-8">
        <h2 className="text-2xl font-bold text-white">Proyectos</h2>
        <a
          href="https://github.com/tu-usuario"
          target="_blank"
          className="text-sm link"
        >
          Ver GitHub
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div key={p.title} className="card p-4">
            <div className="h-32 rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-800 mb-4 flex items-center justify-center text-neutral-400">
              (captura del proyecto)
            </div>
            <h3 className="text-white font-semibold">{p.title}</h3>
            <p className="text-neutral-300 mt-1">{p.desc}</p>

            <div className="mt-3 text-xs text-neutral-400 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="px-2 py-1 rounded-full bg-neutral-800 border border-neutral-700"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-4 flex gap-3">
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm text-neutral-200 hover:text-white"
              >
                <Github size={16} /> Código
              </a>
              <a
                href={p.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm text-neutral-200 hover:text-white"
              >
                <ExternalLink size={16} /> Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
