"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-card to-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
                {t.hero.titleBefore}
                <span className="text-primary">{t.hero.titleHighlight}</span>
                {t.hero.titleAfter}
              </h1>
              {/* Updated text color for better contrast */}
              <p className="text-xl md:text-2xl text-foreground/70 text-pretty max-w-2xl">{t.hero.subtitle}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="text-lg px-8 py-6 group">
                {t.hero.tryFree}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                <Play className="mr-2 h-5 w-5" />
                {t.hero.watchDemo}
              </Button>
            </div>

            {/* Updated text color for better contrast */}
            <div className="flex items-center gap-8 text-sm text-foreground/60 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                {t.hero.trial}
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                {t.hero.noCommitment}
              </div>
            </div>
          </div>

          {/* Right content - Product mockup */}
          <div className="relative">
            <div className="relative bg-card rounded-2xl shadow-2xl p-8 border">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                <img
                  src="/modern-dashboard-interface-with-maps-and-vehicle-t.jpg"
                  alt={t.hero.imageAlt}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                {t.hero.realtime}
              </div>
              <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                99.9% Uptime
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
