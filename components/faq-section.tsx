import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { site } from "@/lib/site"

// Solo preguntas que se pueden responder con información confirmada del negocio.
// TODO: confirmar con el dueño si venden directamente al público, tiempos de entrega,
// formas de pago y zonas de envío, y añadir esas preguntas.
export const faqs = [
  {
    q: "¿Con qué maderas fabrican sus ataúdes?",
    a: "Los modelos de la Línea Fina se fabrican en caoba sólida 100 %, cedro y encino selecto, según el modelo.",
  },
  {
    q: "¿Qué medidas tienen los modelos?",
    a: "Premiere mide 72 × 207 × 54 cm; Piedad de E., 67 × 202 × 58 cm, y Cardenal, 72 × 207 × 60 cm.",
  },
  {
    q: "¿Qué terminado e interiores llevan?",
    a: "Todos llevan terminado en fondo poliéster y brillo, y herraje importado. Los interiores son de terciopelo (Premiere y Cardenal) o velour (Piedad de E.).",
  },
  {
    q: "¿Cómo puedo ver el catálogo completo?",
    a: `El catálogo completo, con terminados, interiores, medidas y colores, se consulta con usuario y contraseña. Escríbanos a ${site.email} y le daremos acceso.`,
  },
  {
    q: "¿Cómo solicito una cotización?",
    a: "Llámenos a cualquiera de nuestros teléfonos o envíenos el formulario de contacto indicando los modelos y cantidades que le interesan.",
  },
  {
    q: "¿Atienden pedidos fuera de Michoacán?",
    a: "Nuestra misión es llevar nuestros productos al sector funerario a nivel nacional e internacional. Consúltenos las condiciones de entrega para su región.",
  },
]

export function FaqSection() {
  return (
    <section id="preguntas" aria-labelledby="preguntas-titulo" className="bg-crema py-24 md:py-36">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2
            id="preguntas-titulo"
            data-reveal
            className="font-display text-[clamp(2.4rem,4.6vw,4rem)] font-light leading-[1.02] tracking-[-0.03em] text-texto"
          >
            Preguntas frecuentes
          </h2>
          <p data-reveal className="mt-5 max-w-[22rem] leading-[1.7] text-texto-suave">
            ¿No encuentra lo que busca? Llámenos al{" "}
            <a href={`tel:${site.phones[0].tel}`} className="text-texto underline underline-offset-4">
              {site.phones[0].display}
            </a>
            .
          </p>
        </div>

        <div data-reveal className="lg:col-span-8">
          <Accordion type="single" collapsible className="border-t border-linea">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`p-${i}`} className="border-b border-linea">
                <AccordionTrigger className="font-display rounded-none py-6 text-left text-[clamp(1.25rem,2vw,1.6rem)] font-light leading-snug tracking-[-0.01em] text-texto hover:no-underline [&>svg]:size-5 [&>svg]:text-laton-oscuro">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-[44rem] pb-7 text-[1.0625rem] leading-[1.7] text-texto-suave">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
