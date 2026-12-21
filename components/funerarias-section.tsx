import Image from "next/image"
import { MapPin } from "lucide-react"
import { site } from "@/lib/site"

const razones = [
  {
    title: "Trato directo con el fabricante",
    text: "Hablará con quien fabrica el ataúd. Sin intermediarios entre su funeraria y el taller.",
  },
  {
    title: "Atención personalizada",
    text: "Le orientamos según el tipo de servicio que ofrece y los modelos que necesita.",
  },
  {
    title: "Fichas claras",
    text: "Cada modelo indica madera, terminado, interior, medidas y colores, para cotizar sin sorpresas.",
  },
  {
    title: "Puntualidad y compromiso",
    text: "Son dos de los valores con los que trabajamos cada pedido.",
  },
]

const pasos = [
  ["Contacto", "Llámenos o escríbanos con lo que necesita su funeraria."],
  ["Catálogo completo", "Le damos acceso al catálogo con todos los modelos, terminados, interiores y colores."],
  ["Cotización", "Preparamos una cotización según modelos y cantidades."],
  ["Entrega", "Acordamos juntos la fecha y la forma de entrega."],
]

export function FunerariasSection() {
  return (
    <section id="funerarias" aria-labelledby="funerarias-titulo" className="bg-papel py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h2
              id="funerarias-titulo"
              data-reveal
              className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-[1.02] tracking-[-0.03em] text-texto"
            >
              Para funerarias
              <br />
              <span className="italic text-laton-oscuro">y el sector fúnebre.</span>
            </h2>
            <p
              data-reveal
              style={{ ["--reveal-delay" as string]: "80ms" }}
              className="mt-6 max-w-[32rem] text-[1.0625rem] leading-[1.7] text-texto-suave"
            >
              Trabajamos para el sector de servicios fúnebres. Si su negocio busca un proveedor de ataúdes de
              madera, esto es lo que puede esperar.
            </p>

            <dl className="mt-12">
              {razones.map((r, i) => (
                <div
                  key={r.title}
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${i * 60}ms` }}
                  className="border-t border-linea py-6 last:border-b"
                >
                  <dt className="font-display text-[1.6rem] font-light leading-tight tracking-[-0.01em] text-texto">
                    {r.title}
                  </dt>
                  <dd className="mt-2 max-w-[34rem] leading-[1.7] text-texto-suave">{r.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <figure data-reveal className="bg-crema p-6 md:p-10">
              <Image
                src="/images/modelos/premiere-recorte.webp"
                alt="Ataúd Premiere de caoba sólida con marquetería en la cubierta"
                width={1600}
                height={1011}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="h-auto w-full drop-shadow-[0_24px_24px_rgba(58,42,28,0.25)]"
              />
            </figure>

            <div data-reveal className="mt-12">
              <h3 className="text-sm font-medium text-texto">Cómo trabajamos</h3>
              <ol className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {pasos.map(([t, d], i) => (
                  <li key={t} className="border-t border-linea py-5">
                    <p className="flex items-baseline gap-3">
                      <span aria-hidden="true" className="font-display text-lg italic text-laton-oscuro">
                        {i + 1}
                      </span>
                      <span className="font-display text-[1.35rem] leading-tight text-texto">{t}</span>
                    </p>
                    <p className="mt-2 text-[0.9375rem] leading-[1.65] text-texto-suave">{d}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div data-reveal className="mt-10 flex gap-4 border border-linea p-6">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-laton-oscuro" aria-hidden="true" />
              <div>
                <h3 className="font-display text-[1.35rem] leading-tight text-texto">Desde Uruapan, Michoacán</h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.65] text-texto-suave">
                  Nuestro taller está en {site.address.street}, {site.address.locality}, {site.address.city}.
                  Nuestra misión es llevar nuestros ataúdes al sector funerario de todo el país y del
                  extranjero. Consúltenos las condiciones de entrega para su región.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
