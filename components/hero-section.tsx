import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Truck, Users } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center bg-[#EDE8E0] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      {/* Decorative line */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-32 bg-[#5C4A35] hidden lg:block" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#5C4A35]/10 rounded-full mb-8">
            <span className="h-2 w-2 rounded-full bg-[#5C4A35] animate-pulse" />
            <span className="text-sm font-medium text-[#7A5C3F]">Fabricantes desde 1985</span>
          </div>

          {/* Main heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#5C4A35] leading-tight mb-6">
            Fabricantes de ataúdes de madera para funerarias y distribuidores
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-[#8C7B6B] mb-10 max-w-2xl leading-relaxed">
            Fabricación directa desde nuestro taller en Uruapan, Michoacán. 
            Maderas selectas de la región con envío a toda la República Mexicana.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button asChild size="lg" className="bg-[#5C4A35] hover:bg-[#7A5C3F] text-white">
              <a href="#contacto" className="flex items-center gap-2">
                Solicitar cotización
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-[#C4A882] text-[#5C4A35] hover:bg-[#5C4A35]/5">
              <a href="#catalogo">Ver catálogo</a>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#C4A882]">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#5C4A35]/10 flex items-center justify-center">
                <Award className="h-5 w-5 text-[#5C4A35]" />
              </div>
              <div>
                <p className="font-semibold text-[#2A1F14]">+35 años</p>
                <p className="text-sm text-[#8C7B6B]">de experiencia</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#5C4A35]/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-[#5C4A35]" />
              </div>
              <div>
                <p className="font-semibold text-[#2A1F14]">+200</p>
                <p className="text-sm text-[#8C7B6B]">clientes activos</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#5C4A35]/10 flex items-center justify-center">
                <Truck className="h-5 w-5 text-[#5C4A35]" />
              </div>
              <div>
                <p className="font-semibold text-[#2A1F14]">Nacional</p>
                <p className="text-sm text-[#8C7B6B]">envío a todo México</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
