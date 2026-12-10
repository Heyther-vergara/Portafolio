import { perfil } from "@/data/perfil";

const enlaces = [
  { href: "#sobre-mi", texto: "Sobre mí" },
  { href: "#proyectos", texto: "Proyectos" },
  { href: "#servicios", texto: "Servicios" },
  { href: "#contacto", texto: "Contacto" },
];

export function Encabezado() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
        <a href="#inicio" className="font-semibold tracking-tight text-white">
          {perfil.nombre}
        </a>
        <ul className="hidden gap-6 text-sm text-slate-300 sm:flex">
          {enlaces.map((e) => (
            <li key={e.href}>
              <a href={e.href} className="transition hover:text-emerald-400">
                {e.texto}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contacto"
          className="rounded-full bg-emerald-500 px-4 py-1.5 text-sm font-medium text-slate-950 transition hover:bg-emerald-400 sm:hidden"
        >
          Hablemos
        </a>
      </nav>
    </header>
  );
}
