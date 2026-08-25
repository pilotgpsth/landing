"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import Image from "next/image"

export function ProductInfoSection() {
  const { t } = useLanguage()

  return (
    <section id="product" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary/10 to-accent/10">
              <Image
                src="/fleet-management-dashboard-with-vehicle-icons-and-.jpg"
                alt={t.product.imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            {/* Stats overlay */}
            <div className="absolute bottom-3 right-3 max-w-[calc(100%-1.5rem)] rounded-none border border-foreground/15 bg-background/95 p-4 shadow-lg backdrop-blur sm:-bottom-6 sm:-right-2 sm:p-6 lg:-right-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{t.product.statValue}</div>
                <div className="text-sm text-foreground/60">{t.product.statLabel}</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-black tracking-[-0.045em] text-balance sm:text-5xl lg:text-6xl">{t.product.heading}</h2>
              <p className="text-xl text-foreground/70 text-pretty">{t.product.subtitle}</p>
            </div>

            <div className="space-y-3">
              {t.product.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 border border-primary/30 bg-primary/10 rounded-none flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-lg">{feature}</span>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="px-8 py-6 text-lg">
              <a href="#use-cases">{t.product.learnMore}</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
