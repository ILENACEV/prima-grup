import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24 bg-gray-50 min-h-[60vh] flex items-center">
      <div className="container-main text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary-50 border border-primary-100 flex items-center justify-center text-sm font-black tracking-[0.3em] text-primary-700">404</div>
        <h1
          className="text-4xl font-bold text-gray-900 mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Страницата не е пронајдена
        </h1>
        <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
          Страницата која ја барате не постои или е преместена.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            ← Назад на почетна
          </Link>
          <Link href="/kontakt" className="btn-secondary">
            Контактирај нè
          </Link>
        </div>
      </div>
    </section>
  );
}
