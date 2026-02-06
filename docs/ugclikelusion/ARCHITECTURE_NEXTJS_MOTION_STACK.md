# Arsitektur Next.js & Stack Motion untuk UGC Logistics

Dokumen ini menjabarkan arsitektur teknis dan pilihan stack untuk mewujudkan pengalaman cinematic Lusion‑like pada **Utama Globalindo Cargo (UGC)**. Arsitektur mengikuti paradigma **Next.js App Router** serta memanfaatkan perpaduan **Server Components** untuk konten statis/dinamis dan **Client Components** untuk interaksi dan animasi. Tujuan utamanya adalah menjaga performa (Core Web Vitals), skalabilitas, aksesibilitas, serta kemudahan pengembangan.

## 1. Struktur Proyek dan Modularisasi

### 1.1 Struktur Direktori yang Diusulkan

```text
app/                 # root App Router, memuat layout dan routing
  layout.tsx         # layout global, memuat <html>, <body>, <AnimatePresence> untuk transisi halaman
  globals.css        # token tema dan utilitas Tailwind
  [locale]/          # direktori per bahasa (en, id)
    layout.tsx       # layout per bahasa, memuat navigasi dan i18n provider
    page.tsx         # halaman Home (scene-based)
    services/        # index layanan dan slug detail
    about/page.tsx   # halaman About
    contact/page.tsx # halaman Contact (form)
    track/page.tsx   # halaman Tracking
components/
  ui/                # atomic UI: Button, Card, Tooltip, Input, Modal, Skeleton
  marketing/         # komponen non-scene: ProofBar, GlobalAlliances, MetricsStrip, FAQ
  scrollytelling/    # komponen scene cinematic: HeroCinematic, JourneyTimeline, ServicesTeaser, GamifiedMetrics, CaseStudiesCarousel, StickyCTA
  layout/            # NavBar, Footer, LanguageSwitcher, ProgressIndicator
  motion/            # utilitas motion (variants, easings, duration constants) dan wrapper (MotionDiv)
  three/             # komponen WebGL (globe, blob cluster) via @react-three/fiber, dengan fallback gambar
lib/
  data/              # data statis seperti services-config.ts, metrics.ts
  stores/            # state global menggunakan Zustand (prefersReducedMotion, preloader, activeSection)
  hooks/             # hooks custom: useReducedMotion, useScrollPosition, useSectionObserver
  utils/             # helper: formatNumber, slugify, fetcher
public/
  media/             # video hero, image sequences, icons, logos
docs/                # SSOT & blueprint dokumen
prompts/             # superprompts untuk Claude
```

Prinsip modularisasi mengikuti **Atomic Design**: komponen kecil di `ui/` digabung menjadi molekul/organisme di `marketing/` dan `scrollytelling/`. Dengan pemisahan jelas ini, tim dapat mengembangkan fitur baru tanpa saling mengganggu.

### 1.2 Server vs Client Components

* Gunakan **Server Components** untuk konten statis atau data fetch seperti layanan, metrik, dan konten blog. Hal ini mengurangi bundling JavaScript di klien.
* Gunakan **Client Components** untuk bagian interaktif (hero cinematic, animasi scroll, carousel) karena memerlukan hooks, state, dan library animasi. Pastikan memisahkan logic UI di client agar hydration minimal.
* Pastikan semua komponen yang menggunakan browser API (window, document) diberi `'use client'` pada awal file.

## 2. Pemilihan Library dan Teknologi

### 2.1 Animasi & Motion

| Library | Fungsi | Alasan Pemilihan |
|--------|-------|------------------|
| **Framer Motion** | Animasi deklaratif, transisi halaman via `AnimatePresence`, micro‑interaction, variants. | Integrasi seamless dengan React/Next.js, performa tinggi, API sederhana. |
| **GSAP** | Animasi kompleks/scroll driven (parallax, timeline). | Lebih powerful untuk timeline panjang dan koordinasi banyak elemen; dapat digabung dengan ScrollTrigger untuk scene‑as‑section. |
| **Lenis** | Pengganti browser smooth scroll dengan momentum & inertial scrolling. | Memberi feel premium tanpa scroll‑jacking; mematikan di perangkat mobile/assistive tech. |
| **@react-three/fiber + drei** (opsional) | Render 3D (globe, blob cluster). | Dukungan React untuk three.js, memungkinkan integrasi object 3D dengan React state dan fallback. |
| **Zustand** | State management global ringan. | Menyimpan UI state (prefersReducedMotion, preloader, active section) tanpa boilerplate Redux. |
| **React‑Spring** (opsional) | Alternatif animation library untuk physics‑based micro‑interactions. | Menambah variasi easing natural. |

### 2.2 Form dan Validasi

Gunakan **React Hook Form** untuk formulir (contact, tracking). Library ini ringan, mendukung validasi client & server, serta integrasi dengan Tailwind. Integrasikan reCAPTCHA v3 bila diperlukan untuk keamanan.

### 2.3 Smooth Navigation & Route Transitions

* Implementasikan **Route Transitions** di `app/layout.tsx` menggunakan `framer-motion` `AnimatePresence` dan `motion.div` wrapper. Gunakan variant `initial`, `animate`, `exit` untuk animasi masuk/keluar halaman. Berikan layer transisi (mis. `TransitionOverlay.tsx`) yang menutupi halaman lama lalu fade ke halaman baru.
* Untuk **Section‑as‑Scene** di halaman Home, gunakan GSAP ScrollTrigger atau Framer Motion scroll progress. Bagilah tiap scene (hero, metrics, alliances, services, timeline, case studies, FAQ/CTA) menjadi komponen terpisah yang menerima `progress` (0–1). Atur timeline dan easing via GSAP timeline atau Framer's `useScroll`.
* Pastikan fallback: jika `prefers-reduced-motion`, animasi digantikan oleh fade sederhana atau dihilangkan sama sekali【559371432114617†L28-L39】.

## 3. Pipeline Asset & Optimasi

### 3.1 Media (Video & Image)

* **Video Hero**: simpan di `public/media/hero.webm/mp4` dengan durasi ≤ 10 s, bitrate rendah, dan resolusi terpisah (desktop 1920 px, mobile 1080 px). Preload video menggunakan `<link rel="preload" as="video">`. Sediakan fallback berupa gambar JPEG/WebP.
* **Image Sequences / Sprite Sheets**: untuk animasi halus yang tidak memerlukan WebGL. Konversi ke WebP/AVIF, compress via `sharp` atau `ImageOptim`. Gunakan `next/image` dengan `priority` untuk hero images.
* **Icons & Illustrations**: gunakan SVG inline atau icon library (Heroicons/Phosphor). Simpan di `public/icons`.
* **CDN**: Biarkan Next.js menggunakan built‑in Image Optimization & Edge CDN (Vercel) untuk caching.

### 3.2 Preloading & Lazy Loading

* Gunakan `<Suspense>` dan `React.lazy` untuk memuat komponen berat (carousel, 3D) hanya ketika viewport mendekat.
* Preload fonts (`Lufga`, font tambahan) menggunakan `next/font/local` atau `next/font/google` agar FOUT minimal.
* Prefetch jalur internal dengan `next/link` `prefetch` true.

### 3.3 Performance Budget

* Target **LCP** ≤ 2.5 detik, **INP** < 200 ms, **CLS** < 0.1 sesuai rekomendasi Google【368592982622678†L411-L421】. Pastikan hero image/video dimuat cepat, gunakan `<priority>` property.
* Batasi JavaScript utama ≤ 150 KB gzipped; gunakan server components dan dynamic import untuk memecah bundle.
* Batasi tekstur WebGL ≤ 10 MB total; gunakan ukuran kecil/resolution adaptif.
* Monitor performance menggunakan Vercel Analytics, Web Vitals polyfill, dan Google Analytics 4 dengan custom events.

## 4. State & Utility Management

* **Global UI Store**: `lib/stores/ui-store.ts` (Zustand) menyimpan state `prefersReducedMotion`, `isPreloaderDone`, `activeSection`, `navOpen`. Provide `UIProvider` via context di root layout.
* **Scroll Tracking**: Gunakan hook `useScrollPosition` untuk update active section, memicu progress bar di NavBar.
* **Dictionary & i18n**: Pertahankan `getDictionary` dan `Locale` enum di `lib/i18n.ts`. Simpan string di JSON/TS dan deliver via server components.
* **Analytics & UTM Tracking**: Buat utilitas `useAnalyticsEvent` memanggil `gtag` (Google Analytics) untuk event scroll depth, CTA clicks, form submissions. Pastikan UTM parameters diteruskan hingga konversi.

## 5. Fallback & Accessibility Strategy

* **Prefers Reduced Motion**: Gunakan `useReducedMotion` hook dan CSS media query `prefers-reduced-motion` untuk mematikan animasi intens【559371432114617†L28-L39】. Provide toggle di settings.
* **No WebGL / Low‑End**: Deteksi `WEBGL` support. Jika tidak tersedia atau di mobile low‑end, fallback ke gambar statis/illustrasi. Pastikan scene logic degrade gracefully.
* **Keyboard Navigation**: Pastikan semua interaksi (carousel, timeline) dapat dioperasikan via keyboard (arrow keys, tab). Focus ring jelas. Hindari custom scroll‑jacking yang mengacaukan ekspektasi pengguna【410660868174195†L298-L312】.
* **ARIA & Landmarks**: Gunakan role `nav`, `main`, `header`, `footer`, serta `aria-live` untuk preloader status. Pastikan heading hierarchy konsisten.
* **Dark/Light Theme**: Implementasikan switcher; gunakan CSS custom properties di `globals.css` (sudah disediakan). Store preferensi di `localStorage` dan `prefers-color-scheme` fallback.

## 6. Deployment, Observability & CI/CD

* **Hosting**: Lanjutkan deployment di **Vercel**. Gunakan [Edge Runtime](https://vercel.com/docs/edge-network/edge-functions/edge-runtime) untuk optimasi global caching dan SSR cepat.
* **CI/CD Pipeline**: Setup GitHub Actions untuk lint (`eslint`), typecheck (`tsc`), unit tests (Jest/React Testing Library), visual regression (Percy), dan build preview. Block merge bila ada error.
* **Observability**: Integrasikan **Sentry** untuk error tracking di client/server. Integrasikan Vercel Analytics untuk real‑time performance. Tambahkan custom logs untuk scroll & conversion events.
* **Security Best Practices**: Gunakan `helmet` untuk security headers, sanitise form input, implement rate limiting di API routes, update dependencies reguler via Dependabot.

## 7. Contoh Kode Rute Transisi

Berikut contoh implementasi transisi halaman di `app/layout.tsx` menggunakan Framer Motion:

```tsx
'use client'
import { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePathname } from 'next/navigation'

export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </body>
    </html>
  )
}
```

Kode di atas membungkus setiap halaman dalam `motion.div` untuk transisi masuk/keluar; kunci `pathname` memastikan transisi terjadi setiap navigasi. Variants dan durasi dapat diatur sesuai motion tokens.

## Kesimpulan

Arsitektur ini menggabungkan **Next.js**, **Framer Motion**, **GSAP**, dan teknologi pendukung untuk menciptakan pengalaman digital premium tanpa mengorbankan kinerja. Dengan pemisahan jelas antara komponen server dan client serta pipeline aset yang terukur, tim dapat membangun halaman sinematik yang responsif, aksesibel, dan mudah dipelihara. Strategi fallback memastikan semua pengguna—termasuk yang menggunakan preferensi reduced motion atau perangkat low‑end—dapat menikmati konten UGC tanpa hambatan.