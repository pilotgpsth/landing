"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function ProductInfoSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center">
              <img
                src="/fleet-management-dashboard-with-vehicle-icons-and-.jpg"
                alt={t.product.imageAlt}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            {/* Stats overlay */}
            <div className="absolute -bottom-6 -right-6 bg-card border rounded-xl p-6 shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{t.product.statValue}</div>
                <div className="text-sm text-foreground/60">{t.product.statLabel}</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">{t.product.heading}</h2>
              <p className="text-xl text-foreground/70 text-pretty">{t.product.subtitle}</p>
            </div>

            <div className="space-y-3">
              {t.product.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-lg">{feature}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="text-lg px-8 py-6">
              {t.product.learnMore}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
