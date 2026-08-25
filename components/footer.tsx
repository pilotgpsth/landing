"use client"

import { Mail, Phone, MapPin } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-background border-t border-foreground/10 py-14">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="space-y-4">
            <div className="text-2xl font-black tracking-[-0.06em] text-foreground">PILOT</div>
            <p className="text-foreground/70 text-pretty">{t.footer.description}</p>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h3 className="font-semibold">{t.footer.productTitle}</h3>
            <ul className="space-y-2 text-foreground/60">
              {t.footer.product.map((item, index) => (
                <li key={index}>
                  <a href="#contact" className="hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold">{t.footer.supportTitle}</h3>
            <ul className="space-y-2 text-foreground/60">
              {t.footer.support.map((item, index) => (
                <li key={index}>
                  <a href="#contact" className="hover:text-foreground transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold">{t.footer.contactTitle}</h3>
            <div className="space-y-3 text-foreground/60">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@pilot-monitoring.ru</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+7 (800) 123-45-67</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{t.footer.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center text-foreground/60">
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
