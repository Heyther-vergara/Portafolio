export function FilasFicha({ filas }: { filas: readonly (readonly [string, string])[] }) {
  return (
    <dl className="divide-y divide-white/5 font-mono text-xs">
      {filas.map(([clave, valor]) => (
        <div key={clave} className="flex justify-between gap-4 py-2">
          <dt className="text-slate-500">{clave}</dt>
          <dd className="text-right text-cielo-200">{valor}</dd>
        </div>
      ))}
    </dl>
  );
}
