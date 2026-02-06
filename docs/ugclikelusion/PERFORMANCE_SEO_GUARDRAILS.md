# Performance & SEO Guardrails

Dokumen ini menjabarkan panduan optimasi performa dan SEO yang harus dipenuhi selama pengembangan redesign UGC Logistics. Guardrails ini menjadi batasan untuk menjaga pengalaman pengguna sekaligus mengoptimalkan visibilitas mesin pencari.

## 1. Core Web Vitals & Performance Budget

| Metric | Target | Alasan |
|---|---|---|
| **LCP (Largest Contentful Paint)** | ≤ 2.5 detik【368592982622678†L411-L421】 | Menjamin konten utama muncul cepat. Fokus pada hero image/video dan teks headline. |
| **INP (Interaction to Next Paint)** | < 200 ms【368592982622678†L411-L421】 | Menjaga responsivitas interaksi. Optimalkan event handler, break up long tasks, gunakan `requestIdleCallback`. |
| **CLS (Cumulative Layout Shift)** | < 0.1【368592982622678†L411-L421】 | Mencegah konten bergeser. Tentukan dimensi media; hindari iklan/pop‑up yang tiba‑tiba. |
| **JavaScript Bundle** | < 150 KB gzipped per halaman | Agar parsing/hydration cepat; gunakan Server Components dan dynamic imports. |
| **Video Size** | ≤ 5 MB per asset; durasi ≤ 10 s | Agar quick download; deliver via adaptive streaming jika perlu. |
| **Texture Budget (WebGL)** | ≤ 10 MB total | Mencegah memori GPU berlebih di browser. |

### 1.1 Optimasi Umum

1. **Prioritise Contentful Loading:** Gunakan property `priority` di `next/image` untuk hero images; preload hero video dengan `link rel="preload" as="video"`. Pastikan poster tersedia.
2. **Code Splitting:** Pecah modul berat (carousel, 3D) via dynamic import (`React.lazy`). Pastikan suspense fallback skeleton.
3. **Server Components:** Pindahkan logic fetch & static markup ke server components agar bundling minimal.
4. **Cache & ISR:** Gunakan `revalidate` property di Next.js App Router untuk data static (services, articles) agar server side caching. Konsumsi API internal (e.g., metrics) melalui edge functions.
5. **Compress Assets:** Gunakan WebP/AVIF untuk gambar; compress video via ffmpeg; minify JSON/JS; enable Brotli compression di Vercel.
6. **Optimise Third‑Party:** Hanya muat library yang digunakan; tree‑shake; hindari jQuery/antique libs. Muat Google Analytics lazily.
7. **Monitor:** Implement Web Vitals reporting; gunakan Vercel Analytics, Sentry performance. Rutin audit via Lighthouse.

## 2. SEO & Metadata

### 2.1 Meta Tags

* **Title & Description:** Gunakan `generateMetadata` per halaman; pastikan judul unik, panjang ≤ 60 karakter; deskripsi ≤ 155 karakter; memasukkan kata kunci logistik (e.g., "freight forwarding", "distribusi domestic").
* **Open Graph & Twitter Cards:** Set `og:title`, `og:description`, `og:image`, `og:url`, `twitter:card` untuk share. Gambar minimal 1200×630 px.
* **Canonical URL:** Tambahkan `<link rel="canonical">` untuk setiap halaman guna menghindari duplikat.
* **Language Tags:** Gunakan `<html lang="id">` dan `hreflang` link untuk versi bahasa (en/id). Pastikan slug & metadata di masing‑masing bahasa.
* **Robots & Sitemap:** Include `sitemap.xml` dan `robots.txt`. Jangan blokir crawler. Gunakan Next.js built‑in metadata or config.

### 2.2 Structured Data

* **Organization Schema:** Tambahkan JSON‑LD mendeskripsikan PT Utama Globalindo Cargo (name, logo, url, contact, sameAs social). 
* **FAQPage Schema:** Untuk FAQ global; setiap Q/A di markup `@type: FAQPage` supaya eligible rich snippet.
* **Breadcrumb Schema:** Implement on service detail pages untuk navigasi yang jelas di SERP.
* **Product/Service Schema:** Mark setiap layanan sebagai `Service` dengan `name`, `description`, `provider`. Sertakan `areaServed` jika relevan.

### 2.3 Accessibility & Semantics

SEO modern berkorelasi dengan aksesibilitas. Pastikan heading hierarchy (`h1`, `h2`), landmark (`main`, `nav`, `footer`), alt text, dan label form tersedia. Hindari scroll‑jacking yang bisa mengganggu user【410660868174195†L298-L312】; hal ini juga berdampak negatif pada SEO bila crawler tidak dapat menavigasi.

## 3. Analytics & UTM Tracking

* **Google Analytics 4:** Integrasikan gtag.js; muat secara lazy (`lazyOnload`); konfigurasi consent mode jika diperlukan.
* **UTM Propagation:** Ketika user datang dengan `utm_source`/`utm_campaign`, simpan ke cookie/localStorage dan propagate ke form submissions (contact, quote). Ini memudahkan atribut konversi.
* **Custom Events:** Lacak event scroll depth (40%, 70%, 100%), klik CTA, form submit, toggle language/theme. Gunakan `data-attribute` atau helper `useAnalyticsEvent`.

## 4. Quality Assurance Checklist

Gunakan daftar ini saat QA untuk memastikan guardrails terpenuhi:

1. **Lighthouse Score** ≥ 90 untuk Performance, Accessibility, Best Practice, SEO.
2. **Check Largest Elements:** Pastikan elemen hero memiliki size terdefinisi; hindari CLS.
3. **Measure Interaction Latency:** Gunakan `Chrome DevTools` atau `Web Vitals extension` untuk memeriksa INP < 200 ms.
4. **Run Accessibility Tests:** via `axe-core`, `Lighthouse`, manual keyboard navigation; pastikan motion dapat dimatikan【559371432114617†L28-L39】.
5. **Validate Schema Markup:** Gunakan `Google Rich Results Test` untuk JSON‑LD.
6. **Simulate Slow Network:** Jalankan test di 3G; pastikan preloader tidak lama; fallback images muncul.
7. **Cross‑Browser Test:** Chrome, Firefox, Safari, Edge; responsive di mobile, tablet, desktop.

Dokumen ini bersifat dinamis; update bila muncul pedoman baru dari Google atau teknologi baru.