"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import Image from "next/image"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="top" className="relative flex min-h-screen scroll-mt-20 items-center pt-16 justify-center overflow-hidden bg-gradient-to-br from-background via-card to-background">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container relative z-10 mx-auto px-4 py-20 sm:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
          {/* Left content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-5">
              <div className="technical-label flex items-center justify-center gap-3 text-primary lg:justify-start"><span className="h-px w-8 bg-primary" />{t.hero.eyebrow}</div>
              <h1 className="text-5xl font-black leading-[0.94] tracking-[-0.065em] text-balance sm:text-6xl lg:text-7xl xl:text-8xl">
                {t.hero.titleBefore}
                <span className="text-primary">{t.hero.titleHighlight}</span>
                {t.hero.titleAfter}
              </h1>
              {/* Updated text color for better contrast */}
              <p className="text-lg leading-relaxed text-foreground/65 text-pretty max-w-xl sm:text-xl">{t.hero.subtitle}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="group px-8 py-6 text-lg">
                <a href="#contact">{t.hero.tryFree}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" /></a>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                <a href="#product"><Play className="mr-2 h-5 w-5" />
                {t.hero.watchDemo}</a>
              </Button>
            </div>

            {/* Updated text color for better contrast */}
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-foreground/60 lg:justify-start">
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
            <div className="relative rounded-[1.5rem] border border-foreground/15 bg-foreground p-2 shadow-[0_30px_80px_-30px_oklch(0.19_0.025_255_/_0.5)] sm:p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1rem] bg-gradient-to-br from-primary/20 to-accent/20">
                <Image
                  src="/modern-dashboard-interface-with-maps-and-vehicle-t.jpg"
                  alt={t.hero.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 right-2 bg-primary sm:-right-4 text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                {t.hero.realtime}
              </div>
              <div className="absolute -bottom-4 left-2 bg-accent sm:-left-4 text-accent-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                99.9% Uptime
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
