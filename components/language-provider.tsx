"use client"

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"

export type Language = "ru" | "en"

type Dict = typeof translations.ru

export const translations = {
  ru: {
    hero: {
      eyebrow: "01 · Интеллект автопарка",
      titleBefore: "Революция в ",
      titleHighlight: "мониторинге",
      titleAfter: " транспорта",
      subtitle:
        "Современная платформа для отслеживания и управления транспортными средствами в режиме реального времени",
      tryFree: "Попробовать бесплатно",
      watchDemo: "Смотреть демо",
      trial: "Бесплатный пробный период",
      noCommitment: "Без обязательств",
      realtime: "В реальном времени",
      imageAlt: "Интерфейс платформы мониторинга",
    },
    benefits: {
      heading: "Почему выбирают нашу платформу",
      subtitle: "Современные технологии и проверенные решения для эффективного управления транспортом",
      items: [
        {
          title: "Безопасность данных",
          description: "Защищенная передача и хранение данных с использованием современных протоколов шифрования",
        },
        {
          title: "Мгновенные уведомления",
          description: "Получайте уведомления о важных событиях в режиме реального времени",
        },
        {
          title: "Детальная аналитика",
          description: "Подробные отчеты и аналитика для оптимизации работы транспорта",
        },
        {
          title: "Глобальное покрытие",
          description: "Отслеживание транспорта в любой точке мира с высокой точностью",
        },
      ],
    },
    product: {
      heading: "Полный контроль над вашим автопарком",
      subtitle:
        "Наша платформа предоставляет все необходимые инструменты для эффективного управления транспортными средствами",
      features: [
        "GPS-трекинг в реальном времени",
        "Мониторинг расхода топлива",
        "Контроль скоростного режима",
        "Геозоны и маршруты",
        "Отчеты и аналитика",
        "Мобильное приложение",
      ],
      learnMore: "Узнать больше",
      statValue: "10,000+",
      statLabel: "Активных транспортных средств",
      imageAlt: "Управление автопарком",
    },
    useCases: {
      heading: "Решения для любых задач",
      subtitle: "Наша платформа адаптируется под потребности различных сфер деятельности",
      items: [
        {
          title: "Для бизнеса",
          description: "Оптимизация логистики, контроль расходов и повышение эффективности доставки",
        },
        {
          title: "Для частных лиц",
          description: "Безопасность семьи, контроль за подростками-водителями и защита от угона",
        },
        {
          title: "Для госструктур",
          description: "Мониторинг служебного транспорта, контроль маршрутов и обеспечение безопасности",
        },
      ],
    },
    cta: {
      heading: "Готовы начать мониторинг уже сегодня?",
      subtitle: "Присоединяйтесь к тысячам компаний, которые уже оптимизировали свой транспорт с нашей платформой",
      startFree: "Начать бесплатно",
      contact: "Связаться с нами",
      point1: "✓ Настройка за 5 минут",
      point2: "✓ Поддержка 24/7",
      point3: "✓ 30 дней бесплатно",
    },
    footer: {
      description: "Современная платформа для мониторинга и управления транспортом в режиме реального времени",
      productTitle: "Продукт",
      product: ["Возможности", "Тарифы", "API", "Интеграции"],
      supportTitle: "Поддержка",
      support: ["Документация", "Обучение", "Сообщество", "Статус системы"],
      contactTitle: "Контакты",
      location: "Москва, Россия",
      rights: "© 2026 PILOT. Все права защищены.",
    },
  },
  en: {
    hero: {
      eyebrow: "01 · Fleet intelligence",
      titleBefore: "A revolution in vehicle ",
      titleHighlight: "monitoring",
      titleAfter: "",
      subtitle: "A modern platform for real-time tracking and management of your vehicles",
      tryFree: "Try for free",
      watchDemo: "Watch demo",
      trial: "Free trial period",
      noCommitment: "No commitment",
      realtime: "Real-time",
      imageAlt: "Monitoring platform interface",
    },
    benefits: {
      heading: "Why teams choose our platform",
      subtitle: "Modern technology and proven solutions for efficient fleet management",
      items: [
        {
          title: "Data security",
          description: "Secure data transmission and storage using modern encryption protocols",
        },
        {
          title: "Instant alerts",
          description: "Get notified about important events in real time",
        },
        {
          title: "Detailed analytics",
          description: "In-depth reports and analytics to optimize your fleet operations",
        },
        {
          title: "Global coverage",
          description: "Track vehicles anywhere in the world with high precision",
        },
      ],
    },
    product: {
      heading: "Full control over your fleet",
      subtitle: "Our platform gives you every tool you need to manage your vehicles efficiently",
      features: [
        "Real-time GPS tracking",
        "Fuel consumption monitoring",
        "Speed limit control",
        "Geofences and routes",
        "Reports and analytics",
        "Mobile app",
      ],
      learnMore: "Learn more",
      statValue: "10,000+",
      statLabel: "Active vehicles",
      imageAlt: "Fleet management",
    },
    useCases: {
      heading: "Solutions for every need",
      subtitle: "Our platform adapts to the needs of different industries",
      items: [
        {
          title: "For business",
          description: "Optimize logistics, control costs, and improve delivery efficiency",
        },
        {
          title: "For individuals",
          description: "Family safety, oversight for teen drivers, and theft protection",
        },
        {
          title: "For government",
          description: "Monitor official vehicles, track routes, and ensure security",
        },
      ],
    },
    cta: {
      heading: "Ready to start monitoring today?",
      subtitle: "Join thousands of companies that have already optimized their fleets with our platform",
      startFree: "Start for free",
      contact: "Contact us",
      point1: "✓ Setup in 5 minutes",
      point2: "✓ 24/7 support",
      point3: "✓ 30 days free",
    },
    footer: {
      description: "A modern platform for real-time vehicle monitoring and management",
      productTitle: "Product",
      product: ["Features", "Pricing", "API", "Integrations"],
      supportTitle: "Support",
      support: ["Documentation", "Training", "Community", "System status"],
      contactTitle: "Contacts",
      location: "Moscow, Russia",
      rights: "© 2026 PILOT. All rights reserved.",
    },
  },
}

type LanguageContextValue = {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
  t: Dict
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("ru")

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("pilot-language")
    if (savedLanguage === "ru" || savedLanguage === "en") setLanguage(savedLanguage)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    window.localStorage.setItem("pilot-language", language)
  }, [language])

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === "ru" ? "en" : "ru"))
  }, [])

  const value: LanguageContextValue = {
    language,
    setLanguage,
    toggleLanguage,
    t: translations[language],
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return ctx
}
