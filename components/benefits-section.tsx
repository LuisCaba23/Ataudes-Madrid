import { Card, CardContent } from "@/components/ui/card"
import { Factory, Package, Truck, Handshake } from "lucide-react"

const benefits = [
  {
    icon: Factory,
    title: "Fabricación propia",
    description: "Taller propio en Uruapan con artesanos especializados. Control total de calidad desde la selección de madera hasta el acabado final."
  },
  {
    icon: Package,
    title: "Pedidos por volumen",
    description: "Precios especiales para pedidos mayoristas. Flexibilidad en cantidades y personalización de modelos según sus necesidades."
  },
  {
    icon: Truck,
    title: "Distribución nacional",
    description: "Envíos a toda la República Mexicana con embalaje especializado. Tiempos de entrega competitivos y seguimiento de pedidos."
  },
  {
    icon: Handshake,
    title: "Trato personalizado",
    description: "Atención directa con nuestro equipo de ventas. Asesoría en selección de modelos y opciones de financiamiento para distribuidores."
  }
]

export function BenefitsSection() {
  return (
    <section id="nosotros" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-[#7A5C3F] uppercase tracking-wider mb-3">
            Nuestras ventajas
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5C4A35] mb-4">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-[#8C7B6B] max-w-2xl mx-auto">
            Más de tres décadas fabricando ataúdes de madera de la más alta calidad 
            para funerarias y distribuidores en todo México.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <Card 
              key={index} 
              className="group border-[#C4A882] bg-white hover:border-[#5C4A35]/30 transition-all duration-300 hover:shadow-lg"
            >
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-lg bg-[#5C4A35]/10 flex items-center justify-center mb-5 group-hover:bg-[#5C4A35]/20 transition-colors">
                  <benefit.icon className="h-6 w-6 text-[#5C4A35]" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#2A1F14] mb-3">
                  {benefit.title}
                </h3>
                <p className="text-[#8C7B6B] text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
