import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const products = [
  {
    name: "Modelo Imperial",
    wood: "Cedro Rojo",
    finish: "Acabado satinado",
    image: "/placeholder-coffin-1.jpg"
  },
  {
    name: "Modelo Clásico",
    wood: "Pino Premium",
    finish: "Acabado natural",
    image: "/placeholder-coffin-2.jpg"
  },
  {
    name: "Modelo Elegante",
    wood: "Nogal",
    finish: "Acabado brillante",
    image: "/placeholder-coffin-3.jpg"
  },
  {
    name: "Modelo Tradicional",
    wood: "Encino",
    finish: "Acabado mate",
    image: "/placeholder-coffin-4.jpg"
  }
]

export function CatalogSection() {
  return (
    <section id="catalogo" className="py-24 bg-[#EDE8E0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12">
          <div>
            <p className="text-sm font-medium text-[#7A5C3F] uppercase tracking-wider mb-3">
              Nuestros productos
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5C4A35]">
              Catálogo de ataúdes
            </h2>
          </div>
          <Button variant="ghost" className="text-[#5C4A35] hover:text-[#7A5C3F] mt-4 sm:mt-0" asChild>
            <a href="#contacto" className="flex items-center gap-2">
              Ver catálogo completo
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Card 
              key={index} 
              className="group overflow-hidden border-[#C4A882] bg-white hover:border-[#5C4A35]/30 transition-all duration-300 hover:shadow-lg"
            >
              {/* Image placeholder */}
              <div className="aspect-[4/3] bg-[#EDE8E0] relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-[#C4A882]/30 flex items-center justify-center">
                      <span className="text-2xl text-[#5C4A35]/40">AM</span>
                    </div>
                    <p className="text-xs text-[#8C7B6B]">Imagen del producto</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-[#5C4A35]/0 group-hover:bg-[#5C4A35]/5 transition-colors" />
              </div>
              
              <CardContent className="p-5">
                <h3 className="font-serif text-lg font-semibold text-[#2A1F14] mb-2">
                  {product.name}
                </h3>
                <div className="space-y-1 mb-4">
                  <p className="text-sm text-[#8C7B6B]">
                    <span className="font-medium text-[#2A1F14]">Madera:</span> {product.wood}
                  </p>
                  <p className="text-sm text-[#8C7B6B]">
                    {product.finish}
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full border-[#C4A882] text-[#5C4A35] hover:bg-[#5C4A35] hover:text-white transition-colors"
                  asChild
                >
                  <a href="#contacto">Solicitar precio</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
