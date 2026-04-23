import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products, getProductBySlug, getProductsByCategory, categories } from "@/lib/data";
import ProductActions from "@/components/ProductActions";
import { absoluteUrl, siteConfig } from "@/lib/site";
import CategoryMark from "@/components/CategoryMark";

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  const url = absoluteUrl(`/products/${product.slug}`);
  const description = product.shortDesc || product.description;

  return {
    title: product.name,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${product.name} | ${siteConfig.legalName}`,
      description,
      url,
      images: [absoluteUrl(product.image)],
    },
  };
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const cat = categories.find((c) => c.id === product.categoryId);
  const related = getProductsByCategory(product.categoryId)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [absoluteUrl(product.image)],
    brand: product.brand
      ? {
          "@type": "Brand",
          name: product.brand,
        }
      : undefined,
    category: cat?.name,
    sku: product.id,
    url: absoluteUrl(`/products/${product.slug}`),
  };

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
    />
    <div className="bg-gray-50 min-h-screen">
      <section className="py-12 md:py-20">
        <div className="container-main">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-3 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-12 flex-wrap animate-fade-in">
            <Link href="/" className="hover:text-primary-700 transition-colors">Почетна</Link>
            <svg className="w-3 h-3 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
            {cat && (
              <>
                <Link href={`/categories/${cat.slug}`} className="hover:text-primary-700 transition-colors">{cat.name}</Link>
                <svg className="w-3 h-3 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </>
            )}
            <span className="text-gray-900">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            {/* Image Section */}
            <div className="lg:col-span-6 animate-fade-in">
              <div className="bg-white rounded-[3rem] border border-gray-100 shadow-premium flex items-center justify-center overflow-hidden aspect-square relative group">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={600}
                  className="object-contain w-full h-full max-h-[500px] p-12 group-hover:scale-105 transition-transform duration-700 ease-out drop-shadow-2xl"
                  priority
                />
                {product.featured && (
                  <div className="absolute top-8 right-8 bg-earth-500 text-white text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-full shadow-xl shadow-earth-500/20">
                    Популарно
                  </div>
                )}
                
                {/* Decorative elements */}
                <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-primary-50 rounded-full blur-3xl opacity-50" />
              </div>
            </div>

            {/* Info Section */}
            <div className="lg:col-span-6 space-y-10 animate-fade-up">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  {product.brand && <span className="badge px-4 py-1.5 text-xs">{product.brand}</span>}
                  {cat && (
                    <Link href={`/categories/${cat.slug}`} className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-primary-600 transition-all flex items-center gap-2 bg-white px-4 py-1.5 rounded-full border border-gray-100 shadow-sm">
                      <CategoryMark category={cat} size="sm" mode="emoji" className="rounded-full text-primary-700" /> {cat.name}
                    </Link>
                  )}
                </div>
                
                <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter leading-[0.95]" style={{ fontFamily: "var(--font-display)" }}>
                  {product.name}
                </h1>
                
                <p className="text-gray-500 text-xl leading-relaxed max-w-xl">{product.shortDesc}</p>
              </div>

              {/* Technical Specs Card */}
              <div className="grid grid-cols-2 gap-4 p-8 bg-white rounded-[2rem] border border-gray-100 shadow-sm">
                <div className="space-y-1">
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Пакување</div>
                  <div className="text-lg font-black text-gray-900">{product.unit}</div>
                </div>
                {product.minOrder && (
                  <div className="space-y-1 border-l border-gray-50 pl-6">
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Мин. нарачка</div>
                    <div className="text-lg font-black text-gray-900">{product.minOrder}</div>
                  </div>
                )}
              </div>

              {product.specs && product.specs.length > 0 && (
                <div className="p-8 bg-white rounded-[2rem] border border-gray-100 shadow-sm space-y-5">
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Спецификации</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="space-y-1">
                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{spec.label}</div>
                        <div className="text-base font-bold text-gray-900 leading-relaxed whitespace-pre-line">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {product.documents && product.documents.length > 0 && (
                <div className="p-8 bg-gradient-to-br from-primary-50 to-white rounded-[2rem] border border-primary-100 shadow-sm space-y-5">
                  <div className="text-[10px] font-black text-primary-700 uppercase tracking-widest">Документи</div>
                  <div className="grid grid-cols-1 gap-4">
                    {product.documents.map((document) => (
                      <a
                        key={document.url}
                        href={document.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 border border-primary-100 hover:border-primary-300 hover:shadow-md transition-all"
                      >
                        <div>
                          <div className="text-base font-black text-gray-900">{document.title}</div>
                          <div className="text-xs font-bold uppercase tracking-widest text-gray-400">PDF преглед во нов прозорец</div>
                        </div>
                        <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary-50 text-primary-700">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M14 3h7m0 0v7m0-7L10 14" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 7v12a2 2 0 002 2h12" />
                          </svg>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4">
                <ProductActions product={product} />
              </div>
              
              {/* Trust badges */}
              <div className="flex items-center gap-8 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-primary-600">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Гарантиран квалитет</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-primary-600">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17h6m-6 0a2 2 0 11-4 0m4 0a2 2 0 104 0m0 0h2a2 2 0 002-2v-3.586a1 1 0 00-.293-.707l-2.414-2.414A1 1 0 0016.586 9H15V7a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2h2" />
                    </svg>
                  </div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Брза испорака</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Product Description */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container-main max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-black text-gray-900 mb-6">За производот</h2>
            <div className="text-gray-600 leading-relaxed space-y-4">
              {product.description.split('. ').filter(s => s.trim()).map((sentence, i) => (
                <p key={i}>{sentence}.</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      {related.length > 0 && (
        <section className="py-24 bg-white border-t border-gray-100">
          <div className="container-main">
            <div className="flex items-center justify-between mb-16">
              <h2 className="text-3xl font-black text-gray-900 tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                Слични производи
              </h2>
              <Link href={`/categories/${cat?.slug}`} className="text-primary-600 font-bold uppercase tracking-widest text-xs hover:underline">
                Види ги сите
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {related.map((p) => (
                <Link key={p.id} href={`/products/${p.slug}`} className="card group overflow-hidden flex flex-col bg-white">
                  <div className="relative aspect-[4/3] bg-gray-50 flex items-center justify-center overflow-hidden p-8">
                    <Image src={p.image} alt={p.name} width={300} height={300} className="object-contain w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out" />
                  </div>
                  <div className="p-8">
                    <div className="text-xl font-black text-gray-900 group-hover:text-primary-700 transition-colors mb-2 leading-tight">{p.name}</div>
                    <div className="text-gray-500 text-sm font-medium">{p.shortDesc}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
    </>
  );
}
