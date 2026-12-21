import Image from "next/image"
import { ArrowRight } from "lucide-react"

const facts = ["Línea Fina", "Caoba sólida 100%", "Encino selecto", "Herraje importado", "Hecho en Uruapan, Michoacán"]

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-nogal text-crema"
    >
      {/* Luz cálida de taller detrás del ataúd */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 55% at 70% 58%, rgba(180,120,70,0.28), transparent 70%), radial-gradient(90% 60% at 50% 110%, rgba(0,0,0,0.55), transparent 60%), linear-gradient(180deg, #120d09 0%, #1c140e 55%, #15100b 100%)",
        }}
      />

      <div className="container-x relative z-10 flex flex-1 flex-col pt-28 pb-8 lg:pt-32">
        <div className="grid flex-1 items-end gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="order-2 lg:order-1 lg:col-span-6 lg:pb-16">
            <h1
              id="hero-titulo"
              className="font-display text-[clamp(2.75rem,5.6vw,5.5rem)] font-light leading-[0.98] tracking-[-0.03em]"
            >
              <span className="rise-line lg:whitespace-nowrap">
                <span style={{ ["--d" as string]: "120ms" }}>Madera noble</span>
              </span>
              <span className="rise-line lg:whitespace-nowrap">
                <span style={{ ["--d" as string]: "220ms" }}>para una</span>
              </span>
              <span className="rise-line lg:whitespace-nowrap">
                <span className="italic text-crema-suave" style={{ ["--d" as string]: "320ms" }}>
                  despedida digna.
                </span>
              </span>
            </h1>
            <p
              className="fade-up mt-7 max-w-[30rem] text-[1.0625rem] leading-relaxed text-crema-suave"
              style={{ ["--d" as string]: "520ms" }}
            >
              Fabricamos ataúdes finos de caoba, cedro y encino en Uruapan, Michoacán, para funerarias y
              el sector de servicios fúnebres.
            </p>
            <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "640ms" }}>
              <a href="#modelos" className="btn btn-laton">
                Ver los modelos
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#contacto" className="btn btn-ghost-dark">
                Solicitar cotización
              </a>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 lg:col-span-6">
            <div className="hero-media relative mx-auto w-full max-w-[880px] lg:-mr-10 xl:-mr-16">
              <Image
                src="/images/modelos/piedad-recorte.webp"
                alt="Ataúd Piedad de E. de encino selecto con herraje en relieve"
                width={1600}
                height={1081}
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="relative z-10 h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
              />
              {/* Sombra de apoyo sobre el suelo */}
              <div
                aria-hidden="true"
                className="absolute inset-x-[8%] bottom-[2%] h-[14%] rounded-[50%] bg-black/70 blur-2xl"
              />
            </div>
            <p
              className="fade-up mt-4 text-right text-[0.8125rem] text-crema-suave lg:mt-0"
              style={{ ["--d" as string]: "900ms" }}
            >
              Modelo Piedad de E. · Encino selecto, roble con sombra
            </p>
          </div>
        </div>

        <ul
          className="fade-up mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-[0.8125rem] text-crema-suave lg:mt-12"
          style={{ ["--d" as string]: "800ms" }}
        >
          {facts.map((f, i) => (
            <li key={f} className="flex items-center gap-6">
              <span>{f}</span>
              {i < facts.length - 1 && (
                <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-laton/70 sm:inline-block" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
