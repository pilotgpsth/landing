"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function CtaSection() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="scroll-mt-20 bg-foreground py-20 text-background sm:py-28">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-4xl font-black tracking-[-0.05em] text-balance sm:text-5xl lg:text-7xl">{t.cta.heading}</h2>
          <p className="text-xl text-background/60 text-pretty">{t.cta.subtitle}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" variant="secondary" className="group px-8 py-6 text-lg">
              <a href="/contact">{t.cta.startFree}<ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" /></a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-background/25 text-background hover:bg-background/10 bg-transparent"
            >
              <a href="tel:+78001234567"><Phone className="mr-2 h-5 w-5" />{t.cta.contact}</a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-background/50">
            <div>{t.cta.point1}</div>
            <div>{t.cta.point2}</div>
            <div>{t.cta.point3}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
