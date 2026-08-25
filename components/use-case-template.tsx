"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, Radio, Route, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage, type Language } from "@/components/language-provider"

type UseCaseContent = { title: string; eyebrow: string; summary: string; image: string; metric: string; metricLabel: string; features: string[]; workflow: { title: string; text: string }[] }

const content: Record<string, Record<Language, UseCaseContent>> = {
  business: {
    ru: { title: "Транспорт, который работает как система", eyebrow: "Решение для бизнеса", summary: "Единая платформа для логистики, контроля затрат и работы водителей — от одного автомобиля до распределенного автопарка.", image: "/business-logistics-trucks-and-delivery-vehicles.jpg", metric: "−18%", metricLabel: "потенциал снижения затрат", features: ["Контроль маршрутов и отклонений", "Аналитика топлива и простоев", "Отчеты по водителям и подразделениям", "Интеграция с учетными системами"], workflow: [{ title: "Подключаем", text: "Добавляем транспорт и настраиваем роли команды." }, { title: "Наблюдаем", text: "Собираем движение, события и ключевые показатели." }, { title: "Оптимизируем", text: "Находим потери и превращаем данные в действия." }] },
    en: { title: "Vehicles that operate as one system", eyebrow: "Business solution", summary: "One platform for logistics, cost control and driver performance—from a single vehicle to a distributed fleet.", image: "/business-logistics-trucks-and-delivery-vehicles.jpg", metric: "−18%", metricLabel: "potential cost reduction", features: ["Route and deviation control", "Fuel and idle-time analytics", "Driver and department reporting", "Integration with operational systems"], workflow: [{ title: "Connect", text: "Add vehicles and configure team permissions." }, { title: "Observe", text: "Capture movement, events and critical indicators." }, { title: "Optimize", text: "Find waste and turn data into clear action." }] },
  },
  personal: {
    ru: { title: "Спокойствие всегда на карте", eyebrow: "Решение для частных лиц", summary: "Понятный контроль семейного автомобиля, важные уведомления без лишнего шума и помощь в критической ситуации.", image: "/family-car-tracking-and-safety-monitoring.jpg", metric: "24/7", metricLabel: "контроль автомобиля", features: ["Точное местоположение автомобиля", "Уведомления о геозонах и скорости", "История поездок и остановок", "Сценарии защиты от угона"], workflow: [{ title: "Установите", text: "Подключите компактное устройство к автомобилю." }, { title: "Настройте", text: "Выберите важные события и безопасные зоны." }, { title: "Будьте рядом", text: "Получайте только сигналы, которые требуют внимания." }] },
    en: { title: "Peace of mind, always on the map", eyebrow: "Personal solution", summary: "Clear family-car visibility, meaningful alerts without noise, and support when something genuinely needs attention.", image: "/family-car-tracking-and-safety-monitoring.jpg", metric: "24/7", metricLabel: "vehicle visibility", features: ["Precise vehicle location", "Geofence and speed alerts", "Trip and stop history", "Anti-theft response scenarios"], workflow: [{ title: "Install", text: "Connect a compact device to the vehicle." }, { title: "Configure", text: "Choose meaningful events and safe zones." }, { title: "Stay close", text: "Receive only the signals that need attention." }] },
  },
  government: {
    ru: { title: "Прозрачность для служебного транспорта", eyebrow: "Решение для госструктур", summary: "Надежный мониторинг служебного транспорта с разграничением доступа, отчетностью и полной историей событий.", image: "/government-fleet-monitoring-and-security-systems.jpg", metric: "99.9%", metricLabel: "доступность платформы", features: ["Централизованный мониторинг", "Ролевой доступ и журнал событий", "Контроль маршрутов и регламентов", "Экспорт отчетности и API"], workflow: [{ title: "Проектируем", text: "Определяем требования, роли и уровни доступа." }, { title: "Развертываем", text: "Подключаем подразделения по согласованному плану." }, { title: "Контролируем", text: "Формируем измеримую картину работы транспорта." }] },
    en: { title: "Clarity for public-service fleets", eyebrow: "Government solution", summary: "Reliable monitoring for official vehicles with role-based access, reporting and a complete event history.", image: "/government-fleet-monitoring-and-security-systems.jpg", metric: "99.9%", metricLabel: "platform availability", features: ["Centralized fleet monitoring", "Role-based access and audit trail", "Route and policy compliance", "Reporting exports and API access"], workflow: [{ title: "Design", text: "Define requirements, roles and access levels." }, { title: "Deploy", text: "Connect departments through an agreed rollout plan." }, { title: "Govern", text: "Maintain a measurable view of fleet operations." }] },
  },
}

export function UseCaseTemplate({ slug }: { slug: string }) {
  const { language } = useLanguage()
  const item = content[slug]?.[language] ?? content.business[language]
  const labels = language === "ru" ? { back: "Все решения", included: "Все необходимое для старта", includedText: "Знакомые инструменты PILOT, настроенные под конкретную задачу.", process: "Как это работает", processText: "Простой путь от подключения до понятного результата.", cta: "Обсудить решение", ctaTitle: "Подберем решение под вашу задачу", ctaText: "Расскажите о транспорте и целях — мы предложим подходящий сценарий внедрения." } : { back: "All solutions", included: "Everything you need to start", includedText: "Familiar PILOT tools configured for this specific use case.", process: "How it works", processText: "A clear path from connection to measurable results.", cta: "Discuss this solution", ctaTitle: "Let’s shape the right solution", ctaText: "Tell us about your vehicles and goals—we’ll suggest a suitable rollout." }
  const icons = [Radio, Route, ShieldCheck]

  return (
    <main className="min-h-screen pt-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-card to-background py-16 sm:py-24">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container relative mx-auto px-4">
          <Link href="/#use-cases" className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-foreground/60 transition-colors hover:text-primary"><ArrowLeft className="size-4" />{labels.back}</Link>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="space-y-6 text-center lg:text-left">
              <p className="technical-label text-primary">{item.eyebrow}</p>
              <h1 className="text-5xl font-black leading-[.98] tracking-[-.055em] text-balance sm:text-6xl lg:text-7xl">{item.title}</h1>
              <p className="mx-auto max-w-2xl text-lg leading-relaxed text-foreground/65 sm:text-xl lg:mx-0">{item.summary}</p>
              <Button asChild size="lg" className="group px-8 py-6 text-lg"><Link href="/contact">{labels.cta}<ArrowRight className="transition-transform group-hover:translate-x-1" /></Link></Button>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary/10 to-accent/10">
                <Image src={item.image} alt={item.title} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="absolute bottom-3 right-3 max-w-[calc(100%-1.5rem)] border border-foreground/15 bg-background/95 p-4 text-center shadow-lg backdrop-blur sm:-bottom-6 sm:-right-2 sm:p-6 lg:-right-6"><strong className="block text-2xl font-bold text-primary">{item.metric}</strong><span className="text-sm text-foreground/60">{item.metricLabel}</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-foreground/10 bg-foreground py-16 text-background sm:py-24">
        <div className="container mx-auto px-4"><div className="mx-auto mb-14 max-w-3xl text-center"><h2 className="text-3xl font-bold text-balance sm:text-4xl lg:text-5xl">{labels.included}</h2><p className="mt-4 text-lg text-background/60 sm:text-xl">{labels.includedText}</p></div><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{item.features.map((feature) => <Card key={feature} className="border-0 border-t border-background/20 bg-transparent text-background shadow-none"><CardContent className="flex min-h-36 items-start gap-3 p-6"><div className="grid size-8 shrink-0 place-items-center border border-primary/40 bg-primary/10"><Check className="size-4 text-primary" /></div><span className="pt-1 text-lg font-medium">{feature}</span></CardContent></Card>)}</div></div>
      </section>

      <section className="py-20 sm:py-28"><div className="container mx-auto px-4"><div className="mx-auto mb-14 max-w-3xl text-center"><h2 className="text-4xl font-black tracking-[-.045em] text-balance sm:text-5xl lg:text-6xl">{labels.process}</h2><p className="mt-4 text-xl text-foreground/65">{labels.processText}</p></div><div className="grid gap-6 md:grid-cols-3">{item.workflow.map((step, index) => { const Icon = icons[index]; return <Card key={step.title} className="border-foreground/15 bg-card"><CardContent className="space-y-4 p-6"><div className="grid size-12 place-items-center border border-primary/25 bg-primary/10"><Icon className="size-6 text-primary" /></div><h3 className="text-xl font-semibold">{step.title}</h3><p className="leading-relaxed text-foreground/65">{step.text}</p></CardContent></Card> })}</div></div></section>

      <section className="bg-foreground py-20 text-background sm:py-24"><div className="container mx-auto px-4 text-center"><div className="mx-auto max-w-4xl space-y-7"><h2 className="text-4xl font-black tracking-[-.05em] text-balance sm:text-5xl lg:text-6xl">{labels.ctaTitle}</h2><p className="text-xl text-background/60">{labels.ctaText}</p><Button asChild size="lg" variant="secondary" className="group px-8 py-6 text-lg"><Link href="/contact">{labels.cta}<ArrowRight className="transition-transform group-hover:translate-x-1" /></Link></Button></div></div></section>
    </main>
  )
}
