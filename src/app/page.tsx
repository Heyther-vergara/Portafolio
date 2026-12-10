import { Encabezado } from "@/components/Encabezado";
import { Seccion } from "@/components/Seccion";
import { TarjetaProyecto } from "@/components/TarjetaProyecto";
import { FormularioContacto } from "@/components/FormularioContacto";
import { perfil, servicios } from "@/data/perfil";
import { proyectos } from "@/data/proyectos";

// Código del formulario en Formspree. Sin él, la sección muestra solo el correo.
const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function Home() {
  return (
    <>
      <Encabezado />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5">
        <section
          id="inicio"
          className="flex flex-col justify-center py-24 sm:py-36"
        >
          <p className="mb-4 text-sm font-medium text-emerald-400">
            {perfil.ubicacion}
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            {perfil.nombre}
          </h1>
          <p className="mt-3 text-2xl font-semibold text-slate-300 sm:text-3xl">
            {perfil.titulo}
          </p>
          <p className="mt-6 max-w-xl text-lg text-slate-400">{perfil.lema}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#proyectos"
              className="rounded-full bg-emerald-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-emerald-400"
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="rounded-full border border-white/20 px-6 py-3 font-medium text-white transition hover:border-emerald-400 hover:text-emerald-400"
            >
              Hablemos
            </a>
          </div>
        </section>

        <Seccion id="sobre-mi" titulo="Sobre mí">
          <div className="max-w-3xl space-y-4 text-lg text-slate-300">
            {perfil.sobreMi.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tecnologías">
            {perfil.tecnologias.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300"
              >
                {t}
              </li>
            ))}
          </ul>
        </Seccion>

        <Seccion id="proyectos" titulo="Proyectos">
          <div className="grid gap-8">
            {proyectos.map((p) => (
              <TarjetaProyecto key={p.slug} proyecto={p} />
            ))}
          </div>
        </Seccion>

        <Seccion id="servicios" titulo="Servicios">
          <div className="grid gap-6 sm:grid-cols-2">
            {servicios.map((s) => (
              <div
                key={s.titulo}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-6"
              >
                <h3 className="text-lg font-semibold text-white">{s.titulo}</h3>
                <p className="mt-2 text-slate-400">{s.descripcion}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-lg text-slate-300">
            ¿Tienes una idea o un negocio que necesita presencia web? Cuéntame y
            te propongo una solución.
          </p>
        </Seccion>

        <Seccion id="contacto" titulo="Contacto">
          <p className="max-w-xl text-lg text-slate-300">
            Escríbeme y te respondo lo antes posible.
          </p>
          {formspreeId && (
            <div className="mt-8">
              <FormularioContacto formId={formspreeId} correo={perfil.correo} />
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${perfil.correo}`}
              className="rounded-full bg-emerald-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-emerald-400"
            >
              {perfil.correo}
            </a>
            <a
              href={perfil.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-6 py-3 font-medium text-white transition hover:border-emerald-400 hover:text-emerald-400"
            >
              GitHub
            </a>
          </div>
        </Seccion>
      </main>
      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        {perfil.nombre} · {perfil.titulo}
      </footer>
    </>
  );
}
