import { MessageSquare, FileText, ClipboardCheck, Truck } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Contacto",
    description: "Comuníquese con nosotros por teléfono, WhatsApp o correo electrónico para conocer sus necesidades."
  },
  {
    number: "02",
    icon: FileText,
    title: "Cotización",
    description: "Reciba una cotización personalizada según los modelos, cantidades y especificaciones requeridas."
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Pedido",
    description: "Confirme su pedido con las condiciones acordadas. Fabricamos según sus especificaciones."
  },
  {
    number: "04",
    icon: Truck,
    title: "Entrega",
    description: "Envío seguro a cualquier punto de la República Mexicana con seguimiento de pedido."
  }
]

export function ProcessSection() {
  return (
    <section id="distribuidores" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-[#7A5C3F] uppercase tracking-wider mb-3">
            Cómo trabajamos
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5C4A35] mb-4">
            Proceso para distribuidores
          </h2>
          <p className="text-[#8C7B6B] max-w-2xl mx-auto">
            Un proceso simple y transparente para establecer una relación comercial 
            de largo plazo con su funeraria o distribuidora.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px bg-[#C4A882]" />
              )}
              
              <div className="text-center">
                {/* Number circle */}
                <div className="relative inline-flex mb-6">
                  <div className="h-24 w-24 rounded-full border-2 border-[#C4A882] flex items-center justify-center bg-white">
                    <div className="h-16 w-16 rounded-full bg-[#5C4A35]/10 flex items-center justify-center">
                      <step.icon className="h-7 w-7 text-[#5C4A35]" />
                    </div>
                  </div>
                  <span className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-[#5C4A35] text-white text-sm font-semibold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>
                
                <h3 className="font-serif text-xl font-semibold text-[#5C4A35] mb-3">
                  {step.title}
                </h3>
                <p className="text-[#8C7B6B] text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
