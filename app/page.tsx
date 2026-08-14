import { LanguageProvider } from "@/components/language-provider"
import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ProductInfoSection } from "@/components/product-info-section"
import { UseCasesSection } from "@/components/use-cases-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function LandingPage() {
  return (
    <LanguageProvider>
      <SiteHeader />
      <main className="min-h-screen">
        <HeroSection />
        <BenefitsSection />
        <ProductInfoSection />
        <UseCasesSection />
        <CtaSection />
        <Footer />
      </main>
    </LanguageProvider>
  )
}
