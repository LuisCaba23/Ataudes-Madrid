"use client"

import { useEffect, useState } from "react"
import { Phone } from "lucide-react"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const nav = [
  { label: "Modelos", href: "#modelos" },
  { label: "Oficio", href: "#oficio" },
  { label: "Funerarias", href: "#funerarias" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const phone = site.phones[0]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener("keydown", onKey)
    window.addEventListener("resize", onResize)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("resize", onResize)
    }
  }, [open])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-b border-white/10 bg-ink/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#inicio" className="flex items-center gap-3 text-crema" aria-label="Ataúdes Madrid, ir al inicio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/emblema-claro.png" alt="" width={44} height={44} className="h-9 w-9 object-contain" />
          <span className="font-display text-[1.35rem] leading-none tracking-[-0.01em]">
            Ataúdes Madrid
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="link-line text-[0.9rem] text-crema/80 transition-colors hover:text-crema"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${phone.tel}`}
            className="btn btn-laton hidden min-h-11 px-5 text-sm sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {phone.display}
          </a>
          <button
            type="button"
            className="relative grid h-11 w-11 place-items-center rounded-full text-crema lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={cn(
                "absolute h-px w-5 bg-current transition-transform duration-300 [transition-timing-function:var(--ease-out)]",
                open ? "rotate-45" : "-translate-y-[4px]",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-5 bg-current transition-transform duration-300 [transition-timing-function:var(--ease-out)]",
                open ? "-rotate-45" : "translate-y-[4px]",
              )}
            />
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-ink lg:hidden"
      >
        <nav aria-label="Menú móvil" className="container-x flex h-full flex-col justify-between py-10">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li key={item.href} className="fade-up" style={{ ["--d" as string]: `${i * 50}ms` }}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-display block py-2 text-[2.5rem] leading-tight text-crema"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="space-y-3 pb-[env(safe-area-inset-bottom)]">
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="btn btn-ghost-dark w-full">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {p.display}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}
