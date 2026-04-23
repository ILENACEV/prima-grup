"use client";
import { useState } from "react";
import Link from "next/link";
import { Product } from "@/types";
import { siteConfig } from "@/lib/site";

interface Props {
  product: Product;
}

export default function ProductActions({ product }: Props) {
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants[0]?.id ?? ""
  );
  const [quantity, setQuantity] = useState("1");
  const primaryDocument = product.documents?.[0];

  const selectedLabel =
    product.variants.find((v) => v.id === selectedVariant)?.label ?? "";

  const contactHref = `/kontakt?product=${encodeURIComponent(product.name + (selectedLabel ? ` — ${selectedLabel}` : ""))}&qty=${encodeURIComponent(quantity)}`;

  return (
    <div className="space-y-8">
      {/* Variant selector */}
      {product.variants.length > 1 && (
        <div className="space-y-4">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">
            Изберете варијанта
          </label>
          <div className="flex flex-wrap gap-3">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v.id)}
                className={`px-6 py-3 rounded-2xl text-sm font-bold border-2 transition-all duration-300 ${
                  selectedVariant === v.id
                    ? "border-primary-600 bg-primary-50 text-primary-900 shadow-lg shadow-primary-600/10"
                    : "border-gray-100 bg-white text-gray-500 hover:border-primary-200"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {!product.isCatalog && (
        <div className="space-y-4">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">
            Количина ({product.unit})
          </label>
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-white rounded-2xl border border-gray-100 p-1 shadow-sm">
              <button
                onClick={() => setQuantity((q) => String(Math.max(1, Number(q) - 1)))}
                className="w-12 h-12 rounded-xl hover:bg-gray-50 flex items-center justify-center text-xl font-bold text-gray-400 hover:text-primary-700 transition-all"
              >
                −
              </button>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-16 text-center bg-transparent font-black text-xl text-gray-900 focus:outline-none"
              />
              <button
                onClick={() => setQuantity((q) => String(Number(q) + 1))}
                className="w-12 h-12 rounded-xl hover:bg-gray-50 flex items-center justify-center text-xl font-bold text-gray-400 hover:text-primary-700 transition-all"
              >
                +
              </button>
            </div>
            <span className="text-sm font-black text-gray-400 uppercase tracking-widest">{product.unit}</span>
          </div>
        </div>
      )}

      {/* CTA Buttons */}
      <div className="flex flex-col gap-4 pt-4">
        {primaryDocument && (
          <a
            href={primaryDocument.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary w-full justify-center text-base py-5 rounded-2xl border-primary-100 bg-primary-50 text-primary-900 hover:bg-primary-100"
          >
            Отвори PDF
          </a>
        )}

        <Link 
          href={contactHref} 
          className="btn-primary w-full justify-center text-base py-5 rounded-2xl shadow-xl shadow-primary-600/20 group"
        >
          <span className="flex items-center gap-3">
            {product.isCatalog ? "Побарај информации" : "Побарај понуда"}
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </Link>

        <a
          href={`tel:${siteConfig.phoneRaw}`}
          className="btn-secondary w-full justify-center text-base py-5 rounded-2xl border-gray-100 hover:bg-gray-50 text-gray-900"
        >
          Јави се — {siteConfig.phoneDisplay}
        </a>

        <div className="grid grid-cols-2 gap-4">
          <a
            href={siteConfig.viberUrl}
            className="flex items-center justify-center gap-3 bg-[#7360f2] hover:bg-[#5a49d6] text-white font-black px-6 py-4 rounded-2xl text-xs transition-all shadow-lg shadow-viber/10"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.4 0C5.64 0 1.36 4.2 1.36 9.96c0 3.12 1.32 5.76 3.48 7.68v3.84l3.6-1.8c.96.24 1.92.36 2.88.36 5.76 0 10.08-4.2 10.08-9.96S17.16 0 11.4 0z" />
            </svg>
            Viber
          </a>
          <a
            href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(`Здраво, ме интересира: ${product.name}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white font-black px-6 py-4 rounded-2xl text-xs transition-all shadow-lg shadow-whatsapp/10"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>

    </div>
  );
}
