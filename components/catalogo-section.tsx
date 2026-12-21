"use client"

import Image from "next/image"
import { useId, useMemo, useRef, useState } from "react"
import { ArrowRight, Mail } from "lucide-react"
import { models, site, woods } from "@/lib/site"
import { cn } from "@/lib/utils"

type Wood = (typeof woods)[number]

export function CatalogoSection() {
  const [wood, setWood] = useState<Wood>("Todas")
  const [selected, setSelected] = useState(models[0].slug)
  const [view, setView] = useState(0)
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([])
  const uid = useId()

  const visible = useMemo(
    () => (wood === "Todas" ? models : models.filter((m) => m.woodFilter.includes(wood))),
    [wood],
  )
  const model = visible.find((m) => m.slug === selected) ?? visible[0]

  const choose = (slug: string) => {
    setSelected(slug)
    setView(0)
  }

  const onFilter = (w: Wood) => {
    setWood(w)
    const next = w === "Todas" ? models : models.filter((m) => m.woodFilter.includes(w))
    if (!next.some((m) => m.slug === selected)) choose(next[0].slug)
  }

  const onTabKey = (e: React.KeyboardEvent, index: number) => {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"]
    if (!keys.includes(e.key)) return
    e.preventDefault()
    let next = index
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % visible.length
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + visible.length) % visible.length
    if (e.key === "Home") next = 0
    if (e.key === "End") next = visible.length - 1
    choose(visible[next].slug)
    tabsRef.current[next]?.focus()
  }

  const quote = () => {
    window.dispatchEvent(new CustomEvent("cotizar-modelo", { detail: model.name }))
  }

  const img = model.images[view]
  const panelId = `${uid}-panel`

  return (
    <section id="modelos" aria-labelledby="modelos-titulo" className="bg-papel py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2
            id="modelos-titulo"
            data-reveal
            className="font-display text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-[0.98] tracking-[-0.035em] text-texto lg:col-span-6"
          >
            Línea Fina
          </h2>
          <p
            data-reveal
            style={{ ["--reveal-delay" as string]: "80ms" }}
            className="max-w-[34rem] text-[1.0625rem] leading-[1.7] text-texto-suave lg:col-span-6 lg:justify-self-end"
          >
            Tres modelos de nuestra línea de ataúdes finos. Cada ficha recoge la madera, el terminado, el
            interior, las medidas y los colores disponibles.
          </p>
        </div>

        {/* Filtro por madera */}
        <div
          data-reveal
          className="mt-12 flex flex-wrap items-center gap-2 border-t border-linea pt-6"
          role="group"
          aria-label="Filtrar modelos por madera"
        >
          <span className="mr-2 text-sm text-texto-suave">Madera</span>
          {woods.map((w) => (
            <button
              key={w}
              type="button"
              aria-pressed={wood === w}
              onClick={() => onFilter(w)}
              className={cn(
                "min-h-10 rounded-full border px-4 text-sm transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.97]",
                wood === w
                  ? "border-ink bg-ink text-crema"
                  : "border-linea text-texto hover:border-texto/40",
              )}
            >
              {w}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Selector de modelo */}
          <div
            role="tablist"
            aria-label="Modelos de la Línea Fina"
            className="grid grid-cols-3 gap-2 lg:col-span-4 lg:flex lg:flex-col lg:gap-0"
          >
            {visible.map((m, i) => {
              const active = m.slug === model.slug
              return (
                <button
                  key={m.slug}
                  ref={(el) => {
                    tabsRef.current[i] = el
                  }}
                  role="tab"
                  type="button"
                  id={`${uid}-tab-${m.slug}`}
                  aria-selected={active}
                  aria-controls={panelId}
                  tabIndex={active ? 0 : -1}
                  onClick={() => choose(m.slug)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={cn(
                    "group relative min-h-11 rounded-full border px-2 py-2 text-center lg:text-left transition-colors duration-200 lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-6 lg:last:border-b",
                    active
                      ? "border-ink bg-ink text-crema lg:border-linea lg:bg-transparent lg:text-texto"
                      : "border-linea text-texto-suave hover:text-texto lg:border-linea lg:text-texto-suave/70",
                  )}
                >
                  <span className="font-display block text-[0.95rem] leading-tight sm:text-lg lg:text-[2.5rem] lg:font-light lg:tracking-[-0.02em]">
                    {m.name}
                  </span>
                  <span className="mt-1 hidden text-sm text-texto-suave lg:block">{m.woods.join(" · ")}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute right-0 top-1/2 hidden h-2 w-2 -translate-y-1/2 rounded-full bg-laton transition-[opacity,transform] duration-300 lg:block",
                      active ? "scale-100 opacity-100" : "scale-50 opacity-0",
                    )}
                  />
                </button>
              )
            })}
          </div>

          {/* Ficha del modelo */}
          <div
            id={panelId}
            role="tabpanel"
            aria-labelledby={`${uid}-tab-${model.slug}`}
            className="lg:col-span-8"
          >
            <div className="relative overflow-hidden bg-papel">
              <div key={`${model.slug}-${view}`} className="swap-in relative aspect-[16/10.5] bg-papel">
                {view === 0 && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-[12%] bottom-[6%] h-[10%] rounded-[50%] bg-[#3a2a1c]/25 blur-2xl"
                  />
                )}
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className={cn("relative h-full w-full object-contain mix-blend-multiply", view === 0 && "p-2 md:p-6")}
                />
              </div>
            </div>

            <div className="mt-4 flex gap-3" role="group" aria-label={`Vistas del modelo ${model.name}`}>
              {model.images.map((im, i) => (
                <button
                  key={im.src}
                  type="button"
                  onClick={() => setView(i)}
                  aria-pressed={view === i}
                  aria-label={["Vista general", "Detalle", "Interior"][i]}
                  className={cn(
                    "relative aspect-[4/3] w-24 overflow-hidden border bg-papel transition-[border-color,transform] duration-200 active:scale-[0.97] sm:w-28",
                    view === i ? "border-ink" : "border-linea hover:border-texto/40",
                  )}
                >
                  <Image
                    src={im.src}
                    alt=""
                    width={im.width}
                    height={im.height}
                    sizes="112px"
                    className="h-full w-full object-contain p-1 mix-blend-multiply"
                  />
                </button>
              ))}
            </div>

            <div key={model.slug} className="swap-in mt-10 grid gap-10 md:grid-cols-5">
              <div className="md:col-span-2">
                <p className="text-sm text-laton-oscuro">{model.line}</p>
                <h3 className="font-display mt-1 text-[2.25rem] font-light leading-tight tracking-[-0.02em] text-texto">
                  {model.name}
                </h3>
                <p className="mt-4 leading-[1.7] text-texto-suave">{model.summary}</p>
              </div>
              <dl className="grid grid-cols-1 gap-x-8 text-[0.9375rem] sm:grid-cols-2 md:col-span-3">
                {[
                  ["Madera", model.woods.join(", ")],
                  ["Terminado", model.finish.replace("Terminado en fondo ", "Fondo ")],
                  ["Interior", model.interior.replace("Interiores en t", "T").replace("Interiores en v", "V")],
                  ["Medidas", model.measures],
                  ["Colores", model.colors],
                  ["Detalles", model.details.join(". ")],
                ].map(([k, v]) => (
                  <div key={k} className="border-t border-linea py-3.5">
                    <dt className="text-[0.8125rem] text-texto-suave">{k}</dt>
                    <dd className="mt-0.5 text-texto">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#contacto" onClick={quote} className="btn btn-ink">
                Cotizar el modelo {model.name}
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Solicitud de acceso al catálogo completo")}`}
                className="btn btn-ghost-light"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Pedir el catálogo completo
              </a>
            </div>
            <p className="mt-4 max-w-[38rem] text-sm leading-relaxed text-texto-suave">
              El catálogo completo, con todos los terminados, interiores y colores, está reservado a clientes.
              Escríbanos y le daremos acceso.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
