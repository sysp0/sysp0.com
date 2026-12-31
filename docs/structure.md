# SYSP0 — ساختار سایت و اسکلت پروژه (فاز ۱)

> منبع‌ها: `SYSP0-project-context.md` و دو طرح تأییدشده روی canvas (`WebHome` و `WebSysMe`).
> sysp0.com از اینجا در دسترس نبود (دامنه resolve نشد) و در جست‌وجوی وب هم نتیجه‌ای نداشت؛ پس سایت زنده‌ای برای کراول وجود ندارد و «دیتای واقعی» همان چیزی است که در سند زمینه و طرح‌ها آمده.
> محتوای استخراج‌شده در `content/` است. هرجا محتوای واقعی هنوز نیست، با `TODO` یا `placeholder: true` علامت خورده.

---

## ۱. نقشه‌ی سایت (Sitemap)

```
sysp0.com/                 Home: «Start at P0. Build the system.»
├── /me                    Human identity (گرم، انسانی)
├── /sys/me                Engineering identity
│     #p0 Backend · #p1 Infrastructure · #p2 Data & AI · #p3 ?
├── /lab                   Experiments (لیست)
│     └── /lab/[slug]      یک آزمایش
├── /log                   Notes & observations (لیست، بر اساس تاریخ)
│     └── /log/[slug]      یک یادداشت
└── 404                    `cd: no such file or directory`

سیستمی: /rss.xml (برای /log)، /sitemap.xml، /robots.txt، /og/[...] (تصویر OG خودکار)
```

اصل URL: مسیرها «مفهوم» هستند، نه پوشه. از `/about`، `/blog` و `/projects` استفاده نمی‌شود. اصطلاح‌های `#p0..#p2` لنگرهای داخل `/sys/me` هستند (`/sys/me#p1`).

---

## ۲. صفحه‌به‌صفحه

اجزای مشترک همه‌ی صفحه‌ها (از ۲۹ دسامبر ۲۰۲۶):
- **یک تصویر برای کل سایت:** پشته‌ی پنج لایه، با P0 نارنجی در پایه. تیتر، صفحه‌ی ۴۰۴ (یک لایه جا افتاده) و شکل‌های آزمایشگاه از همین ساخته شده‌اند.
- **Header**: لوگو چپ، منو وسط (عنوان و زیرش مسیر)، زبان راست. مسیر فعال زیرخط نارنجی دارد. روی گوشی فقط ردیف منو بالای صفحه می‌ماند.
- **PageHead**: مسیر صفحه در یک سطر با خط باریک زیرش، بعد تیتر و یک معرفی کوتاه.
- **دکمه‌ها**: یک بلوک نارنجی تخت و یک لینک با زیرخط نارنجی. بدون فلش، قاب یا سایه.
- **Footer** کاربنی: «There is always another P0.» خیلی بزرگ، بعد مسیرها، راه‌های تماس و کپی‌رایت.

### Home `/`
| # | بخش | محتوا (از `site.json → home`) |
|---|---|---|
| 1 | Hero | تیتر، معرفی کوتاه، دو دکمه، سطر «الان»؛ کنارش پشته‌ی لایه‌ها که هر لایه‌اش لینک داستان خودش است |
| 2 | The map | «This site is a system.» و چهار کارت با محتوای واقعی: `/me` با عکس روی بلوک نارنجی، `/sys/me` با پنج لایه از روبه‌رو و یک جمله از هر کدام، `/lab` با آخرین آزمایش‌ها، `/log` با آخرین نوشته |
| 3 | Footer | |

### `/sys/me` (از ۳۱ دسامبر ۲۰۲۶)
| # | بخش | محتوا (از `sys-me.json`) |
|---|---|---|
| 1 | PageHead | مسیر، تیتر و معرفی کوتاه |
| 2 | JourneyMap | پشته کنار متن می‌ماند و با هر فصل یک لایه رویش می‌نشیند. روی هر لایه، شکل خودش است: شبکه، کد، حلقه، پایگاه داده و تراشه‌ای با لوگو. روی گوشی، پشتهٔ کامل بالای صفحه است و هر فصل پشتهٔ کوچک خودش را دارد |
| 3 | Chapter | پنج فصل: اسم لایه و معنی ساده‌اش، شرکت با لوگویش و سال‌ها، **چی عوض شد** (بزرگ‌ترین متن، با یک تکهٔ نارنجی)، «چی ساختم» با خط ابزارها، «کجا به درد تیم خورد» و «چی یاد گرفتم». فصل داده، پلتفرم داده را هم دارد |
| 4 | پایان | یک قاب خط‌چین برای لایهٔ بعدی، با لینک `/lab` |

### `/me` (از ۳۱ دسامبر ۲۰۲۶)
PathBar، تیتر، معرفی کوتاه و راه‌های تماس، کنار عکسی که روی بلوک نارنجی ایستاده. بعد پنج قاب، هر کدام با نقاشی خود جمله: دو اتاق بی‌دیوار، چیزی روی میز که کار می‌کند، کتاب‌ها، پشتهٔ پارسال و امسال، و سه جوانه روی P0.

### `/lab` و `/lab/[slug]`
- لیست: تیتر `/lab`، ردیف‌ها با `title` (mono)، `summary` (در صفحهٔ فارسی `summaryFa`) و بج `status` با کلمهٔ همان زبان (`site.json → lab.status`).
- جزئیات: PathBar `sysp0.com/lab/<slug>`، status، tags، تاریخ، بدنه‌ی MDX، لینک repo/demo اختیاری. نسخهٔ فارسی `/fa/lab/<slug>` است و متنش از `content/fa/lab/<slug>.mdx` می‌آید.

### `/log` و `/log/[slug]`

نسخهٔ فارسی: `/fa/log` و `/fa/log/[slug]`. عنوان منو «بلاگ» است؛ آدرس `/log` حفظ می‌شود. بلاگ با Docusaurus رندر می‌شود؛ بقیهٔ سایت Next.js است. فایل‌های فارسی در `blog/i18n/fa/docusaurus-plugin-content-blog/` و انگلیسی در `blog/blog/` قرار می‌گیرند؛ `slug` یکسان، ترجمه‌ها را به هم وصل می‌کند. راهنمای نوشتن Markdown، پیش‌نویس و ساخت خروجی مشترک در README آمده است.

- لیست: «the journey, recorded»، ردیف‌ها با تاریخ (mono) و عنوان، مرتب نزولی، گروه‌بندی بر اساس سال.
- جزئیات: بدنه‌ی MDX با code highlighting، زمان مطالعه، tags، یادداشت قبلی/بعدی.

### 404
پشته با یک لایه‌ی جاافتاده، «No such file or directory.» و لینک صفحه‌های اصلی. زیر `/fa` نسخهٔ فارسی می‌آید (`out/fa/404.html`).

---

## ۳. مدل محتوا

| مجموعه | فرمت | فیلدها |
|---|---|---|
| `site` | `content/site.json` | brand، nav، home، me، footer، notFound |
| `sysMe` | `content/sys-me.json` | pathLabel، title، intro، companies، `layers[]` {id, tag, name, plain, period, company, team?, whatChanged، built[]، forTheTeam[]، forMe[]، stack[]، badge?، architecture?}، ghost |
| `lab` | `content/lab/*.mdx` | frontmatter: title, summary, summaryFa, status, date, tags[], repo?, demo?, placeholder? + بدنه |
| `log` | `blog/blog/*.md` و `blog/i18n/fa/docusaurus-plugin-content-blog/*.md` | frontmatter: slug, title, date, category (data/infrastructure/ai/career), tags[], description?, draft? + بدنه |
| `brand` | `content/brand.json` | رنگ‌ها، فونت‌ها، radii، SVG لوگو |

همه‌ی فایل‌ها با Zod اعتبارسنجی می‌شوند تا محتوای ناقص در build خطا بدهد. ورودی‌های `placeholder: true` در production نمایش داده نمی‌شوند (قابل تنظیم).

---

## ۴. استک پیشنهادی

| لایه | انتخاب | چرا |
|---|---|---|
| فریم‌ورک | **Next.js 15 (App Router) + TypeScript**، خروجی static (`output: 'export'`) | سایت کاملاً محتوایی است؛ static یعنی سریع و ارزان |
| استایل | **Tailwind CSS v4** با توکن‌های `brand.json` | |
| محتوا | **MDX** با `next-mdx-remote` یا Velite + Zod | آزمایش‌ها و یادداشت‌ها فقط فایل‌اند، بدون CMS |
| فونت | `next/font/google`: JetBrains Mono، Space Grotesk، Inter | |
| انیمیشن | CSS + `IntersectionObserver` (بدون کتابخانه‌ی سنگین) | تایپ مسیر و روشن شدن تایم‌لاین |
| کد | Shiki برای highlighting در `/log` | |
| SEO | metadata API، `sitemap.ts`، `robots.ts`، RSS، OG image با `@vercel/og` | |
| کیفیت | ESLint، Prettier، Playwright (smoke test صفحه‌ها) | |
| انتشار | **Vercel** (یا Cloudflare Pages؛ چون static است هر دو جواب می‌دهد) | |

زبان پیش‌فرض سایت **انگلیسی** است و نسخه‌ی فارسی RTL با Vazirmatn زیر `/fa` قرار دارد. Astro هم گزینه‌ی خوبی بود؛ Next.js را انتخاب کردم چون پیش‌فرض پروژه است و برای اضافه کردن بخش‌های پویا در آینده دست‌باز‌تر است.

---

## ۵. اسکلت پروژه

```
sysp0/
├── CLAUDE.md                     راهنمای Claude Code برای همین پروژه
├── package.json
├── next.config.ts                output: 'export'
├── tsconfig.json
├── postcss.config.mjs
├── public/
│   ├── favicon.ico, favicon.svg, apple-touch-icon.png, site.webmanifest   ← از brand kit
│   └── brand/  symbol.svg, symbol-reverse.svg, wordmark.svg
├── content/                      ← همین پوشه‌ی content/ این تحویل
│   ├── site.json
│   ├── sys-me.json
│   ├── brand.json
│   ├── lab/*.mdx
│   └── log/*.mdx
├── src/
│   ├── app/
│   │   ├── layout.tsx            فونت‌ها، Header، Footer، metadata
│   │   ├── globals.css           Tailwind + @theme توکن‌ها
│   │   ├── page.tsx              Home
│   │   ├── me/page.tsx
│   │   ├── sys/me/page.tsx
│   │   ├── lab/page.tsx
│   │   ├── lab/[slug]/page.tsx
│   │   ├── log/page.tsx
│   │   ├── log/[slug]/page.tsx
│   │   ├── not-found.tsx
│   │   ├── rss.xml/route.ts
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── brand/   Symbol.tsx, Wordmark.tsx, Logo.tsx
│   │   ├── layout/  Header.tsx, NavPaths.tsx, Footer.tsx, PathBar.tsx (typing)
│   │   ├── ui/      CdButton.tsx, Chip.tsx, StatusBadge.tsx, Card.tsx, Eyebrow.tsx
│   │   └── sections/
│   │       ├── home/  Hero.tsx, SiteMapTree.tsx, LayersStrip.tsx, LabLogPreview.tsx
│   │       ├── sys/   Timeline.tsx, LayerCard.tsx, GhostLayer.tsx
│   │       ├── lab/   LabList.tsx, LabRow.tsx
│   │       └── log/   LogList.tsx, LogRow.tsx
│   ├── lib/
│   │   ├── content.ts            خواندن JSON/MDX
│   │   ├── schema.ts             Zod schemas
│   │   └── mdx.tsx               MDX components + Shiki
│   └── hooks/
│       ├── useTypewriter.ts
│       └── useInView.ts
└── tests/
    └── smoke.spec.ts             هر مسیر 200 برگرداند و تیترش درست باشد
```

---

## ۶. ترتیب ساخت (فاز ۲)

1. راه‌اندازی Next.js + Tailwind + توکن‌ها + فونت‌ها؛ Header/Footer/PathBar.
2. Home مطابق طرح canvas (دسکتاپ، بعد موبایل).
3. `/sys/me` با تایم‌لاین.
4. لایه‌ی محتوا (Zod + MDX)، `/lab` و `/log` و صفحه‌های جزئیات.
5. `/me` (با placeholder تا محتوای واقعی برسد) و 404.
6. جزئیات زنده: تایپ مسیر، تایم‌لاین اسکرولی.
7. SEO، RSS، OG، favicon از brand kit، تست smoke، انتشار.

---

## ۷. چیزهایی که از تو لازم است

**برای شروع ساخت لازم نیست؛ placeholder می‌گذارم:**
- نام واقعی Company A / B / C (یا اینکه نمایش داده نشوند).
- محتوای `/me` و لحنش، و لینک‌های تماس.
- آزمایش‌ها و یادداشت‌های واقعی (الان سه‌تا نمونه‌ی هرکدام از طرح canvas است).
- فایل `SYSP0-brand-kit.zip` (برای favicon و SVGها) در پوشه‌ی پروژه.

**تصمیم‌های باز:**
- فقط انگلیسی یا دوزبانه؟ (پیش‌فرض: انگلیسی، آماده برای `/fa`)
- Wordmark نهایی A یا B؟ (پیش‌فرض: B با JetBrains Mono، چون با فونت ساخته می‌شود)
- Vercel یا Cloudflare Pages؟ (پیش‌فرض: Vercel)
