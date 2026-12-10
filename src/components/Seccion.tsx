export function Seccion({
  id,
  titulo,
  children,
}: {
  id: string;
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-16 sm:py-20">
      <h2 className="mb-8 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        {titulo}
      </h2>
      {children}
    </section>
  );
}
