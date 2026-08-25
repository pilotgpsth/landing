"use client"

import type { FormEvent } from "react"
import { Mail, MapPin, Phone, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "@/components/language-provider"

export function ContactPage() {
  const { language } = useLanguage()
  const t = language === "ru" ? {
    eyebrow: "Связаться с PILOT", title: "Давайте обсудим ваш транспорт", subtitle: "Расскажите о задаче, размере автопарка и желаемом результате. Мы ответим с понятным следующим шагом.", email: "Электронная почта", phone: "Телефон", office: "Офис", address: "Москва, Россия", formTitle: "Коротко о вашей задаче", name: "Имя", company: "Компания", reply: "Email или телефон", message: "Что вы хотите улучшить?", send: "Отправить запрос", note: "При отправке откроется ваше почтовое приложение с готовым письмом.", namePlaceholder: "Как к вам обращаться", companyPlaceholder: "Название компании", replyPlaceholder: "name@company.com", messagePlaceholder: "Например: контролировать 40 автомобилей и снизить расходы на топливо",
  } : {
    eyebrow: "Contact PILOT", title: "Let’s talk about your vehicles", subtitle: "Tell us about the challenge, fleet size and outcome you want. We’ll respond with a clear next step.", email: "Email", phone: "Phone", office: "Office", address: "Moscow, Russia", formTitle: "Tell us about your needs", name: "Name", company: "Company", reply: "Email or phone", message: "What would you like to improve?", send: "Send enquiry", note: "Submitting opens your email app with a prepared message.", namePlaceholder: "Your name", companyPlaceholder: "Company name", replyPlaceholder: "name@company.com", messagePlaceholder: "For example: monitor 40 vehicles and reduce fuel costs",
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`PILOT enquiry — ${data.get("company") || data.get("name")}`)
    const body = encodeURIComponent(`${t.name}: ${data.get("name")}\n${t.company}: ${data.get("company")}\n${t.reply}: ${data.get("reply")}\n\n${data.get("message")}`)
    window.location.href = `mailto:info@pilot-monitoring.ru?subject=${subject}&body=${body}`
  }

  const methods = [
    { icon: Mail, label: t.email, value: "info@pilot-monitoring.ru", href: "mailto:info@pilot-monitoring.ru" },
    { icon: Phone, label: t.phone, value: "+7 (800) 123-45-67", href: "tel:+78001234567" },
    { icon: MapPin, label: t.office, value: t.address },
  ]

  return (
    <main className="min-h-screen pt-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-card to-background py-16 sm:py-24">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <p className="technical-label text-primary">{t.eyebrow}</p>
            <h1 className="mt-5 text-5xl font-black leading-[.98] tracking-[-.055em] text-balance sm:text-6xl lg:text-7xl">{t.title}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/65 sm:text-xl">{t.subtitle}</p>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
            {methods.map(({ icon: Icon, label, value, href }) => <Card key={label} className="border-foreground/15 bg-card"><CardContent className="flex items-center gap-4 p-5"><div className="grid size-11 shrink-0 place-items-center border border-primary/25 bg-primary/10"><Icon className="size-5 text-primary" /></div><div className="min-w-0"><p className="text-sm text-foreground/50">{label}</p>{href ? <a href={href} className="break-words font-semibold transition-colors hover:text-primary">{value}</a> : <p className="font-semibold">{value}</p>}</div></CardContent></Card>)}
          </div>
        </div>
      </section>

      <section className="border-t border-foreground/10 bg-muted/50 py-20 sm:py-28">
        <div className="container mx-auto px-4">
          <Card className="mx-auto max-w-3xl border-foreground/15 bg-card shadow-[0_24px_70px_-42px_oklch(0.19_0.025_255_/_0.5)]">
            <CardContent className="p-6 sm:p-10">
              <h2 className="text-3xl font-bold tracking-[-.035em] sm:text-4xl">{t.formTitle}</h2>
              <form onSubmit={submit} className="mt-8 space-y-6">
                <div className="grid gap-6 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="name">{t.name}</Label><Input id="name" name="name" required autoComplete="name" placeholder={t.namePlaceholder} /></div><div className="space-y-2"><Label htmlFor="company">{t.company}</Label><Input id="company" name="company" autoComplete="organization" placeholder={t.companyPlaceholder} /></div></div>
                <div className="space-y-2"><Label htmlFor="reply">{t.reply}</Label><Input id="reply" name="reply" required autoComplete="email" placeholder={t.replyPlaceholder} /></div>
                <div className="space-y-2"><Label htmlFor="message">{t.message}</Label><Textarea id="message" name="message" required rows={6} placeholder={t.messagePlaceholder} /></div>
                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="max-w-md text-sm text-foreground/50">{t.note}</p><Button type="submit" size="lg" className="group w-full px-7 sm:w-auto">{t.send}<Send className="transition-transform group-hover:translate-x-1" /></Button></div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
