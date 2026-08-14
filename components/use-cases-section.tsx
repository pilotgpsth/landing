"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Building2, Users, Shield } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

const icons = [Building2, Users, Shield]
const images = [
  "/business-logistics-trucks-and-delivery-vehicles.jpg",
  "/family-car-tracking-and-safety-monitoring.jpg",
  "/government-fleet-monitoring-and-security-systems.jpg",
]

export function UseCasesSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">{t.useCases.heading}</h2>
          <p className="text-xl text-foreground/70 text-pretty max-w-3xl mx-auto">{t.useCases.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.useCases.items.map((useCase, index) => {
            const Icon = icons[index]
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={images[index] || "/placeholder.svg"}
                    alt={useCase.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">{useCase.title}</h3>
                  </div>
                  <p className="text-foreground/70 text-pretty">{useCase.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
