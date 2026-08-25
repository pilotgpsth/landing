"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/components/language-provider"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { language } = useLanguage()
  const labels = language === "ru"
    ? { product: "Платформа", solutions: "Решения", contact: "Контакты", menu: "Открыть меню", close: "Закрыть меню" }
    : { product: "Platform", solutions: "Solutions", contact: "Contact", menu: "Open menu", close: "Close menu" }
  const links = [
    { href: "/#product", label: labels.product },
    { href: "/#use-cases", label: labels.solutions },
    { href: "/contact", label: labels.contact },
  ]

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/10 bg-background/85 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-black tracking-[-0.06em] text-foreground" aria-label="PILOT home">PILOT<span className="text-primary">.</span></Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} className="rounded-full px-4 py-2 text-sm font-medium text-foreground/60 transition-colors hover:bg-foreground/5 hover:text-foreground">{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <button type="button" onClick={() => setOpen((value) => !value)} className="relative grid size-10 place-items-center rounded-full border border-foreground/15 transition-colors hover:bg-foreground/5 md:hidden" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? labels.close : labels.menu}>
            <Menu className={`absolute size-5 transition-all duration-300 ${open ? "scale-75 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"}`} />
            <X className={`absolute size-5 transition-all duration-300 ${open ? "scale-100 rotate-0 opacity-100" : "scale-75 -rotate-90 opacity-0"}`} />
          </button>
        </div>
      </div>
      <div id="mobile-navigation" className={`grid transition-[grid-template-rows,visibility] duration-500 ease-[cubic-bezier(.22,1,.36,1)] md:hidden ${open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <nav className="border-t border-foreground/10 px-4 pb-8 pt-4" aria-label="Mobile navigation">
            {links.map((link, index) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`flex items-center justify-between border-b border-foreground/10 py-5 text-2xl font-bold tracking-[-.03em] transition-all duration-500 hover:text-primary ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`} style={{ transitionDelay: open ? `${index * 70 + 80}ms` : "0ms" }}><span>{link.label}</span><span className="technical-label text-foreground/35">0{index + 1}</span></Link>)}
          </nav>
        </div>
      </div>
    </header>
  )
}
