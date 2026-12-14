import { Encabezado } from "@/components/Encabezado";
import { Portada } from "@/components/Portada";
import { Cifras } from "@/components/Cifras";
import { Seccion } from "@/components/Seccion";
import { TarjetaProyecto } from "@/components/TarjetaProyecto";
import { FormularioContacto } from "@/components/FormularioContacto";
import { FilasFicha } from "@/components/FilasFicha";
import { Icono } from "@/components/Icono";
import { perfil, servicios } from "@/data/perfil";
import { proyectos } from "@/data/proyectos";

// Código del formulario en Formspree. Sin él, la sección muestra solo el correo.
const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function Home() {
  return (
    <>
      <Encabezado />
      <main className="flex-1">
        <Portada />
        <Cifras />

        <div className="mx-auto max-w-6xl px-5">
          <Seccion
            id="sobre-mi"
            etiqueta="Sobre mí"
            titulo="Código seguro,"
            resaltado="pensado para crecer"
          >
            <div className="mx-auto max-w-3xl space-y-4 text-center text-lg text-slate-300">
              {perfil.sobreMi.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul
              className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2"
              aria-label="Tecnologías"
            >
              {perfil.tecnologias.map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-white/10 bg-marino-900 px-3 py-1 font-mono text-xs text-cielo-200"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Seccion>

          <Seccion
            id="proyectos"
            etiqueta="Proyectos"
            titulo="Lo que he"
            resaltado="construido"
          >
            <div className="grid gap-8">
              {proyectos.map((p) => (
                <TarjetaProyecto key={p.slug} proyecto={p} />
              ))}
            </div>
          </Seccion>

          <Seccion
            id="servicios"
            etiqueta="Servicios"
            titulo="Cómo puedo"
            resaltado="ayudarte"
          >
            <div className="grid gap-6 md:grid-cols-2">
              {servicios.map((s) => (
                <div
                  key={s.titulo}
                  className="rounded-2xl border border-white/10 bg-marino-900/70 p-6"
                >
                  <Icono nombre={s.icono} />
                  <h3 className="mt-5 text-lg font-medium text-white">{s.titulo}</h3>
                  <p className="mt-2 mb-5 text-sm text-slate-400">{s.descripcion}</p>
                  <FilasFicha filas={s.detalles} />
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-lg text-slate-300">
              ¿Tienes una idea o un negocio que necesita presencia web? Cuéntame y
              te propongo una solución.
            </p>
          </Seccion>

          <Seccion
            id="contacto"
            etiqueta="Contacto"
            titulo="¿Tienes un proyecto"
            resaltado="en mente?"
          >
            <div className="mx-auto max-w-xl">
              <p className="text-center text-lg text-slate-300">
                Escríbeme y te respondo lo antes posible.
              </p>
              {formspreeId && (
                <div className="mt-8">
                  <FormularioContacto formId={formspreeId} correo={perfil.correo} />
                </div>
              )}
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${perfil.correo}`}
                  className="rounded-full bg-cielo-300 px-6 py-3 font-medium text-marino-950 transition hover:bg-cielo-200"
                >
                  {perfil.correo}
                </a>
                <a
                  href={perfil.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 px-6 py-3 text-white transition hover:border-cielo-400"
                >
                  GitHub
                </a>
              </div>
            </div>
          </Seccion>
        </div>
      </main>
      <footer className="border-t border-white/5 py-8 text-center font-mono text-xs text-slate-500">
        {perfil.nombre} · {perfil.titulo}
      </footer>
    </>
  );
}
