export default function About() {
  return (
    <section id="about" className="container py-16">
      <div className="grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-1">
          <h2 className="text-2xl font-bold text-white">Sobre mí</h2>
          <p className="mt-2 text-neutral-300">Edad: 25 años</p>
          <p className="mt-2 text-neutral-300">Las Piedras, Uruguay</p>
        </div>
        <div className="md:col-span-2 text-neutral-300 leading-7">
          <p>
            Soy un desarrollador <strong>Frontend</strong> con habilidades en{' '}
            <strong>JavaScript</strong>,{' '}
            <strong>React(aun estoy aprendiendo)</strong>,<strong> HTML</strong>{' '}
            y <strong> CSS</strong>. Me enfoco en crear interfaces claras,
            accesibles y rápidas.
          </p>
          <p className="mt-3">
            Actualmente estudio <strong>Node.js</strong> con el objetivo de
            evolucionar a <strong>Backend</strong> y <strong>Fullstack</strong>.
            Formación en
            <strong> Coderhouse</strong> (Desarrollo Web y JavaScript). Tambien
            cuento con cursos de Fernando Herrera sobre JS y React. Me encanta
            el mundo de la programacion, y quisiera seguir aprendiendo sobre
            ello consiguiendo experiencias laborales en grupos de trabajo.
          </p>
        </div>
      </div>
    </section>
  );
}
