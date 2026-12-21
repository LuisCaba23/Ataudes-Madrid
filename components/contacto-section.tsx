"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { site } from "@/lib/site"

type Status = { kind: "idle" } | { kind: "error"; msg: string } | { kind: "sent" }

const field =
  "mt-2 block w-full rounded-none border-0 border-b border-white/25 bg-transparent px-0 py-3 text-[1.0625rem] text-crema placeholder:text-crema/35 transition-colors focus:border-laton-claro focus:outline-none focus-visible:outline-none"

export function ContactoSection() {
  const [status, setStatus] = useState<Status>({ kind: "idle" })
  const asuntoRef = useRef<HTMLInputElement>(null)
  const nombreRef = useRef<HTMLInputElement>(null)

  // Prellenar el asunto cuando se pulsa "Cotizar" en el catálogo
  useEffect(() => {
    const onQuote = (e: Event) => {
      const name = (e as CustomEvent<string>).detail
      if (asuntoRef.current) asuntoRef.current.value = `Cotización del modelo ${name}`
      window.setTimeout(() => nombreRef.current?.focus({ preventScroll: true }), 600)
    }
    window.addEventListener("cotizar-modelo", onQuote)
    return () => window.removeEventListener("cotizar-modelo", onQuote)
  }, [])

  // TODO: conectar el formulario a un servicio de envío (API route, Formspree, etc.).
  // Mientras tanto, se abre el programa de correo con el mensaje ya redactado.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      setStatus({ kind: "error", msg: "Revise los campos marcados para poder enviar su mensaje." })
      return
    }
    const data = new FormData(form)
    const asunto = String(data.get("asunto") || "Solicitud de información")
    const body = [
      `Nombre: ${data.get("nombre")}`,
      data.get("empresa") ? `Funeraria o empresa: ${data.get("empresa")}` : "",
      `Correo: ${data.get("correo")}`,
      data.get("telefono") ? `Teléfono: ${data.get("telefono")}` : "",
      "",
      String(data.get("mensaje")),
    ]
      .filter((l, i) => l !== "" || i === 4)
      .join("\n")
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(body)}`
    setStatus({ kind: "sent" })
  }

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-titulo"
      className="grain relative isolate overflow-hidden bg-nogal py-24 text-crema md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(50% 60% at 15% 20%, rgba(180,120,70,0.16), transparent 70%)" }}
      />
      <div className="container-x relative z-10 grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2
            id="contacto-titulo"
            data-reveal
            className="font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-light leading-[1.0] tracking-[-0.03em]"
          >
            Estamos para
            <br />
            <span className="italic text-crema-suave">atenderle.</span>
          </h2>
          <p data-reveal className="mt-6 max-w-[26rem] text-[1.0625rem] leading-[1.7] text-crema-suave">
            Llámenos o escríbanos. Le atendemos personalmente para resolver sus dudas o preparar su
            cotización.
          </p>

          <ul data-reveal className="mt-12 space-y-1">
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a
                  href={`tel:${p.tel}`}
                  className="group flex items-center gap-4 py-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-light tracking-[-0.01em] text-crema"
                >
                  <Phone className="h-5 w-5 text-laton-claro" aria-hidden="true" />
                  <span className="link-line">{p.display}</span>
                </a>
              </li>
            ))}
          </ul>

          <ul data-reveal className="mt-10 space-y-5 border-t border-white/12 pt-8 text-[1.0625rem]">
            {site.whatsapp && (
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4"
                >
                  <MessageCircle className="h-5 w-5 text-laton-claro" aria-hidden="true" />
                  <span className="link-line">Escribir por WhatsApp</span>
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-4 break-all">
                <Mail className="h-5 w-5 shrink-0 text-laton-claro" aria-hidden="true" />
                <span className="link-line">{site.email}</span>
              </a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-laton-claro" aria-hidden="true" />
                <span>
                  <span className="link-line">
                    {site.address.street}, {site.address.locality}
                  </span>
                  <span className="block text-crema-suave">
                    {site.address.city}, {site.address.region}
                  </span>
                  <span className="sr-only"> (abre Google Maps en otra pestaña)</span>
                </span>
              </a>
            </li>
            {site.hours && (
              <li className="flex items-center gap-4">
                <Clock className="h-5 w-5 text-laton-claro" aria-hidden="true" />
                <span>{site.hours}</span>
              </li>
            )}
            <li>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-laton-claro" aria-hidden="true">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.3-3.8 3.8v2.4H8v3h2.5V21h3Z" />
                </svg>
                <span className="link-line">Facebook</span>
                <ArrowUpRight className="h-4 w-4 text-crema-suave" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <form
            data-reveal
            noValidate
            onSubmit={onSubmit}
            aria-describedby="form-nota"
            className="border border-white/12 bg-white/[0.03] p-6 sm:p-10"
          >
            <h3 className="font-display text-[1.9rem] font-light leading-tight">Envíenos un mensaje</h3>
            <p id="form-nota" className="mt-2 text-sm text-crema-suave">
              Los campos con * son obligatorios.
            </p>

            <div className="mt-8 grid gap-7 sm:grid-cols-2">
              <label className="block text-sm text-crema-suave">
                Nombre completo *
                <input ref={nombreRef} name="nombre" required autoComplete="name" className={field} />
              </label>
              <label className="block text-sm text-crema-suave">
                Funeraria o empresa
                <input name="empresa" autoComplete="organization" className={field} />
              </label>
              <label className="block text-sm text-crema-suave">
                Correo electrónico *
                <input name="correo" type="email" required autoComplete="email" className={field} />
              </label>
              <label className="block text-sm text-crema-suave">
                Teléfono
                <input name="telefono" type="tel" autoComplete="tel" inputMode="tel" className={field} />
              </label>
              <label className="block text-sm text-crema-suave sm:col-span-2">
                Asunto
                <input ref={asuntoRef} name="asunto" className={field} />
              </label>
              <label className="block text-sm text-crema-suave sm:col-span-2">
                Mensaje *
                <textarea name="mensaje" required rows={4} className={`${field} resize-none`} />
              </label>
            </div>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="btn btn-laton">
                Enviar mensaje
              </button>
              <p role="status" aria-live="polite" className="text-sm text-crema-suave sm:max-w-[16rem] sm:text-right">
                {status.kind === "error" && status.msg}
                {status.kind === "sent" && "Se abrió su programa de correo con el mensaje listo para enviar."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
