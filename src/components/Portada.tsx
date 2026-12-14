import { perfil } from "@/data/perfil";

const estado = [
  ["Proyecto", "gestor-dnd"],
  ["Stack", "Next.js · Supabase"],
  ["Seguridad", "RLS ✓"],
  ["Despliegue", "Vercel ✓"],
] as const;

export function Portada() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      {/* Resplandor azul de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_65%_35%,var(--color-marino-500)_0%,var(--color-marino-800)_35%,transparent_75%)] opacity-70"
      />
      {/* Texto gigante de fondo */}
      <p
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-[18%] text-center text-[18vw] leading-none font-semibold tracking-tighter whitespace-nowrap text-white/[0.04] select-none"
      >
        FULL STACK
      </p>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pt-20 pb-28 sm:pt-28 sm:pb-40 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-marino-950/60 py-1 pr-1 pl-3 font-mono text-[11px] text-slate-300">
            Colombia · Remoto
            <span className="flex items-center gap-1.5 rounded-full bg-marino-700 px-2 py-0.5 text-cielo-200">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Disponible
            </span>
          </span>
          <h1 className="mt-7 text-5xl leading-[1.05] font-medium tracking-tight sm:text-7xl">
            <span className="text-white">{perfil.nombre}</span>
            <br />
            <span className="text-cielo-300">Full Stack</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-slate-300">
            {perfil.titulo}. {perfil.lema}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#proyectos"
              className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white transition hover:border-cielo-400"
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="rounded-full bg-marino-950 px-5 py-2.5 text-sm text-white ring-1 ring-white/10 transition hover:ring-cielo-400"
            >
              Hablemos →
            </a>
          </div>
        </div>

        {/* Tarjeta tipo terminal */}
        <div className="rounded-2xl border border-white/10 bg-marino-900/80 p-1 shadow-2xl shadow-black/40 backdrop-blur">
          <div className="flex items-center gap-1.5 px-3 py-2.5">
            <span className="size-2.5 rounded-full bg-red-400/80" />
            <span className="size-2.5 rounded-full bg-yellow-400/80" />
            <span className="size-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-3 font-mono text-[11px] text-slate-400">
              heyther@portafolio ~
            </span>
          </div>
          <div className="rounded-xl border border-white/5 bg-marino-950/80 p-5 font-mono text-xs">
            <p className="flex items-center gap-2 text-emerald-300">
              <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400" />
              En producción
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {estado.map(([clave, valor]) => (
                <div
                  key={clave}
                  className="rounded-lg border border-white/5 bg-marino-900 p-3"
                >
                  <p className="text-[10px] tracking-wider text-slate-500 uppercase">
                    {clave}
                  </p>
                  <p className="mt-1 text-cielo-200">{valor}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
