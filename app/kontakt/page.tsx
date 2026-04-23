import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакт — Побарај понуда",
  description:
    `Контактирајте нè за цена и понуда. ${siteConfig.legalName} — ${siteConfig.phoneDisplay}.`,
  alternates: {
    canonical: absoluteUrl("/kontakt"),
  },
  openGraph: {
    title: `Контакт | ${siteConfig.legalName}`,
    description:
      "Побарајте цена, понуда или дополнителни информации за производите на Прима Груп.",
    url: absoluteUrl("/kontakt"),
    images: [absoluteUrl("/opengraph-image")],
  },
};

interface Props {
  searchParams: { product?: string; qty?: string };
}

export default function ContactPage({ searchParams }: Props) {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Контакт | ${siteConfig.legalName}`,
    url: absoluteUrl("/kontakt"),
    description: "Контакт страница за барања, понуди и директна комуникација.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      {/* Header */}
      <section className="relative bg-[#0a2e1a] py-20 md:py-32 overflow-hidden hero-pattern">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="container-main relative z-10 text-center space-y-6">
          <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-[2rem] flex items-center justify-center text-sm font-black tracking-[0.3em] mx-auto border border-white/10 shadow-2xl animate-fade-in">
            FORM
          </div>
          <h1
            className="text-5xl md:text-7xl font-black text-white tracking-tighter animate-fade-up"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Побарај понуда
          </h1>
          <p className="text-primary-100/70 text-xl max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Пополнете го формуларот подолу и наш тим ќе ве контактира во најбрз можен рок.
            За итни прашања, јавете се директно.
          </p>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Form Section */}
            <div className="lg:col-span-7 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-white rounded-[3rem] shadow-premium border border-gray-100 p-8 md:p-12">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-1.5 h-8 bg-primary-600 rounded-full" />
                  <h2 className="text-3xl font-black text-gray-900 tracking-tight">
                    Формулар за барање
                  </h2>
                </div>
                <ContactForm
                  preselectedProduct={searchParams.product}
                  preselectedQty={searchParams.qty}
                />
              </div>
            </div>

            {/* Info Sidebar */}
            <div className="lg:col-span-5 space-y-8 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              {/* Direct contact card */}
              <div className="bg-[#0a2e1a] rounded-[2.5rem] p-10 text-white relative overflow-hidden hero-pattern">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl" />
                <h3 className="text-2xl font-black mb-8 tracking-tight">Директен контакт</h3>
                <div className="space-y-4 relative z-10">
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="flex items-center gap-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-5 transition-all group"
                  >
                    <div className="w-14 h-14 bg-primary-600 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a2 2 0 011.9 1.368l1.01 3.03a2 2 0 01-.502 2.058l-1.46 1.46a16 16 0 006.314 6.314l1.46-1.46a2 2 0 012.059-.503l3.03 1.01A2 2 0 0121 15.72V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-primary-400 uppercase tracking-widest mb-1">Телефон</div>
                      <div className="text-xl font-black">{siteConfig.phoneDisplay}</div>
                    </div>
                  </a>
                  <a
                    href={siteConfig.viberUrl}
                    className="flex items-center gap-5 bg-[#7360f2]/10 hover:bg-[#7360f2]/20 border border-[#7360f2]/20 rounded-2xl p-5 transition-all group"
                  >
                    <div className="w-14 h-14 bg-[#7360f2] rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.4 0C5.64 0 1.36 4.2 1.36 9.96c0 3.12 1.32 5.76 3.48 7.68v3.84l3.6-1.8c.96.24 1.92.36 2.88.36 5.76 0 10.08-4.2 10.08-9.96S17.16 0 11.4 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-primary-400 uppercase tracking-widest mb-1">Viber</div>
                      <div className="text-xl font-black">Испрати порака</div>
                    </div>
                  </a>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-5 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/20 rounded-2xl p-5 transition-all group"
                  >
                    <div className="w-14 h-14 bg-[#25D366] rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-primary-400 uppercase tracking-widest mb-1">WhatsApp</div>
                      <div className="text-xl font-black">Испрати порака</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Address Card */}
              <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10 space-y-8">
                <div>
                  <h3 className="text-xl font-black text-gray-900 mb-6 uppercase tracking-wider">Локација</h3>
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-primary-700">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="space-y-1">
                      <div className="font-black text-gray-900 text-lg">Прима Груп</div>
                      <div className="text-gray-500 font-medium">Маршал Тито 20</div>
                      <div className="text-gray-500 font-medium">Свети Николе, Македонија</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-3xl p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary-700">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    <span className="text-xs font-black text-gray-900 uppercase tracking-widest">Работно време</span>
                  </div>
                  <div className="space-y-2 text-sm font-bold text-gray-500">
                    <div className="flex justify-between">
                      <span>Пон – Пет</span>
                      <span className="text-gray-900">07:00 – 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Сабота</span>
                      <span className="text-gray-900">07:00 – 13:00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Card */}
              <div className="bg-primary-50 rounded-[2.5rem] border border-primary-100 p-10">
                <h3 className="text-xl font-black text-primary-900 mb-6 uppercase tracking-wider">Зошто Прима Груп?</h3>
                <ul className="space-y-4">
                  {[
                    "Оригинални производи со гаранција",
                    "Брза испорака низ цела Македонија",
                    "Директен контакт со дистрибутерот",
                    "Најдобри цени на пазарот",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-4 text-sm font-bold text-primary-800">
                      <div className="w-6 h-6 bg-primary-200 rounded-full flex items-center justify-center text-[10px]">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>

  );
}
