import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "За нас | Прима Груп Свети Николе",
  description: "Прима Груп Свети Николе - дистрибутер на агро суровини, мрежи за балирање, везива, вреќи и семенска роба.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-[#0f3810] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 via-transparent to-earth-900/30" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-earth-500/10 rounded-full blur-[120px]" />
        
        <div className="container-main relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-primary-300 font-bold uppercase tracking-[0.2em] text-sm mb-6">За компанијата</span>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                Прима Груп <span className="text-earth-400">Свети Николе</span>
              </h1>
              <p className="text-primary-200/70 text-xl leading-relaxed mb-8">
                Ве повеќе од 10 години сме ваш доверен партнер за агро суровини. 
                Нудиме квалитетни производи од водечки светски брендови за успешна жетва.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/kontakt" className="btn-primary">
                  Контактирајте нè
                </Link>
                <a href={`tel:${siteConfig.phoneRaw}`} className="btn-secondary bg-white/5 border-white/10 text-white hover:bg-white/10">
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>
            
            <div className="hidden lg:block space-y-6">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { num: "10+", label: "Години искуство" },
                  { num: "22+", label: "Производи" },
                  { num: "5", label: "Категории" },
                  { num: "MK", label: "Македонија" }
                ].map((item) => (
                  <div key={item.label} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center">
                    <div className="text-4xl font-black text-earth-400 mb-2">{item.num}</div>
                    <div className="text-primary-300/70 font-medium">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Details */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-black text-gray-900 mb-6">Што нудиме</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Специјализирани сме за дистрибуција на висококвалитетни агро суровини 
                за земјоделските производители во Македонија.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-900 font-medium">
                  <div className="w-6 h-6 rounded-full bg-primary-50 flex items-center justify-center text-primary-600">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  Мрежи за балирање
                </div>
                <div className="flex items-center gap-3 text-gray-900 font-medium">
                  <div className="w-6 h-6 rounded-full bg-primary-50 flex items-center justify-center text-primary-600">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  Везива за балирање
                </div>
                <div className="flex items-center gap-3 text-gray-900 font-medium">
                  <div className="w-6 h-6 rounded-full bg-primary-50 flex items-center justify-center text-primary-600">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  Вреќи за увреќување
                </div>
                <div className="flex items-center gap-3 text-gray-900 font-medium">
                  <div className="w-6 h-6 rounded-full bg-primary-50 flex items-center justify-center text-primary-600">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  Семенска роба
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-gray-50 rounded-3xl p-8 md:p-12">
                <h3 className="text-2xl font-black text-gray-900 mb-6">Зошто да не изберете нас?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-700 text-2xl">🌱</div>
                    <h4 className="text-lg font-bold text-gray-900">Квалитетни брендови</h4>
                    <p className="text-gray-600">Работиме само со проверени светски брендови како Cotesi, Novatex и Tama.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-earth-100 flex items-center justify-center text-earth-700 text-2xl">🚚</div>
                    <h4 className="text-lg font-bold text-gray-900">Брза испорака</h4>
                    <p className="text-gray-600">Испорака низ цела Македонија во рок од 1-3 работни дена.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-700 text-2xl">💬</div>
                    <h4 className="text-lg font-bold text-gray-900">Директен контакт</h4>
                    <p className="text-gray-600">Секој клиент е важен - контактирајте нè директно на телефон или Viber.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-earth-100 flex items-center justify-center text-earth-700 text-2xl">📦</div>
                    <h4 className="text-lg font-bold text-gray-900">Комплетна понуда</h4>
                    <p className="text-gray-600">Сè што ви треба за жетва - на едно место.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-primary-50">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-primary-700 text-2xl mb-2">📍</div>
              <h4 className="font-bold text-gray-900">Локација</h4>
              <p className="text-gray-600">{siteConfig.address.streetAddress},<br />{siteConfig.address.addressLocality}</p>
            </div>
            <div className="space-y-2">
              <div className="text-primary-700 text-2xl mb-2">📱</div>
              <h4 className="font-bold text-gray-900">Контакт</h4>
              <p className="text-gray-600">{siteConfig.phoneDisplay}<br />{siteConfig.email}</p>
            </div>
            <div className="space-y-2">
              <div className="text-primary-700 text-2xl mb-2">🕐</div>
              <h4 className="font-bold text-gray-900">Работно време</h4>
              <p className="text-gray-600">Понеделник - Петок: 07:00 - 17:00<br />Сабота: 07:00 - 13:00</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}