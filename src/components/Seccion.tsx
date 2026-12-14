export function Seccion({
  id,
  etiqueta,
  titulo,
  resaltado,
  children,
}: {
  id: string;
  etiqueta: string;
  titulo: string;
  resaltado: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <div className="mb-12 text-center">
        <span className="inline-block rounded-full border border-marino-600/60 bg-marino-850 px-3 py-1 font-mono text-[11px] tracking-widest text-cielo-300 uppercase">
          {etiqueta}
        </span>
        <h2 className="mt-5 text-3xl font-medium tracking-tight text-white sm:text-4xl">
          {titulo} <span className="text-cielo-300">{resaltado}</span>
        </h2>
      </div>
      {children}
    </section>
  );
}
