"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { categories } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import CategoryMark from "@/components/CategoryMark";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-premium py-2"
          : "bg-white border-b border-gray-100 py-4"
      }`}
    >
      {/* Top bar - only show when not scrolled for a cleaner look */}
      {!scrolled && (
        <div className="bg-[#0a2e1a] text-primary-50 text-[10px] uppercase tracking-[0.2em] font-bold py-2 px-4 mb-2">
          <div className="container-main flex items-center justify-between">
            <span className="hidden sm:inline opacity-70">
              Маршал Тито 20, Свети Николе
            </span>
            <div className="flex items-center gap-6 ml-auto">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={siteConfig.viberUrl}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                Viber
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main nav */}
      <div className="container-main">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-600/20 group-hover:bg-primary-700 transition-all duration-500 group-hover:rotate-6">
              <svg
                className="w-7 h-7 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="flex flex-col">
              <div
                className="font-black text-gray-900 text-2xl leading-none tracking-tighter"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Прима Груп
              </div>
              <div className="text-[10px] text-primary-600 font-bold uppercase tracking-[0.1em] leading-none mt-1">
                Свети Николе
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-2">
            <Link
              href="/"
              className="px-5 py-2.5 text-sm font-bold text-gray-600 hover:text-primary-700 hover:bg-primary-50 rounded-xl transition-all"
            >
              Почетна
            </Link>
            <div className="relative group">
              <button className="px-5 py-2.5 text-sm font-bold text-gray-600 hover:text-primary-700 hover:bg-primary-50 rounded-xl transition-all flex items-center gap-2">
                Производи
                <svg
                  className="w-4 h-4 opacity-40 group-hover:rotate-180 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {/* Dropdown */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-3xl shadow-premium border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-4 group-hover:translate-y-0 z-50 p-3">
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/categories/${cat.slug}`}
                      className="flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-primary-50 transition-all group/item"
                    >
                      <CategoryMark
                        category={cat}
                        size="md"
                        mode="emoji"
                        className="text-primary-700 group-hover/item:bg-white group-hover/item:scale-110 transition-all"
                      />
                      <div>
                        <div className="text-sm font-black text-gray-900 group-hover/item:text-primary-800 transition-colors">
                          {cat.name}
                        </div>
                        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{cat.shortDesc.split(' • ')[0]}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link
              href="/kontakt"
              className="px-5 py-2.5 text-sm font-bold text-gray-600 hover:text-primary-700 hover:bg-primary-50 rounded-xl transition-all"
            >
              Контакт
            </Link>
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/kontakt"
              className="hidden sm:inline-flex btn-primary text-sm px-6 py-3 shadow-primary-600/20"
            >
              Побарај понуда
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-12 h-12 flex items-center justify-center rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors"
              aria-label="Мени"
            >
              {menuOpen ? (
                <svg className="w-6 h-6 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-premium animate-fade-in">
          <div className="container-main py-8 space-y-2">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-primary-50 text-gray-900 font-black transition-all"
            >
              Почетна
            </Link>
            <div className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
              Производи
            </div>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-primary-50 transition-all group"
              >
                <CategoryMark
                  category={cat}
                  size="md"
                  mode="emoji"
                  className="text-primary-700 group-hover:bg-white transition-all"
                />
                <div>
                  <div className="text-base font-black text-gray-900">{cat.name}</div>
                  <div className="text-xs text-gray-500 font-medium">{cat.shortDesc}</div>
                </div>
              </Link>
            ))}
            <div className="pt-6 grid grid-cols-1 gap-3">
              <Link
                href="/kontakt"
                onClick={() => setMenuOpen(false)}
                className="btn-primary w-full py-4 text-base"
              >
                Побарај понуда
              </Link>
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="btn-secondary w-full py-4 text-base"
              >
                Јавете се: {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>

  );
}
