import Link from "next/link";
import { categories } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import CategoryMark from "@/components/CategoryMark";

export default function Footer() {
  return (
    <footer className="bg-[#0a2e1a] text-primary-50">
      <div className="container-main py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-8">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative w-12 h-12 flex-shrink-0 overflow-hidden rounded-xl transition-all duration-500 group-hover:scale-110">
                <img 
                  src="/logo.png" 
                  alt="Прима Груп Лого" 
                  className="w-full h-full object-cover brightness-110"
                />
              </div>
              <div className="flex flex-col">
                <div
                  className="font-black text-white text-3xl leading-none tracking-tighter"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Прима Груп
                </div>
                <div className="text-[10px] text-primary-400 font-bold uppercase tracking-[0.2em] leading-none mt-1">
                  Свети Николе
                </div>
              </div>
            </Link>
            
            <p className="text-primary-200/60 text-lg leading-relaxed max-w-md">
              Дистрибутер на квалитетни агро суровини за балирање и увреќување. 
              Вашиот сигурен партнер за секоја жетва.
            </p>
            
            <div className="flex gap-4">
              <a
                href={siteConfig.viberUrl}
                className="w-12 h-12 bg-white/5 hover:bg-[#7360f2] rounded-2xl flex items-center justify-center transition-all duration-500 border border-white/10 group"
                aria-label="Viber"
              >
                <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.4 0C5.64 0 1.36 4.2 1.36 9.96c0 3.12 1.32 5.76 3.48 7.68v3.84l3.6-1.8c.96.24 1.92.36 2.88.36 5.76 0 10.08-4.2 10.08-9.96S17.16 0 11.4 0z" />
                </svg>
              </a>
              <a
                href={siteConfig.whatsappUrl}
                className="w-12 h-12 bg-white/5 hover:bg-[#25D366] rounded-2xl flex items-center justify-center transition-all duration-500 border border-white/10 group"
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12">
            {/* Products */}
            <div className="space-y-6">
              <h3 className="text-white font-black text-lg uppercase tracking-wider">Производи</h3>
              <ul className="space-y-4">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="text-primary-300/60 hover:text-earth-400 transition-all text-sm font-bold flex items-center gap-3 group"
                    >
                      <CategoryMark
                        category={cat}
                        size="sm"
                        mode="emoji"
                        className="bg-white/5 text-primary-300 group-hover:opacity-100 transition-all rounded-lg"
                      />
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-6">
              <h3 className="text-white font-black text-lg uppercase tracking-wider">Контакт</h3>
              <ul className="space-y-5 text-sm font-bold">
                <li>
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="flex items-center gap-3 text-primary-300/60 hover:text-white transition-all"
                  >
                    <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-primary-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a2 2 0 011.9 1.368l1.01 3.03a2 2 0 01-.502 2.058l-1.46 1.46a16 16 0 006.314 6.314l1.46-1.46a2 2 0 012.059-.503l3.03 1.01A2 2 0 0121 15.72V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    {siteConfig.phoneDisplay}
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-primary-300/60">
                    <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-primary-400 flex-shrink-0">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <span>Маршал Тито 20,<br />Свети Николе</span>
                  </div>
                </li>
                <li>
                  <Link
                    href="/kontakt"
                    className="flex items-center gap-3 text-primary-300/60 hover:text-white transition-all"
                  >
                    <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-primary-400">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5h6m-7 4h8m-8 4h8m-9 6h10a2 2 0 002-2V7a2 2 0 00-2-2h-1.172a2 2 0 01-1.414-.586l-.828-.828A2 2 0 0011.172 3H9a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    Побарај понуда
                  </Link>
                </li>
              </ul>
            </div>

            {/* Newsletter/CTA */}
            <div className="space-y-6">
              <h3 className="text-white font-black text-lg uppercase tracking-wider">Информации</h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/za-nas" className="text-primary-300/60 hover:text-white transition-all text-sm font-bold">
                    За нас
                  </Link>
                </li>
                <li>
                  <Link href="/uslugi" className="text-primary-300/60 hover:text-white transition-all text-sm font-bold">
                    Услуги
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-primary-300/60 hover:text-white transition-all text-sm font-bold">
                    Често прашања
                  </Link>
                </li>
              </ul>
              
              <h3 className="text-white font-black text-lg uppercase tracking-wider mt-8">Работно време</h3>
              <div className="space-y-4 text-sm font-bold text-primary-300/60">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span>Пон - Пет</span>
                  <span className="text-white">07:00 - 17:00</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span>Сабота</span>
                  <span className="text-white">07:00 - 13:00</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>Недела</span>
                  <span className="text-earth-500">Затворено</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-8 bg-black/20">
        <div className="container-main flex flex-col sm:flex-row items-center justify-between gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-primary-500/50">
          <span>© {new Date().getFullYear()} Прима Груп Свети Николе. Сите права задржани.</span>
          <div className="flex gap-8">
            <span className="text-primary-400">Агро суровини</span>
            <span>Македонија</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
