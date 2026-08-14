"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function CtaSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">{t.cta.heading}</h2>
          <p className="text-xl text-primary-foreground/90 text-pretty">{t.cta.subtitle}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6 group">
              {t.cta.startFree}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
            >
              <Phone className="mr-2 h-5 w-5" />
              {t.cta.contact}
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-primary-foreground/80">
            <div>{t.cta.point1}</div>
            <div>{t.cta.point2}</div>
            <div>{t.cta.point3}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
