import { Github, Linkedin, Mail } from 'lucide-react';
import { socials } from '../data/socials';
import nahue from '../assets/nahue.png';

const Icon = ({ name, size = 18 }) => {
  const map = { github: Github, linkedin: Linkedin, mail: Mail };
  const C = map[name] || Github;
  return <C size={size} />;
};

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-neutral-900/60 border-b border-neutral-800">
      <div className="container py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src={nahue}
            alt="Nahue logo"
            className="w-8 h-8 rounded-full border border-neutral-700"
          />
          <span className="font-semibold text-white">Nahue Méndez</span>
        </div>

        <nav className="hidden sm:flex items-center gap-6 text-sm text-neutral-300">
          <a href="#about" className="hover:text-white">
            Sobre mí
          </a>
          <a href="#projects" className="hover:text-white">
            Proyectos
          </a>
          <a href="#skills" className="hover:text-white">
            Habilidades
          </a>
          <a href="#contact" className="hover:text-white">
            Contacto
          </a>
        </nav>

        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg hover:bg-neutral-800 text-neutral-300 hover:text-white transition"
            >
              <Icon name={s.icon} />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
