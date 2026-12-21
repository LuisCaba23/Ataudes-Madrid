import Image from "next/image"
import { site } from "@/lib/site"

export function OficioSection() {
  return (
    <section id="oficio" aria-labelledby="oficio-titulo" className="bg-crema py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2
              id="oficio-titulo"
              data-reveal
              className="font-display text-[clamp(2.4rem,5.2vw,4.75rem)] font-light leading-[1.02] tracking-[-0.03em] text-texto"
            >
              Calidad y elegancia
              <br />
              <span className="italic text-laton-oscuro">a tu alcance.</span>
            </h2>

            <div className="mt-12 grid gap-8 text-[1.0625rem] leading-[1.7] text-texto-suave md:grid-cols-2 md:gap-10">
              <p data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
                Somos una empresa familiar mexicana dedicada a fabricar ataúdes de madera para el sector de
                servicios fúnebres. Cada modelo busca lo mismo: gran sobriedad, un toque de elegancia y una
                construcción que esté a la altura del momento.
              </p>
              <p data-reveal style={{ ["--reveal-delay" as string]: "160ms" }}>
                Trabajamos con atención personalizada para cada tipo de cliente. Nuestra misión es llevar
                productos de alta calidad al sector funerario, a nivel nacional e internacional, con
                eficiencia, innovación y criterios de sustentabilidad.
              </p>
            </div>

            <div data-reveal className="mt-16 border-t border-linea pt-8">
              <h3 className="text-sm font-medium text-texto">Lo que nos guía</h3>
              <ul className="font-display mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[clamp(1.35rem,2.2vw,1.75rem)] leading-snug text-texto">
                {site.values.map((v, i) => (
                  <li key={v} className="flex items-center gap-3">
                    {v}
                    {i < site.values.length - 1 && (
                      <span aria-hidden="true" className="text-laton">
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure data-reveal className="lg:col-span-5 lg:pt-4" style={{ ["--reveal-delay" as string]: "120ms" }}>
            <div className="relative overflow-hidden bg-crema">
              <Image
                src="/images/modelos/premiere-detalle.webp"
                alt="Marquetería en el tablero lateral del modelo Premiere, en caoba sólida"
                width={1079}
                height={930}
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="h-auto w-full mix-blend-multiply"
              />
            </div>
            <figcaption className="mt-4 flex justify-between gap-4 border-t border-linea pt-3 text-[0.8125rem] text-texto-suave">
              <span>Marquetería en caoba sólida</span>
              <span>Modelo Premiere</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
