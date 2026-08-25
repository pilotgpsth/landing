"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Shield, Zap, BarChart3, Globe } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

const icons = [Shield, Zap, BarChart3, Globe]

export function BenefitsSection() {
  const { t } = useLanguage()

  return (
    <section className="border-y border-foreground/10 bg-foreground py-16 text-background sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">{t.benefits.heading}</h2>
          <p className="text-xl text-background/60 text-pretty max-w-3xl mx-auto">{t.benefits.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.benefits.items.map((benefit, index) => {
            const Icon = icons[index]
            return (
              <Card key={index} className="group border-0 border-t border-background/20 bg-transparent text-background shadow-none transition-colors hover:bg-background/5">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 border border-primary/40 bg-primary/10 rounded-none flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{benefit.title}</h3>
                  <p className="text-background/60 text-pretty">{benefit.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
