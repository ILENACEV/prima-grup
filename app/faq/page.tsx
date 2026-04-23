import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Често поставувани прашања | Прима Груп",
  description: "Често поставувани прашања за производите, испораката и нарачувањето.",
};

const faqs = [
  {
    question: "Како да нарачам производи?",
    answer: "Нарачате преку контакт формата на страницата, или директно на телефон/Viber. Нашиот тим ќе ви одговори со понуда во рок од 24 часа."
  },
  {
    question: "Колку изнесува минималната нарачка?",
    answer: "Минималната нарачка зависи од производот. За повеќе информации контактирајте нè директно."
  },
  {
    question: "Дали вршите испорака низ цела Македонија?",
    answer: "Да, вршиме испорака низ цела Македонија. За поголеми нарачки испораката е бесплатна."
  },
  {
    question: "Колку време е потребно за испорака?",
    answer: "Испораката обично трае 1-3 работни дена, во зависност од локацијата и достапноста на стоката."
  },
  {
    question: "Дали нудите попуст за поголеми нарачки?",
    answer: "Да, за поголеми нарачки нудиме посебни попусти. Контактирајте нè за индивидуална понуда."
  },
  {
    question: "Кои брендови ги нудите?",
    answer: "Нудиме премиум брендови: Cotesi, Novatex SuperNova, Tama Ecobull, Silotite и Unirec."
  },
  {
    question: "Дали производите се со сертификати?",
    answer: "Да, сите производи се со соодветни сертификати и гаранција за квалитет."
  },
  {
    question: "Како да го контактирам тимот?",
    answer: "Можете да нè контактирате на телефон +389 76 303 050, Viber, или преку контакт формата на веб-сајтот."
  }
];

export default function FAQPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-[#0f3810] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 via-transparent to-earth-900/30" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[120px]" />
        
        <div className="container-main relative z-10 text-center">
          <span className="inline-block text-primary-300 font-bold uppercase tracking-[0.2em] text-sm mb-6">Помош</span>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 max-w-2xl mx-auto">
            Често поставувани <span className="text-earth-400">прашања</span>
          </h1>
          <p className="text-primary-200/70 text-xl max-w-xl mx-auto">
            одговори на најчестите прашања за нашите производи и услуги
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container-main max-w-4xl">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="group bg-gray-50 rounded-3xl border border-gray-100 overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer p-8 text-left list-none">
                  <span className="text-lg font-bold text-gray-900 pr-4">{faq.question}</span>
                  <div className="shrink-0 w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary-600 group-open:rotate-180 transition-transform duration-300 shadow-sm">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </summary>
                <div className="px-8 pb-8 pt-0">
                  <p className="text-gray-600 leading-relaxed text-lg">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-16 p-8 bg-primary-50 rounded-3xl text-center">
            <h3 className="text-2xl font-black text-primary-900 mb-4">Се уште имате прашања?</h3>
            <p className="text-primary-700 mb-8 text-lg">Контактирајте нè и ќе ви помогнеме</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/kontakt" className="btn-primary">
                Контакт форма
              </Link>
              <a href={`tel:${siteConfig.phoneRaw}`} className="btn-secondary">
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}