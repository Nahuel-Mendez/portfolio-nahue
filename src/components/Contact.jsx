import { Github, Linkedin, Mail } from 'lucide-react';
import { socials } from '../data/socials';

const Icon = ({ name }) => {
  const map = { github: Github, linkedin: Linkedin, mail: Mail };
  const C = map[name] || Github;
  return <C size={18} />;
};

export default function Contact() {
  return (
    <section id="contact" className="container py-16">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Contacto</h2>
          <p className="mt-2 text-neutral-300">
            ¿Te interesa colaborar o tenés una propuesta? Escribime y charlamos.
          </p>
          <div className="mt-4 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-200 hover:text-white"
              >
                <Icon name={s.icon} />
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="p-4 card">
          <div className="grid gap-4">
            <input
              placeholder="Tu nombre"
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-neutral-200 outline-none focus:border-sky-500"
            />
            <input
              placeholder="Tu email"
              type="email"
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-neutral-200 outline-none focus:border-sky-500"
            />
            <textarea
              placeholder="Tu mensaje"
              rows={5}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-neutral-200 outline-none focus:border-sky-500"
            />
            <button type="submit" className="btn">
              Enviar
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
