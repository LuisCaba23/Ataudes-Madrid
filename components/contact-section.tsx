"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    email: "",
    telefono: "",
    mensaje: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="contacto" className="py-24 bg-[#EDE8E0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-[#7A5C3F] uppercase tracking-wider mb-3">
            Contáctenos
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#5C4A35] mb-4">
            Solicite su cotización
          </h2>
          <p className="text-[#8C7B6B] max-w-2xl mx-auto">
            Complete el formulario o comuníquese directamente con nosotros. 
            Responderemos a su solicitud en menos de 24 horas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact form */}
          <Card className="lg:col-span-3 border-[#C4A882] bg-white">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="nombre" className="text-sm font-medium text-[#2A1F14]">
                      Nombre completo *
                    </label>
                    <Input
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Su nombre"
                      required
                      className="bg-white border-[#C4A882] focus:border-[#5C4A35]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="empresa" className="text-sm font-medium text-[#2A1F14]">
                      Empresa / Funeraria *
                    </label>
                    <Input
                      id="empresa"
                      name="empresa"
                      value={formData.empresa}
                      onChange={handleChange}
                      placeholder="Nombre de su empresa"
                      required
                      className="bg-white border-[#C4A882] focus:border-[#5C4A35]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-[#2A1F14]">
                      Correo electrónico *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="correo@ejemplo.com"
                      required
                      className="bg-white border-[#C4A882] focus:border-[#5C4A35]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="telefono" className="text-sm font-medium text-[#2A1F14]">
                      Teléfono *
                    </label>
                    <Input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="(452) 123-4567"
                      required
                      className="bg-white border-[#C4A882] focus:border-[#5C4A35]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="mensaje" className="text-sm font-medium text-[#2A1F14]">
                    Mensaje / Detalles de su pedido
                  </label>
                  <Textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    placeholder="Describa los productos de su interés, cantidades aproximadas, etc."
                    rows={5}
                    className="bg-white border-[#C4A882] focus:border-[#5C4A35] resize-none"
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg"
                  className="w-full sm:w-auto bg-[#5C4A35] hover:bg-[#7A5C3F] text-white"
                >
                  Enviar solicitud
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            {/* WhatsApp button */}
            <Card className="border-[#25D366]/30 bg-[#25D366]/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-full bg-[#25D366] flex items-center justify-center">
                    <MessageCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2A1F14]">WhatsApp Directo</p>
                    <p className="text-sm text-[#8C7B6B]">Respuesta inmediata</p>
                  </div>
                </div>
                <Button 
                  asChild 
                  className="w-full bg-[#25D366] hover:bg-[#1da851] text-white"
                >
                  <a 
                    href="https://wa.me/524521234567" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Enviar mensaje por WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Contact details */}
            <Card className="border-[#C4A882] bg-white">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#5C4A35]/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-[#5C4A35]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#2A1F14]">Teléfono</p>
                    <p className="text-[#8C7B6B]">(452) 123-4567</p>
                    <p className="text-[#8C7B6B]">(452) 765-4321</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#5C4A35]/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-[#5C4A35]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#2A1F14]">Correo electrónico</p>
                    <p className="text-[#8C7B6B]">ventas@ataudesmadrid.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-[#5C4A35]/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-[#5C4A35]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#2A1F14]">Dirección</p>
                    <p className="text-[#8C7B6B]">
                      Av. Lázaro Cárdenas 1234<br />
                      Col. Centro<br />
                      Uruapan, Michoacán, México<br />
                      C.P. 60000
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hours */}
            <Card className="border-[#C4A882] bg-white">
              <CardContent className="p-6">
                <p className="font-medium text-[#2A1F14] mb-3">Horario de atención</p>
                <div className="space-y-1 text-sm text-[#8C7B6B]">
                  <p>Lunes a Viernes: 8:00 - 18:00</p>
                  <p>Sábados: 9:00 - 14:00</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
