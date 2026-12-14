import { perfil } from "@/data/perfil";

const enlaces = [
  { href: "#sobre-mi", texto: "Sobre mí" },
  { href: "#proyectos", texto: "Proyectos" },
  { href: "#servicios", texto: "Servicios" },
  { href: "#contacto", texto: "Contacto" },
];

export function Encabezado() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-marino-950/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="#inicio" className="flex items-center gap-2.5 font-medium text-white">
          <span className="grid size-7 place-items-center rounded-md bg-cielo-300 font-mono text-xs font-bold text-marino-950">
            HV
          </span>
          {perfil.nombre}
        </a>
        <ul className="hidden gap-7 text-sm text-slate-300 md:flex">
          {enlaces.map((e) => (
            <li key={e.href}>
              <a href={e.href} className="transition hover:text-cielo-300">
                {e.texto}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contacto"
          className="rounded-full border border-white/10 bg-marino-950 px-4 py-1.5 text-sm text-white transition hover:border-cielo-400"
        >
          Hablemos →
        </a>
      </nav>
    </header>
  );
}
