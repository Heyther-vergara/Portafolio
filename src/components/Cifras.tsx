import { cifras } from "@/data/perfil";

export function Cifras() {
  return (
    <div className="border-y border-white/5 bg-marino-900/70">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
        {cifras.map((c, i) => (
          <div
            key={c.etiqueta}
            className={`flex flex-col items-center gap-2 px-4 py-9 text-center ${
              i % 2 === 1 ? "border-l border-white/5" : ""
            } ${i >= 2 ? "border-t border-white/5 lg:border-t-0" : ""} ${
              i === 2 ? "lg:border-l" : ""
            }`}
          >
            <dd className="text-3xl font-medium tracking-tight text-white">{c.valor}</dd>
            <dt className="font-mono text-[11px] text-slate-400">{c.etiqueta}</dt>
            <span className="rounded-full border border-white/10 bg-marino-850 px-2.5 py-0.5 font-mono text-[10px] text-cielo-300">
              {c.chip}
            </span>
          </div>
        ))}
      </dl>
    </div>
  );
}
