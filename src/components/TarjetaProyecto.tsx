import Image from "next/image";
import type { Proyecto } from "@/data/proyectos";

export function TarjetaProyecto({ proyecto }: { proyecto: Proyecto }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60">
      <div className="border-b border-white/10 bg-slate-950 p-4">
        <Image
          src={proyecto.imagen.src}
          alt={proyecto.imagen.alt}
          width={proyecto.imagen.ancho}
          height={proyecto.imagen.alto}
          className="h-auto w-full rounded-lg"
        />
      </div>
      <div className="space-y-5 p-6 sm:p-8">
        <div>
          <h3 className="text-xl font-semibold text-white">{proyecto.nombre}</h3>
          <p className="mt-2 text-slate-300">{proyecto.resumen}</p>
        </div>
        <p className="text-slate-400">{proyecto.problema}</p>
        <ul className="space-y-2 text-sm text-slate-300">
          {proyecto.destacados.map((d) => (
            <li key={d} className="flex gap-2">
              <span aria-hidden className="text-emerald-400">
                ▹
              </span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-2" aria-label="Tecnologías">
          {proyecto.tecnologias.map((t) => (
            <li
              key={t}
              className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300"
            >
              {t}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 pt-2">
          {proyecto.demo && (
            <a
              href={proyecto.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-medium text-slate-950 transition hover:bg-emerald-400"
            >
              Ver demo
            </a>
          )}
          {proyecto.codigo && (
            <a
              href={proyecto.codigo}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-white transition hover:border-emerald-400 hover:text-emerald-400"
            >
              Ver código
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
