"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Building2, Users, Shield } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const icons = [Building2, Users, Shield]
const slugs = ["business", "personal", "government"]
const images = [
  "/business-logistics-trucks-and-delivery-vehicles.jpg",
  "/family-car-tracking-and-safety-monitoring.jpg",
  "/government-fleet-monitoring-and-security-systems.jpg",
]

export function UseCasesSection() {
  const { t, language } = useLanguage()

  return (
    <section id="use-cases" className="scroll-mt-20 border-t border-foreground/10 bg-muted/50 py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-black tracking-[-0.045em] text-balance sm:text-5xl lg:text-6xl">{t.useCases.heading}</h2>
          <p className="text-xl text-foreground/70 text-pretty max-w-3xl mx-auto">{t.useCases.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.useCases.items.map((useCase, index) => {
            const Icon = icons[index]
            return (
              <Link href={`/use-cases/${slugs[index]}`} key={useCase.title} className="block">
              <Card
                className="group overflow-hidden border-foreground/15 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_24px_60px_-32px_oklch(0.19_0.025_255_/_0.5)]"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={images[index] || "/placeholder.svg"}
                    alt={useCase.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 border border-primary/25 bg-primary/10 rounded-none flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">{useCase.title}</h3>
                  </div>
                  <p className="text-foreground/70 text-pretty">{useCase.description}</p>
                  <div className="flex items-center justify-between pt-2 text-sm font-semibold text-primary"><span>{language === "ru" ? "Подробнее" : "Explore"}</span><ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
                </CardContent>
              </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
