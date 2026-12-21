import Image from "next/image"

const steps = [
  {
    title: "La madera",
    text: "Caoba sólida 100 %, cedro y encino selecto. La madera elegida da carácter, peso y tono a cada modelo.",
  },
  {
    title: "Cuerpo, molduras y talla",
    text: "Cubiertas rectas o abovedadas, molduras, columnas torneadas y marquetería en la cubierta y los tableros, según el modelo.",
  },
  {
    title: "Terminado",
    text: "Terminado en fondo poliéster y brillo, para una superficie uniforme y profunda que deja ver la veta.",
  },
  {
    title: "Interior",
    text: "Interiores en terciopelo o velour, con almohada y cubierta de tela a juego.",
  },
  {
    title: "Herraje",
    text: "Herraje importado: barras, asas y esquineros, algunos con relieves de inspiración religiosa.",
  },
]

export function ProcesoSection() {
  return (
    <section
      id="proceso"
      aria-labelledby="proceso-titulo"
      className="grain relative isolate overflow-hidden bg-nogal py-24 text-crema md:py-36"
    >
      <div className="container-x relative z-10">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2
                id="proceso-titulo"
                data-reveal
                className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-[1.02] tracking-[-0.03em]"
              >
                De la madera
                <br />
                <span className="italic text-crema-suave">al último detalle.</span>
              </h2>
              <p
                data-reveal
                style={{ ["--reveal-delay" as string]: "80ms" }}
                className="mt-6 max-w-[28rem] text-[1.0625rem] leading-[1.7] text-crema-suave"
              >
                Un ataúd fino se construye por capas. Estas son las que definen cada modelo de la Línea Fina.
              </p>

              <figure data-reveal className="mt-12 hidden lg:block" style={{ ["--reveal-delay" as string]: "160ms" }}>
                <div className="bg-papel py-6 pl-6">
                  <Image
                    src="/images/modelos/piedad-detalle.webp"
                    alt="Esquinero de herraje importado con relieve en el modelo Piedad de E."
                    width={1007}
                    height={840}
                    sizes="34vw"
                    className="h-auto w-full mix-blend-multiply"
                  />
                </div>
                <figcaption className="mt-3 text-[0.8125rem] text-crema-suave">
                  Herraje con relieve · Piedad de E.
                </figcaption>
              </figure>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {steps.map((s, i) => (
              <li
                key={s.title}
                data-reveal
                className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-white/12 py-9 last:border-b md:grid-cols-[5rem_1fr] md:py-12"
              >
                <span
                  aria-hidden="true"
                  className="font-display pt-1 text-[1.5rem] font-light italic leading-none text-laton-claro md:text-[2rem]"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-light leading-tight tracking-[-0.02em]">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-[36rem] text-[1.0625rem] leading-[1.7] text-crema-suave">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <figure data-reveal className="mt-20 md:mt-28">
          <div className="flex justify-end bg-papel py-8 pl-4 md:py-14 md:pl-16">
            <Image
              src="/images/modelos/cardenal-interior.webp"
              alt="Modelo Cardenal abierto, con interior capitonado en terciopelo color marfil"
              width={1362}
              height={822}
              sizes="(min-width: 1280px) 76rem, 100vw"
              className="h-auto w-full max-w-[62rem] mix-blend-multiply"
            />
          </div>
          <figcaption className="mt-3 flex justify-between gap-4 text-[0.8125rem] text-crema-suave">
            <span>Interior capitonado en terciopelo</span>
            <span>Modelo Cardenal</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
