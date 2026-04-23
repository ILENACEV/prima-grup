"use client";
import { useState } from "react";
import { categories, products } from "@/lib/data";
import { siteConfig } from "@/lib/site";

interface Props {
  preselectedProduct?: string;
  preselectedQty?: string;
}

export default function ContactForm({ preselectedProduct, preselectedQty }: Props) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    product: preselectedProduct || "",
    quantity: preselectedQty || "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");

        // GA4 conversion tracking
        if (typeof window !== "undefined" && "gtag" in window) {
          // @ts-ignore
          window.gtag("event", "generate_lead", {
            event_category: "form",
            event_label: form.product || "general",
          });
        }

        setForm({
          name: "",
          phone: "",
          email: "",
          product: preselectedProduct || "",
          quantity: preselectedQty || "",
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-primary-50 border border-primary-100 rounded-[2.5rem] p-12 text-center space-y-6 animate-fade-in">
        <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-5xl mx-auto shadow-xl shadow-primary-600/10">
          ✅
        </div>
        <div className="space-y-2">
          <h3 className="text-3xl font-black text-primary-900 tracking-tight">
            Барањето е примено!
          </h3>
          <p className="text-primary-700/60 font-bold text-lg leading-relaxed">
            Нашиот тим ќе ве контактира наскоро на бројот кој го оставивте.
            Ви благодариме на довербата.
          </p>
        </div>
        <button
          onClick={() => setStatus("idle")}
          className="btn-primary px-8 py-4 text-sm"
        >
          Испрати ново барање
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">
            Име и презиме <span className="text-earth-500">*</span>
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Вашето име..."
            className="input-field px-6 py-4 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white transition-all text-sm font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">
            Телефон <span className="text-earth-500">*</span>
          </label>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            required
            placeholder="+389 7X XXX XXX"
            className="input-field px-6 py-4 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white transition-all text-sm font-bold"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">
            Количина (опционално)
          </label>
          <input
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            placeholder="Пр. 10 ролни / 20 вреќи"
            className="input-field px-6 py-4 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white transition-all text-sm font-bold"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">
            Производ
          </label>
          <select
            name="product"
            value={form.product}
            onChange={handleChange}
            className="input-field px-6 py-4 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white transition-all text-sm font-bold cursor-pointer"
          >
            <option value="">— Изберете производ —</option>
            {categories.map((cat) => (
              <optgroup key={cat.id} label={cat.name} className="font-black text-gray-900 bg-white">
                {products
                  .filter((p) => p.categoryId === cat.id)
                  .map((p) => (
                    <option key={p.id} value={p.name} className="font-medium text-gray-700">
                      {p.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">
          Email (опционално)
        </label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="vash@email.com"
          className="input-field px-6 py-4 rounded-2xl bg-gray-50 border-gray-100 focus:bg-white transition-all text-sm font-bold"
        />
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">
          Дополнителни детали
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          placeholder="Напишете ги вашите потреби, специфики или прашања..."
          className="input-field px-6 py-4 rounded-3xl bg-gray-50 border-gray-100 focus:bg-white transition-all text-sm font-bold resize-none"
        />
      </div>

      {status === "error" && (
        <div className="bg-red-50 border border-red-100 rounded-2xl p-5 text-sm font-bold text-red-600 flex items-center gap-4 animate-shake">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">⚠️</div>
          <div>Настана грешка. Пробајте пак или јавете се на <a href={`tel:${siteConfig.phoneRaw}`} className="underline">{siteConfig.phoneDisplay}</a>.</div>
        </div>
      )}

      <div className="pt-4">
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-primary w-full text-base py-5 rounded-[1.5rem] disabled:opacity-60 disabled:cursor-not-allowed shadow-xl shadow-primary-600/20"
        >
          {status === "loading" ? (
            <div className="flex items-center justify-center gap-3">
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span>Се испраќа...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <span>Испрати барање за понуда</span>
            </div>
          )}
        </button>
      </div>

      <p className="text-[10px] font-black text-gray-400 text-center uppercase tracking-widest">
        Вашите податоци се сигурни и се користат исклучиво за оваа понуда.
      </p>
    </form>
  );
}
