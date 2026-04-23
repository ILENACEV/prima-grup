import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categories, getFeaturedProducts, products } from "@/lib/data";
import { absoluteUrl, siteConfig } from "@/lib/site";
import CategoryMark from "@/components/CategoryMark";

export const metadata: Metadata = {
  title: "Агро суровини, мрежи и везива за балирање",
  description:
    "Прима Груп Свети Николе нуди мрежи за балирање, везива, вреќи и семенска роба со брза испорака низ Македонија.",
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: `${siteConfig.name} | Агро суровини — Свети Николе`,
    description: siteConfig.description,
    url: siteConfig.url,
    images: [absoluteUrl("/opengraph-image")],
  },
};

export default function HomePage() {
  const featured = getFeaturedProducts();
  const categoryCount = categories.length;
  const productCount = products.length;
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.legalName,
    url: siteConfig.url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a2e1a] hero-pattern">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-earth-500/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
        
        <div className="container-main relative z-10 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 text-primary-200 text-sm font-semibold tracking-wide animate-fade-in">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Свети Николе · Македонија
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tight animate-fade-up">
                Врвни <span className="text-earth-400">агро</span> <br />
                суровини <span className="text-primary-400">.</span>
              </h1>
              
              <p className="text-primary-100/80 text-xl md:text-2xl leading-relaxed max-w-2xl animate-fade-up" style={{ animationDelay: '0.1s' }}>
                Дистрибуција на премиум брендови за балирање и увреќување. 
                <span className="text-white font-medium"> Cotesi, Novatex и Tama </span> — 
                квалитет кој ја олеснува вашата жетва.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5 pt-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                <Link href="/kontakt" className="btn-gold text-lg px-10 py-5 shadow-2xl shadow-earth-600/20 group">
                  Побарај понуда
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                  <a href={`tel:${siteConfig.phoneRaw}`} className="btn-secondary bg-white/5 border-white/10 text-white hover:bg-white/10 text-lg px-10 py-5 backdrop-blur-md">
                  Контакт: {siteConfig.phoneDisplay}
                </a>
              </div>
              
              <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/10 max-w-md animate-fade-up" style={{ animationDelay: '0.3s' }}>
                {[
                  { num: `${categoryCount}`, label: "Категории" },
                  { num: `${productCount}+`, label: "Производи" },
                  { num: "MK", label: "Дистрибуција" }
                ].map((s) => (
                  <div key={s.label} className="group/stat">
                    <div className="text-3xl font-black text-white group-hover/stat:text-earth-400 transition-colors">{s.num}</div>
                    <div className="text-primary-300/60 text-[10px] uppercase tracking-[0.2em] font-black mt-2">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* HERO VISUAL */}
            <div className="lg:col-span-5 hidden lg:block relative animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="grid grid-cols-2 gap-6 relative">
                {/* Floating decor */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-earth-500/10 rounded-full blur-2xl animate-pulse" />
                
                {featured.slice(0, 4).map((p, i) => (
                  <Link 
                    key={p.id} 
                    href={`/products/${p.slug}`}
                    className={`glass-dark rounded-[2.5rem] p-8 transition-all duration-700 hover:scale-[1.05] hover:bg-white/15 group border border-white/5 hover:border-white/20 shadow-2xl ${i % 2 !== 0 ? 'translate-y-16' : ''}`}
                  >
                    <div className="aspect-square relative mb-6 flex items-center justify-center p-2">
                      <Image 
                        src={p.image} 
                        alt={p.name} 
                        width={200} 
                        height={200} 
                        className="object-contain w-full h-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-700" 
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="text-white font-black text-lg group-hover:text-earth-400 transition-colors leading-tight">{p.name}</div>
                      <div className="text-primary-400 text-[10px] font-black tracking-[0.2em] uppercase opacity-60">{p.brand}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="py-24 md:py-32 bg-white overflow-hidden relative">
        <div className="container-main">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <span className="text-primary-600 font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Категории</span>
              <h2 className="section-title">Сеопфатни решенија за вашиот агробизнис</h2>
            </div>
            <p className="text-gray-500 text-lg max-w-sm">
              Изберете ја вистинската категорија и најдете го идеалниот производ за вашите потреби.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat, i) => (
              <Link key={cat.id} href={`/categories/${cat.slug}`}
                className="card group p-8 flex flex-col min-h-[400px] relative overflow-hidden"
              >
                {/* Background Accent */}
                <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full opacity-5 group-hover:scale-[3] transition-transform duration-700 bg-primary-500`} />
                
                <div className="relative z-10 flex-1">
                  <CategoryMark
                    category={cat}
                    size="md"
                    className="mb-8 text-primary-700 group-hover:scale-110 transition-all duration-500"
                  />
                  <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-primary-700 transition-colors">{cat.name}</h3>
                  <p className="text-gray-500 leading-relaxed mb-8">{cat.shortDesc}</p>
                </div>

                <div className="relative z-10 pt-6 border-t border-gray-50 flex items-center justify-between group">
                  <span className="text-sm font-bold text-primary-600 uppercase tracking-wider">Разгледај</span>
                  <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-24 md:py-32 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        
        <div className="container-main">
          <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
            <div>
              <span className="text-earth-600 font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Понуда</span>
              <h2 className="section-title">Најпродавани производи</h2>
            </div>
            <Link href="/categories/veziva-za-vrzuvanje" className="group flex items-center gap-3 text-gray-900 font-bold text-lg hover:text-primary-700 transition-colors">
              Види ги сите
              <div className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center group-hover:border-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.slice(0, 8).map((product) => {
              const cat = categories.find((c) => c.id === product.categoryId);
              return (
                <Link key={product.id} href={`/products/${product.slug}`} className="card group overflow-hidden flex flex-col h-full bg-white">
                  <div className="relative aspect-[4/3] bg-white flex items-center justify-center overflow-hidden p-8">
                    <Image 
                      src={product.image} 
                      alt={product.name} 
                      width={300} 
                      height={300} 
                      className="object-contain w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out drop-shadow-xl" 
                    />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.brand && <span className="badge bg-white/90 backdrop-blur-sm shadow-sm">{product.brand}</span>}
                    </div>
                  </div>
                  
                  <div className="p-8 pt-2 flex flex-col flex-1">
                    <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:text-primary-700 transition-colors leading-tight">
                      {product.name}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">
                      {product.shortDesc}
                    </p>
                    
                    <div className="btn-primary w-full shadow-none group-hover:shadow-lg group-hover:shadow-primary-600/20 py-4">
                      Побарај цена
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRUST / STATS */}
      <section className="py-20 bg-white border-y border-gray-100">
        <div className="container-main">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
              {[
              { mark: "01", title: "Квалитетни брендови", desc: "Cotesi, Novatex, Tama" },
              { mark: "02", title: "Брза испорака", desc: "Низ цела Македонија" },
              { mark: "03", title: "Директен контакт", desc: "Viber / Телефон" },
              { mark: "04", title: "Широк асортиман", desc: "Сè на едно место" },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center text-center space-y-4 group">
                <div className="w-16 h-16 rounded-full border border-primary-100 bg-primary-50 flex items-center justify-center text-sm font-black tracking-[0.25em] text-primary-700 group-hover:scale-110 transition-transform duration-500">{item.mark}</div>
                <div className="space-y-1">
                  <h3 className="font-black text-gray-900 text-lg">{item.title}</h3>
                  <p className="text-gray-500 text-sm font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0a2e1a] hero-pattern opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/40 via-transparent to-earth-900/20" />
        
        <div className="container-main relative z-10 text-center space-y-10">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Подготвени за <span className="text-earth-400">новата</span> сезона?
            </h2>
            <p className="text-primary-100/70 text-xl leading-relaxed">
              Контактирајте нè денес и обезбедете ги потребните суровини навреме. 
              Ние сме тука да ви понудиме најдобра цена и брза услуга.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-4">
            <Link href="/kontakt" className="btn-gold text-xl px-12 py-6 shadow-2xl shadow-earth-600/30 w-full sm:w-auto">
              Побарај понуда веднаш
            </Link>
            <a href={siteConfig.viberUrl}
              className="inline-flex items-center justify-center gap-3 bg-[#7360f2] hover:bg-[#5a49d6] text-white font-bold px-12 py-6 rounded-2xl text-xl transition-all shadow-2xl shadow-indigo-600/20 w-full sm:w-auto">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.4 0C5.64 0 1.36 4.2 1.36 9.96c0 3.12 1.32 5.76 3.48 7.68v3.84l3.6-1.8c.96.24 1.92.36 2.88.36 5.76 0 10.08-4.2 10.08-9.96S17.16 0 11.4 0z" />
              </svg>
              Viber Порака
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
