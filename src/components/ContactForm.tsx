import { useMemo, useState } from "react";

type Errores = {
  nombre?: string;
  email?: string;
  mensaje?: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

export default function ContactForm() {
  const [nombre, setNombre] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [mensaje, setMensaje] = useState<string>("");

  const [enviado, setEnviado] = useState<boolean>(false);
  const [intentadoEnviar, setIntentadoEnviar] = useState<boolean>(false);

  const errores: Errores = useMemo(() => {
    const e: Errores = {};

    const n = nombre.trim();
    const em = email.trim();
    const m = mensaje.trim();

    if (!n) e.nombre = "El nombre es obligatorio.";
    else if (n.length < 2) e.nombre = "El nombre debe tener al menos 2 caracteres.";

    if (!em) e.email = "El email es obligatorio.";
    else if (!emailRegex.test(em)) e.email = "Ingresa un email válido (ej: correo@dominio.com).";

    if (!m) e.mensaje = "El mensaje es obligatorio.";
    else if (m.length < 10) e.mensaje = "El mensaje debe tener al menos 10 caracteres.";

    return e;
  }, [nombre, email, mensaje]);

  const esValido = Object.keys(errores).length === 0;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIntentadoEnviar(true);
    setEnviado(false);

    if (!esValido) return;

    // Simulación de envío
    setEnviado(true);
    setNombre("");
    setEmail("");
    setMensaje("");
    setIntentadoEnviar(false);
  };

  const handleLimpiar = () => {
    setNombre("");
    setEmail("");
    setMensaje("");
    setEnviado(false);
    setIntentadoEnviar(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-slate-900/60 border border-slate-800 rounded-2xl shadow-lg p-6">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">Formulario de contacto</h1>
          <p className="text-slate-300 mt-1">
            Completa los datos. El botón “Enviar” es exigente porque cuida tu reputación.
          </p>
        </header>

        {enviado && (
          <div className="mb-4 rounded-xl border border-emerald-800 bg-emerald-900/30 p-4 text-emerald-200">
            ¡Gracias por tu mensaje! Te responderemos lo antes posible.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="nombre">
              Nombre
            </label>
            <input
              id="nombre"
              type="text"
              value={nombre}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNombre(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-600"
              placeholder="Ej: Carlos Pérez"
              autoComplete="name"
            />
            {(intentadoEnviar || nombre.trim().length > 0) && errores.nombre && (
              <p className="mt-1 text-sm text-rose-300">{errores.nombre}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-600"
              placeholder="Ej: correo@dominio.com"
              autoComplete="email"
            />
            {(intentadoEnviar || email.trim().length > 0) && errores.email && (
              <p className="mt-1 text-sm text-rose-300">{errores.email}</p>
            )}
          </div>

          {/* Mensaje */}
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="mensaje">
              Mensaje
            </label>
            <textarea
              id="mensaje"
              rows={5}
              value={mensaje}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setMensaje(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-600 resize-none"
              placeholder="Escribe tu mensaje..."
            />
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-slate-400">{mensaje.trim().length}/10 mínimo</span>
              {(intentadoEnviar || mensaje.trim().length > 0) && errores.mensaje && (
                <span className="text-sm text-rose-300">{errores.mensaje}</span>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={!esValido}
              className={[
                "flex-1 rounded-xl px-4 py-2 font-semibold transition",
                esValido
                  ? "bg-slate-100 text-slate-950 hover:bg-white"
                  : "bg-slate-800 text-slate-400 cursor-not-allowed",
              ].join(" ")}
            >
              Enviar
            </button>

            <button
              type="button"
              onClick={handleLimpiar}
              className="rounded-xl px-4 py-2 font-semibold border border-slate-700 text-slate-200 hover:bg-slate-800 transition"
            >
              Limpiar
            </button>
          </div>

          <p className="text-xs text-slate-400">
            Estado del envío:{" "}
            <span className="font-medium">{esValido ? "Listo para enviar" : "Pendiente de validación"}</span>
          </p>
        </form>
      </div>
    </div>
  );
}