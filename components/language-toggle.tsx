"use client"

import { useLanguage, type Language } from "@/components/language-provider"
import { cn } from "@/lib/utils"

const options: { value: Language; label: string }[] = [
  { value: "ru", label: "RU" },
  { value: "en", label: "EN" },
]

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      className="inline-flex items-center rounded-full border bg-card/80 p-1 backdrop-blur"
      role="group"
      aria-label="Language selector"
    >
      {options.map((option) => {
        const isActive = language === option.value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLanguage(option.value)}
            aria-pressed={isActive}
            className={cn(
              "rounded-full px-3 py-1 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-foreground/60 hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
