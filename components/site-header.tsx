"use client"

import { LanguageToggle } from "@/components/language-toggle"

export function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <div className="text-xl font-bold text-primary">PILOT</div>
        <LanguageToggle />
      </div>
    </header>
  )
}
