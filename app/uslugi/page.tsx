import type { Metadata } from "next";
import Link from "next/link";
import { categories, products } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Услуги | Прима Груп",
  description: "Услуги на Прима Груп - дистрибуција на агро суровини, мрежи и везива за балирање.",
};

const services = [
  {
    icon: "📦",
    title: "Дистрибуција на агро суровини",
    description: "Набавување и дистрибуција на мрежи за балирање, везива, вреќи и семенска роба од водечки светски брендови.",
    items: [
      "Мрежи за балирање (Novatex, Tama, Silotite)",
      "Везива за балирање (Cotesi)",
      "ПП вреќи за увреќување",
      "Конци за вреќи",
      "Семенска роба"
    ]
  },
  {
    icon: "🚚",
    title: "Испорака",
    description: "Брза и сигурна испорака низ цела Македонија. За поголеми нарачки испораката е бесплатна.",
    items: [
      "Испорака 1-3 работни дена",
      "Бесплатна испорака за поголеми нарачки",
      "Можност за лично подигање"
    ]
  },
  {
    icon: "💬",
    title: "Консултации",
    description: "Стручни совети за избор на соодветни производи за вашата жетва. Контактирајте нè за бесплатна консултација.",
    items: [
      "Препораки за избор на производ",
      "Технички информации",
      "Индивидуални понуди"
    ]
  }
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-[#0f3810] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 via-transparent to-earth-900/30" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-earth-500/10 rounded-full blur-[120px]" />
        
        <div className="container-main relative z-10 text-center">
          <span className="inline-block text-primary-300 font-bold uppercase tracking-[0.2em] text-sm mb-6">Услуги</span>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
            Што <span className="text-earth-400">нудиме</span>
          </h1>
          <p className="text-primary-200/70 text-xl max-w-xl mx-auto">
            Комплетни решенија за вашата жетва - од избор до испорака
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100">
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-black text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">{service.description}</p>
                <ul className="space-y-3">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                      <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 shrink-0">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Overview */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="container-main">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Категории на производи</h2>
            <p className="text-gray-600 text-lg max-w-xl mx-auto">Комплетна понуда на производи за успешна жетва</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/categories/${cat.slug}`} className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary-200 hover:shadow-lg transition-all">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-700 mb-2">{cat.name}</h3>
                <p className="text-gray-500 text-sm">{cat.shortDesc}</p>
                <div className="mt-4 text-primary-600 font-medium text-sm flex items-center gap-2">
                  Разгледај 
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-600">
        <div className="container-main text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Подготвени да соработуваме?</h2>
          <p className="text-primary-100 text-lg mb-8 max-w-xl mx-auto">Контактирајте нè денес и обезбедете ги потребните суровини за сезона</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontakt" className="bg-white text-primary-700 hover:bg-gray-100 font-bold px-8 py-4 rounded-2xl transition-all">
              Побарај понуда
            </Link>
            <a href={`tel:${siteConfig.phoneRaw}`} className="border-2 border-white/30 text-white hover:bg-white/10 font-bold px-8 py-4 rounded-2xl transition-all">
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}