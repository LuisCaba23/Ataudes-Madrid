import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { OficioSection } from "@/components/oficio-section"
import { CatalogoSection } from "@/components/catalogo-section"
import { ProcesoSection } from "@/components/proceso-section"
import { MaderasSection } from "@/components/maderas-section"
import { FunerariasSection } from "@/components/funerarias-section"
import { FaqSection, faqs } from "@/components/faq-section"
import { ContactoSection } from "@/components/contacto-section"
import { SiteFooter } from "@/components/site-footer"

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <CatalogoSection />
        <OficioSection />
        <ProcesoSection />
        <MaderasSection />
        <FunerariasSection />
        <FaqSection />
        <ContactoSection />
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  )
}
