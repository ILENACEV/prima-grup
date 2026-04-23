import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { categories, getCategoryBySlug, getProductsByCategory } from "@/lib/data";
import { absoluteUrl, siteConfig } from "@/lib/site";
import CategoryMark from "@/components/CategoryMark";

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) return {};
  const url = absoluteUrl(`/categories/${cat.slug}`);
  return {
    title: cat.name,
    description: cat.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${cat.name} | ${siteConfig.legalName}`,
      description: cat.description,
      url,
      images: [absoluteUrl(cat.image)],
    },
  };
}

export default function CategoryPage({ params }: Props) {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) notFound();

  const catProducts = getProductsByCategory(cat.id);
  const brands = Array.from(new Set(catProducts.map((p) => p.brand).filter(Boolean)));
  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: cat.name,
    description: cat.description,
    url: absoluteUrl(`/categories/${cat.slug}`),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(categorySchema) }}
      />
      {/* Header */}
      <section className="relative bg-[#0a2e1a] py-20 md:py-32 overflow-hidden hero-pattern">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="container-main relative z-10">
          <nav className="flex items-center gap-3 text-primary-300 text-xs font-bold uppercase tracking-widest mb-10 animate-fade-in">
            <Link href="/" className="hover:text-white transition-colors">Почетна</Link>
            <svg className="w-4 h-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-white">{cat.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center gap-8 animate-fade-up">
              <CategoryMark
                category={cat}
                size="lg"
                className="bg-white/10 backdrop-blur-md shadow-2xl border border-white/10 text-white"
              />
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter" style={{ fontFamily: "var(--font-display)" }}>
                {cat.name}
              </h1>
              <p className="text-primary-100/70 text-xl max-w-2xl leading-relaxed">{cat.description}</p>
            </div>
          </div>

          {brands.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-12 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              {brands.map((brand) => (
                <span key={brand} className="bg-white/5 border border-white/10 text-primary-100 px-5 py-2 rounded-2xl text-sm font-bold backdrop-blur-md">
                  {brand}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-24 bg-gray-50">
        <div className="container-main">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-primary-600 rounded-full" />
              <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">
                Пронајдени <span className="text-gray-900">{catProducts.length}</span> производи
              </p>
            </div>
            <Link href="/kontakt" className="hidden sm:flex btn-primary text-sm px-8 py-4 shadow-primary-600/10">
              Побарај понуда
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {catProducts.map((product, i) => (
              <article
                key={product.id}
                className="card group overflow-hidden flex flex-col bg-white"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="relative aspect-[4/3] bg-white flex items-center justify-center overflow-hidden p-10">
                  <Link href={`/products/${product.slug}`} className="absolute inset-0 z-10" aria-label={product.name} />
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="object-contain w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out drop-shadow-2xl"
                  />
                  {product.featured && (
                    <span className="absolute top-6 right-6 bg-earth-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg shadow-earth-500/20">
                      Популарно
                    </span>
                  )}
                  {product.documents?.length ? (
                    <span className="absolute top-6 left-6 z-20 bg-primary-50 text-primary-700 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full border border-primary-100 shadow-sm">
                      PDF
                    </span>
                  ) : null}
                </div>

                <div className="p-8 pt-2 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    {product.brand && <span className="badge">{product.brand}</span>}
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">{product.unit}</span>
                  </div>

                  <Link href={`/products/${product.slug}`} className="relative z-20">
                    <h2 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-primary-700 transition-colors leading-tight">
                      {product.name}
                    </h2>
                  </Link>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">{product.shortDesc}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-gray-50">
                    {product.documents?.[0] ? (
                      <a
                        href={product.documents[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary relative z-20 w-full py-3 text-sm border-primary-100 bg-primary-50 text-primary-900 hover:border-primary-200"
                      >
                        Отвори PDF
                      </a>
                    ) : (
                      <Link href="/kontakt" className="btn-primary relative z-20 w-full shadow-none group-hover:shadow-lg group-hover:shadow-primary-600/10 py-3 text-sm">
                        Побарај цена
                      </Link>
                    )}
                    <Link href={`/products/${product.slug}`} className="btn-primary relative z-20 w-full py-3 text-sm shadow-none group-hover:shadow-lg group-hover:shadow-primary-600/10">
                      Детали
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation to other categories */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight" style={{ fontFamily: "var(--font-display)" }}>Истражете и други категории</h2>
            <p className="text-gray-500 font-medium">Можеби ќе ве интересираат и овие групи производи за вашата фарма.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.filter((c) => c.id !== cat.id).map((c) => (
              <Link key={c.id} href={`/categories/${c.slug}`}
                className="flex items-center gap-6 p-8 rounded-[2rem] border border-gray-100 hover:border-primary-200 hover:bg-primary-50 transition-all group"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-white group-hover:scale-110 transition-all duration-500">
                  {c.icon}
                </div>
                <div className="space-y-1">
                  <div className="text-lg font-black text-gray-900 group-hover:text-primary-700 transition-colors leading-tight">{c.name}</div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">{c.shortDesc.split(' • ')[0]}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
