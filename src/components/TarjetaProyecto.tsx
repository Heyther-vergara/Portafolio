import Image from "next/image";
import type { Proyecto } from "@/data/proyectos";
import { FilasFicha } from "@/components/FilasFicha";

export function TarjetaProyecto({ proyecto }: { proyecto: Proyecto }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-marino-900/70">
      <div className="border-b border-white/5 bg-marino-950/60 p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>{"// "}{proyecto.slug}</span>
          <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-2 py-0.5 text-cielo-300">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            En línea
          </span>
        </div>
        <Image
          src={proyecto.imagen.src}
          alt={proyecto.imagen.alt}
          width={proyecto.imagen.ancho}
          height={proyecto.imagen.alto}
          className="h-auto w-full rounded-lg border border-white/5"
        />
      </div>
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5">
          <div>
            <h3 className="text-xl font-medium text-white">{proyecto.nombre}</h3>
            <p className="mt-2 text-slate-300">{proyecto.resumen}</p>
          </div>
          <p className="text-sm text-slate-400">{proyecto.problema}</p>
          <ul className="space-y-2 text-sm text-slate-300">
            {proyecto.destacados.map((d) => (
              <li key={d} className="flex gap-2">
                <span aria-hidden className="text-cielo-400">
                  ✓
                </span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            {proyecto.demo && (
              <a
                href={proyecto.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-cielo-300 px-5 py-2 text-sm font-medium text-marino-950 transition hover:bg-cielo-200"
              >
                Ver demo →
              </a>
            )}
            {proyecto.codigo && (
              <a
                href={proyecto.codigo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-5 py-2 text-sm text-white transition hover:border-cielo-400"
              >
                Ver código
              </a>
            )}
          </div>
        </div>
        <div className="self-start rounded-xl border border-white/5 bg-marino-950/50 p-4">
          <p className="mb-2 font-mono text-[10px] tracking-widest text-slate-500 uppercase">
            Ficha técnica
          </p>
          <FilasFicha filas={proyecto.ficha} />
        </div>
      </div>
    </article>
  );
}
