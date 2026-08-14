"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Shield, Zap, BarChart3, Globe } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

const icons = [Shield, Zap, BarChart3, Globe]

export function BenefitsSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">{t.benefits.heading}</h2>
          <p className="text-xl text-foreground/70 text-pretty max-w-3xl mx-auto">{t.benefits.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.benefits.items.map((benefit, index) => {
            const Icon = icons[index]
            return (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{benefit.title}</h3>
                  <p className="text-foreground/70 text-pretty">{benefit.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
