"use client";

import { useState } from "react";

type Estado = "inicial" | "enviando" | "enviado" | "error";

const campo =
  "w-full rounded-xl border border-white/10 bg-marino-900 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cielo-400 focus:outline-none";

export function FormularioContacto({
  formId,
  correo,
}: {
  formId: string;
  correo: string;
}) {
  const [estado, setEstado] = useState<Estado>("inicial");
  const [mensajeError, setMensajeError] = useState("");

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    setEstado("enviando");
    try {
      const respuesta = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body: new FormData(formulario),
        headers: { Accept: "application/json" },
      });
      if (respuesta.ok) {
        formulario.reset();
        setEstado("enviado");
        return;
      }
      setMensajeError(
        respuesta.status === 429
          ? "Se enviaron demasiados mensajes. Espera un momento e inténtalo de nuevo."
          : "No se pudo enviar el mensaje. Inténtalo de nuevo.",
      );
      setEstado("error");
    } catch {
      setMensajeError("No se pudo enviar el mensaje. Revisa tu conexión.");
      setEstado("error");
    }
  }

  if (estado === "enviado") {
    return (
      <p
        role="status"
        className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-emerald-300"
      >
        ¡Gracias! Recibí tu mensaje y te responderé pronto.
      </p>
    );
  }

  return (
    <form onSubmit={enviar} className="grid max-w-xl gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-slate-300">
          Nombre
          <input name="nombre" required autoComplete="name" className={campo} />
        </label>
        <label className="grid gap-2 text-sm text-slate-300">
          Correo
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={campo}
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm text-slate-300">
        Mensaje
        <textarea
          name="mensaje"
          required
          rows={5}
          maxLength={5000}
          className={campo}
        />
      </label>
      {/* Campo trampa contra spam: los humanos no lo ven */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />
      {estado === "error" && (
        <p role="alert" className="text-sm text-red-400">
          {mensajeError} También puedes escribirme a{" "}
          <a href={`mailto:${correo}`} className="underline">
            {correo}
          </a>
          .
        </p>
      )}
      <button
        type="submit"
        disabled={estado === "enviando"}
        className="justify-self-stretch sm:justify-self-start rounded-full bg-cielo-300 px-6 py-3 font-medium text-marino-950 transition hover:bg-cielo-200 disabled:opacity-60"
      >
        {estado === "enviando" ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  );
}
