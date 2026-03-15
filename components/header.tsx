"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Catálogo", href: "#catalogo" },
  { label: "Distribuidores", href: "#distribuidores" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90 border-b border-[#C4A882]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
       {/* Logo */}
<a href="#inicio" className="flex items-center gap-3">
  <div className="h-20 w-20 rounded flex items-center justify-center p-1">
    <img
      src="/logo.png"
      alt="Logo"
      className="h-full w-full object-contain"
    />
  </div>
            <div className="hidden sm:block">
              <p className="font-serif text-xl font-semibold text-[#5C4A35]">Ataúdes Madrid</p>
              <p className="text-xs text-[#8C7B6B]">Uruapan, Michoacán</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#5C4A35] hover:text-[#7A5C3F] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button asChild className="bg-[#5C4A35] hover:bg-[#7A5C3F] text-white">
              <a href="#contacto">Solicitar cotización</a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-[#5C4A35]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#C4A882]">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-[#5C4A35] hover:text-[#7A5C3F] transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button asChild className="mt-2 bg-[#5C4A35] hover:bg-[#7A5C3F] text-white">
                <a href="#contacto" onClick={() => setMobileMenuOpen(false)}>
                  Solicitar cotización
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
