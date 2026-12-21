import Image from "next/image"

const maderas = [
  {
    name: "Caoba",
    image: "/images/maderas/premiere.webp",
    alt: "Veta de caoba sólida con terminado brillante",
    text: "Color caoba sobre caoba sólida. Tono rojizo y veta marcada.",
    models: "Premiere",
  },
  {
    name: "Nogal",
    image: "/images/maderas/cardenal.webp",
    alt: "Superficie en tono nogal con terminado brillante",
    text: "Color nogal sobre caoba y cedro. Profundo y sobrio.",
    models: "Premiere · Cardenal",
  },
  {
    name: "Roble con sombra",
    image: "/images/maderas/piedad.webp",
    alt: "Veta de encino selecto en tono roble con sombra",
    text: "Encino selecto en tono roble, más oscuro en los bordes.",
    models: "Piedad de E.",
  },
]

const acabados = [
  ["Terminado", "Fondo poliéster y brillo"],
  ["Interiores", "Terciopelo o velour"],
  ["Herraje", "Importado"],
  ["Detalles", "Marquetería, molduras y columnas talladas"],
]

export function MaderasSection() {
  return (
    <section id="maderas" aria-labelledby="maderas-titulo" className="bg-crema py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2
            id="maderas-titulo"
            data-reveal
            className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-[1.02] tracking-[-0.03em] text-texto lg:col-span-7"
          >
            Maderas y colores
          </h2>
          <p
            data-reveal
            style={{ ["--reveal-delay" as string]: "80ms" }}
            className="max-w-[30rem] text-[1.0625rem] leading-[1.7] text-texto-suave lg:col-span-5 lg:justify-self-end"
          >
            Los colores disponibles en la Línea Fina, tal como se ven en la madera terminada.
          </p>
        </div>

        <ul className="mt-14 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-8">
          {maderas.map((m, i) => (
            <li key={m.name} data-reveal style={{ ["--reveal-delay" as string]: `${i * 100}ms` }} className="group grid grid-cols-[6.5rem_1fr] items-center gap-x-6 md:block">
              <div className="relative row-span-3 aspect-square w-full max-w-[18rem] self-start overflow-hidden rounded-full shadow-[0_18px_40px_-18px_rgba(40,22,10,0.55)]">
                <Image
                  src={m.image}
                  alt={m.alt}
                  fill
                  sizes="(min-width: 768px) 18rem, 80vw"
                  className="object-cover object-top transition-transform duration-700 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(70% 55% at 35% 25%, rgba(255,240,220,0.22), transparent 60%), radial-gradient(100% 100% at 50% 50%, transparent 62%, rgba(20,10,4,0.35))",
                  }}
                />
              </div>
              <h3 className="font-display text-[1.6rem] md:mt-8 md:text-[2rem] font-light leading-tight tracking-[-0.02em] text-texto">
                {m.name}
              </h3>
              <p className="mt-2 max-w-[20rem] leading-[1.7] text-texto-suave">{m.text}</p>
              <p className="mt-3 text-sm text-laton-oscuro">{m.models}</p>
            </li>
          ))}
        </ul>

        <dl data-reveal className="mt-20 grid border-t border-linea sm:grid-cols-2 lg:grid-cols-4">
          {acabados.map(([k, v]) => (
            <div key={k} className="border-b border-linea py-6 sm:pr-8 lg:border-b-0">
              <dt className="text-[0.8125rem] text-texto-suave">{k}</dt>
              <dd className="font-display mt-1 text-[1.5rem] font-light leading-snug text-texto">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
