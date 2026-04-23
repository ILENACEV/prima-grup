# Прима Груп — Веб Платформа

B2B агро платформа за Прима Груп Свети Николе. Изградена со Next.js 14, TypeScript, Tailwind CSS.

---

## 🚀 Брзо пуштање (локално)

```bash
# 1. Распакувај го архивот
cd prima-grup

# 2. Инсталирај зависности
npm install

# 3. Копирај environment фајл
cp .env.example .env.local
# → Уреди .env.local со вашите SMTP параметри (опционално)

# 4. Стартувај dev сервер
npm run dev

# Отвори http://localhost:3000
```

---

## 🏗 Production Build

```bash
npm run build    # Гради оптимизирана верзија
npm start        # Стартува production сервер (port 3000)
```

---

## 📁 Структура на проект

```
prima-grup/
├── app/
│   ├── page.tsx                  # Почетна страница
│   ├── layout.tsx                # Root layout + Header/Footer
│   ├── globals.css               # Глобални стилови
│   ├── not-found.tsx             # 404 страница
│   ├── sitemap.ts                # SEO sitemap
│   ├── robots.ts                 # robots.txt
│   ├── categories/
│   │   └── [slug]/page.tsx       # Страница за категорија
│   ├── products/
│   │   └── [slug]/page.tsx       # Страница за производ
│   ├── kontakt/
│   │   └── page.tsx              # Контакт страница
│   └── api/
│       └── contact/route.ts      # API за контакт форма
│
├── components/
│   ├── Header.tsx                # Навигација (мобилна + десктоп)
│   ├── Footer.tsx                # Футер
│   ├── ContactForm.tsx           # Контакт форма (client)
│   └── ProductActions.tsx        # Selector + CTA копчиња (client)
│
├── lib/
│   └── data.ts                   # Сите производи и категории
│
├── types/
│   └── index.ts                  # TypeScript типови
│
└── public/
    └── images/                   # Слики на производите
```

---

## 📧 Конфигурација на Email (SMTP)

За да стигнуваат барањата на email, уреди ги во `/app/api/contact/route.ts`:

1. Откоментирај ги nodemailer блоковите
2. Во `.env.local` постави:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=vasiot@gmail.com
SMTP_PASS=app-password    # Google App Password
CONTACT_EMAIL=prima@primagrupsvetinikole.mk
```

**За Gmail:** Одди на Google Account → Security → 2-Step Verification → App Passwords → генерирај нова.

---

## ☁️ Deploy на Vercel (препорачано — БЕСПЛАТНО)

```bash
# 1. Инсталирај Vercel CLI
npm i -g vercel

# 2. Логирај се
vercel login

# 3. Деплој
vercel --prod
```

Или повлечи го фолдерот директно на [vercel.com](https://vercel.com) преку нивниот GUI.

### Environment Variables на Vercel:
Оди на Project → Settings → Environment Variables и постави:
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- `CONTACT_EMAIL`
- `NEXT_PUBLIC_SITE_URL` = `https://vasiot-domejn.mk`

---

## 🌐 Deploy на сопствен сервер (VPS/cPanel)

```bash
npm run build
npm start         # Се слуша на port 3000

# За Nginx reverse proxy додај:
# proxy_pass http://localhost:3000;
```

Или користи PM2 за постојан процес:
```bash
npm install -g pm2
pm2 start npm --name "prima-grup" -- start
pm2 save
pm2 startup
```

---

## ➕ Додавање нов производ

Отвори `lib/data.ts` и додај го во `products` низата:

```ts
{
  id: "nov-proizvod",
  name: "Нов Производ",
  slug: "nov-proizvod",          // URL: /products/nov-proizvod
  categoryId: "veziva",          // ID на категорија
  brand: "Cotesi",
  shortDesc: "Краток опис",
  description: "Подолг опис...",
  image: "/images/slika.webp",   // Слика во public/images/
  unit: "пакет",
  variants: [
    { id: "var-1", label: "Варијанта 1" },
  ],
  featured: true,                // Прикажи на почетна
}
```

---

## 🎨 Менување бои

Уреди ги во `tailwind.config.ts` → `colors.primary` (зелена) и `colors.earth` (златна).

---

## 📞 Контакт информации

Уреди ги на едно место во `components/Header.tsx`, `components/Footer.tsx` и `app/layout.tsx`.

Тел: `+389 76 303 050` → замени го низ целиот проект.

---

## 📱 Поддржани страници

| Рута | Опис |
|------|------|
| `/` | Почетна — Hero, категории, featured производи |
| `/categories/[slug]` | Листа на производи по категорија |
| `/products/[slug]` | Детали за производ + CTA |
| `/kontakt` | Контакт форма + директни линкови |
| `/sitemap.xml` | SEO sitemap (автоматски) |
| `/robots.txt` | SEO robots (автоматски) |
| `/api/contact` | POST endpoint за форма |

---

Развиено за **Прима Груп Свети Николе** · 2025
# prima-grup
# prima-grup
# prima-grup
