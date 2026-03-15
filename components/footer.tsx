import { Facebook, Instagram, Mail } from "lucide-react"

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Catálogo", href: "#catalogo" },
  { label: "Distribuidores", href: "#distribuidores" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
]

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Mail, href: "mailto:ventas@ataudesmadrid.com", label: "Email" },
]

export function Footer() {
  return (
    <footer className="bg-[#5C4A35]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {/* Brand */}
<div className="lg:col-span-2">
  <div className="flex items-center gap-3 mb-4">
    <img
      src="/logo.png"
      alt="Logo"
      className="h-18 w-18 object-contain"
    />
              <div>
                <p className="font-serif text-lg font-semibold text-white">Ataúdes Madrid</p>
              </div>
            </div>
            <p className="text-white/70 text-sm max-w-md mb-6 leading-relaxed">
              Fabricantes de ataúdes de madera de alta calidad desde 1985. 
              Servicio a funerarias y distribuidores en toda la República Mexicana.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-full bg-white/10 hover:bg-[#C4A882]/20 flex items-center justify-center transition-colors group"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5 text-white/60 group-hover:text-[#C4A882] transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-semibold text-[#C4A882] mb-4">Navegación</p>
            <nav className="space-y-3">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-sm text-white/70 hover:text-[#C4A882] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Address */}
          <div>
            <p className="font-semibold text-[#C4A882] mb-4">Ubicación</p>
            <address className="not-italic text-sm text-white/70 space-y-2">
              <p>Av. Lázaro Cárdenas 1234</p>
              <p>Col. Centro</p>
              <p>Uruapan, Michoacán</p>
              <p>México, C.P. 60000</p>
            </address>
            <div className="mt-4 space-y-1 text-sm text-white/70">
              <p>Tel: (452) 123-4567</p>
              <p>ventas@ataudesmadrid.com</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Ataúdes Madrid. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/50 hover:text-[#C4A882] transition-colors">
              Aviso de privacidad
            </a>
            <a href="#" className="text-xs text-white/50 hover:text-[#C4A882] transition-colors">
              Términos y condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
