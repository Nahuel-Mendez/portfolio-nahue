export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 py-8">
      <div className="container text-sm text-neutral-400 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span>
          © {new Date().getFullYear()} Nahue Méndez. Todos los derechos
          reservados.
        </span>
        <span>Hecho con React & Tailwind.</span>
      </div>
    </footer>
  );
}
