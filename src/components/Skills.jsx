import { skills } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="container py-16">
      <h2 className="text-2xl font-bold text-white mb-6">Habilidades</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((s) => (
          <div
            key={s}
            className="p-4 card text-neutral-200 flex items-center justify-between"
          >
            <span>{s}</span>
            <span className="text-neutral-500">›</span>
          </div>
        ))}
      </div>
    </section>
  );
}
