import { motion } from 'framer-motion';
import nahue from '../assets/nahue.png';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
  viewport: { once: true },
});

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-950">
      {/* Fondo con luces sutiles */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_-10%_-10%,rgba(56,189,248,0.18),transparent),radial-gradient(900px_500px_at_110%_20%,rgba(168,85,247,0.15),transparent)]" />

      <div className="relative container py-20 sm:py-28 grid md:grid-cols-2 gap-10 items-center">
        {/* Columna de texto */}
        <motion.div {...fadeUp(0)}>
          <p className="text-sm tracking-wide text-emerald-400 mb-2">
            Frontend Developer
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
            Hola, soy{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-violet-400">
              Nahue Méndez
            </span>
          </h1>

          <p className="mt-4 text-neutral-300 max-w-xl">
            Construyo interfaces modernas, accesibles y rápidas con{' '}
            <strong>React</strong> y <strong>Tailwind</strong> que aun estoy
            aprendiendo a usar. Actualmente estudio <strong>Node.js</strong>{' '}
            para crecer hacia backend y fullstack.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="btn">
              Ver proyectos
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contactar
            </a>
          </div>
        </motion.div>

        {/* Columna visual */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <div className="relative h-64 sm:h-80 rounded-3xl bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-800 shadow-2xl flex items-center justify-center">
            {/* Badge superior izq */}
            <motion.div
              className="absolute -top-4 -left-4 p-3 rounded-2xl bg-neutral-900 border border-neutral-800 text-neutral-200 shadow"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              JS / React
            </motion.div>

            {/* Badge inferior der */}
            <motion.div
              className="absolute -bottom-4 -right-4 p-3 rounded-2xl bg-neutral-900 border border-neutral-800 text-neutral-200 shadow"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              Node.js (en curso)
            </motion.div>

            {/* Avatar/emoji */}
            <motion.div
              className="text-center"
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              viewport={{ once: true }}
            >
              <div className="text-7xl">
                <img
                  src={nahue}
                  alt="Nahue Mendez"
                  className="w-28 h-28 mx-auto rounded-full shadow-lg border-2 border-neutral-700"
                />
              </div>
              <p className="mt-2 text-neutral-300">
                "Si lo puedes imaginar, lo puedes programar."
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
