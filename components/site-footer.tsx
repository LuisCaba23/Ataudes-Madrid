import { site } from "@/lib/site"

const nav = [
  { label: "Modelos", href: "#modelos" },
  { label: "Oficio", href: "#oficio" },
  { label: "Proceso", href: "#proceso" },
  { label: "Maderas", href: "#maderas" },
  { label: "Funerarias", href: "#funerarias" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink text-crema">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/emblema-claro.png" alt="" width={64} height={64} className="h-12 w-12 object-contain" />
              <p className="font-display text-[2rem] font-light leading-none tracking-[-0.02em]">Ataúdes Madrid</p>
            </div>
            <p className="mt-6 max-w-[24rem] leading-[1.7] text-crema-suave">
              {site.tagline}. Fabricantes de ataúdes finos de madera en Uruapan, Michoacán.
            </p>
          </div>

          <nav aria-label="Pie de página" className="md:col-span-3">
            <h2 className="text-sm text-crema-suave">Secciones</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-line text-crema/85 hover:text-crema">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-sm text-crema-suave">Contacto</h2>
            <address className="mt-4 space-y-2.5 not-italic">
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="link-line block w-fit text-crema/85 hover:text-crema">
                  {p.display}
                </a>
              ))}
              <a href={`mailto:${site.email}`} className="link-line block w-fit break-all text-crema/85 hover:text-crema">
                {site.email}
              </a>
              <p className="pt-2 text-crema-suave">
                {site.address.street}, {site.address.locality}
                <br />
                {site.address.city}, {site.address.region}, México
              </p>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="link-line inline-block pt-2 text-crema/85 hover:text-crema"
              >
                Facebook
              </a>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.8125rem] text-crema-suave sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Ataúdes Madrid. Todos los derechos reservados.</p>
          {/* TODO: enlazar el aviso de privacidad cuando exista */}
          <p>Uruapan, Michoacán, México</p>
        </div>
      </div>
    </footer>
  )
}
