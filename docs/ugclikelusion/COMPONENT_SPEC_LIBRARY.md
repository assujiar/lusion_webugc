# Library Spesifikasi Komponen

Dokumen ini mendefinisikan komponen UI dan scene yang digunakan dalam redesign UGC Logistics. Setiap komponen dijelaskan melalui nama, peran, props, varian, perilaku, catatan aksesibilitas, serta responsif. Spesifikasi ini menjadi acuan implementasi dan review.

## 1. Komponen Scene (Scrollytelling)

### 1.1 `<HeroCinematic>`

| Aspek | Deskripsi |
|---|---|
| **Peran** | Menyajikan pemandangan hero cinematic dengan video atau gambar, tagline animasi, CTA scroll indicator. |
| **Props** | `locale: Locale` (menentukan teks & tagline berdasarkan bahasa), `videoSrc: string`, `posterSrc: string`, `taglines: string[]`, `ctaLabel: string`, `ctaHref: string`, `reducedMotion?: boolean`. |
| **Varian** | Default: video background + tagline rotator; Static: gambar hero di perangkat low‑end; Dark/Light menyesuaikan tema. |
| **Perilaku** | Menggunakan GSAP/Framer Motion untuk mengungkap tagline (stagger), memutar tagline secara interval. Scroll indicator terhubung ke scene berikut. |
| **Aksesibilitas** | Respect prefers‑reduced‑motion; provide aria‑label pada CTA; ensure contrast teks vs background. |
| **Responsif** | Video di‑crop; poster fallback; layout adaptif (teks center di mobile). |

### 1.2 `<MetricsScene>`

| Aspek | Deskripsi |
|---|---|
| **Peran** | Menampilkan metrik penting (jumlah provinsi, kargo, proyek) dengan animasi hitung naik. |
| **Props** | `metrics: { label: string; value: number; unit?: string; }[]`, `title: string`, `description?: string`. |
| **Varian** | Grid 3 (default), Slider (mobile). |
| **Perilaku** | Animasi counting up saat masuk viewport; icons fade‑in. |
| **Aksesibilitas** | Tulisan angka diupdate via aria‑live="polite"; keyboard focus ring untuk navigasi grid. |
| **Responsif** | Grid berubah menjadi slider on mobile; spacing sesuai scale. |

### 1.3 `<GlobalAlliancesScene>`

| Aspek | Deskripsi |
|---|---|
| **Peran** | Menyajikan jaringan global UGC: peta/ilustrasi, logo partner, ring/world line animasi. |
| **Props** | `alliances: { logo: string; name: string; url: string; }[]`, `title: string`, `description?: string`. |
| **Varian** | WithGlobe: menampilkan 3D globe (Three.js) bila didukung; Static: gambar peta. |
| **Perilaku** | Animasi ring/line muncul seiring scroll; logos fade in. Hover pada logo menampilkan tooltip. |
| **Aksesibilitas** | Fallback static; logos diberi alt text; accessible nav ke partner link. |
| **Responsif** | Globe/peta menyesuaikan ukuran layar. |

### 1.4 `<ServicesTeaserScene>`

| Aspek | Deskripsi |
|---|---|
| **Peran** | Grid kartu flip 3D menampilkan ringkasan layanan; memancing klik ke detail. |
| **Props** | `services: ServiceSummary[]` (mengandung slug, title, icon, tagline, features). |
| **Varian** | Flip3D (desktop), Accordion (mobile), ReducedMotion (flat card). |
| **Perilaku** | Hover atau scroll trigger memutar kartu; reveal backside berisi fitur; CTA link ke `/services/[slug]`. |
| **Aksesibilitas** | Provide role="button", tabIndex, aria‑expanded pada card; fallback accordions accessible via keyboard. |
| **Responsif** | Grid 3/2/1 kolom adaptif; tilt effect dinonaktifkan di mobile. |

### 1.5 `<JourneyTimelineScene>`

| Aspek | Deskripsi |
|---|---|
| **Peran** | Menjelaskan alur kerja UGC (Consultation → Quotation → Execution → Monitoring → Confirmation) secara horizontal scroll/drag dengan efek heat‑haze. |
| **Props** | `steps: { title: string; description: string; icon: string; }[]`, `locale: Locale`. |
| **Varian** | HorizontalScroll (desktop), VerticalStack (mobile). |
| **Perilaku** | Timeline memuat progress bar dan nodes; user dapat drag/scroll; heat‑haze overlay; dust particle effect; reveals when step in view. |
| **Aksesibilitas** | Keyboard navigasi (arrow keys) melompati node; aria‑current pada step aktif; prefers‑reduced‑motion mematikan efek haze. |
| **Responsif** | Di mobile, timeline dipresentasi vertikal dengan icon/description stack. |

### 1.6 `<CaseStudiesCarouselScene>`

| Aspek | Deskripsi |
|---|---|
| **Peran** | Carousel showcase testimoni / kasus klien; menampilkan gambar, nama, ringkasan proyek. |
| **Props** | `cases: { title: string; description: string; image: string; link: string; }[]`. |
| **Varian** | 3D Card Hover (desktop) menonjol, Simple Slider (mobile). |
| **Perilaku** | Hover menimbulkan depth & shadow; carousel auto‑loop; manual nav arrow; progress indicator. |
| **Aksesibilitas** | aria‑roledescription="carousel", aria‑label untuk nav buttons; pause on focus. |
| **Responsif** | Slide 1–3 per view tergantung lebar; lazy load gambar. |

### 1.7 `<FAQScene>`

| Aspek | Deskripsi |
|---|---|
| **Peran** | Menjawab pertanyaan umum; menampilkan accordion. |
| **Props** | `faqs: { question: string; answer: string; }[]`. |
| **Varian** | Accordion (default), List (mobile). |
| **Perilaku** | Click/keyboard expand/collapse; optional reveal animation. |
| **Aksesibilitas** | Gunakan button untuk header; aria‑expanded; aria‑controls. |
| **Responsif** | Stack linear di mobile; spacing disesuaikan. |

### 1.8 `<CTAScene>`

| Aspek | Deskripsi |
|---|---|
| **Peran** | Seksi call to action yang memotivasi pengguna menghubungi, mengutip, atau melacak barang. |
| **Props** | `title: string`, `description: string`, `primaryLabel: string`, `primaryHref: string`, `secondaryLabel?: string`, `secondaryHref?: string`. |
| **Varian** | Sticky (muncul setelah scroll), Inline (di akhir halaman), Banner. |
| **Perilaku** | Muncul dengan fade/slide; menutup saat diklik; integrasi analytics click. |
| **Aksesibilitas** | Pastikan CTA dapat difokuskan; label jelas; aria‑describedby bila ada keterangan. |
| **Responsif** | Menyesuaikan lebar; sticky di mobile dihapus bila menghalangi konten. |

## 2. Komponen Atomic & Layout

### 2.1 `<Button>`

| Aspek | Deskripsi |
|---|---|
| **Props** | `variant: 'primary' | 'secondary' | 'ghost'`, `size: 'sm'|'md'|'lg'`, `href?: string`, `onClick?: () => void`, `icon?: ReactNode`, `loading?: boolean`, `disabled?: boolean`. |
| **Varian** | Primary (brand accent), Secondary (outline), Ghost (transparent), Danger (optional). |
| **Aksesibilitas** | Pastikan `button` vs `link` semantics; aria‑disabled ketika disabled. |

### 2.2 `<Card>`

| Aspek | Deskripsi |
|---|---|
| **Props** | `title: string`, `description?: string`, `media?: ReactNode`, `href?: string`. |
| **Varian** | Info, Feature, Hoverable. |
| **Perilaku** | Shadow intensitas menyesuaikan varian; hover lift; clickable. |

### 2.3 `<Input>` & `<Select>`

| Aspek | Deskripsi |
|---|---|
| **Props** | `label: string`, `id: string`, `type?: string`, `placeholder?: string`, `required?: boolean`, `options?: {value:string, label:string}[]` (untuk select). |
| **Aksesibilitas** | `label` terhubung ke input `id`, aria‑invalid saat error. |

### 2.4 `<NavBar>`

| Aspek | Deskripsi |
|---|---|
| **Props** | `links: { label: string; href: string; }[]`, `logo: ReactNode`, `onToggleMenu: () => void`, `activeSection?: string`. |
| **Varian** | Top bar dengan progress indicator, overlay menu. |
| **Aksesibilitas** | nav role; toggler button dengan aria‑expanded. |

### 2.5 `<Footer>`

| Aspek | Deskripsi |
|---|---|
| **Props** | `links: { label: string; href: string; }[]`, `contactInfo: {...}`, `socials?: {...}`. |
| **Varian** | Compact vs Extended. |
| **Aksesibilitas** | Landmark footer; list heading h2. |

## 3. Komponen Three.js

### 3.1 `<Globe>`

| Aspek | Deskripsi |
|---|---|
| **Peran** | Menampilkan globe interaktif minimalis; menyoroti lokasi jaringan UGC. |
| **Props** | `markers: {lat: number; lng: number; label?: string;}[]`, `autoRotate?: boolean`, `zoom?: number`. |
| **Fallback** | Jika WebGL tidak didukung, gantikan dengan SVG peta + marker. |

### 3.2 `<BlobCluster>`

| Aspek | Deskripsi |
|---|---|
| **Peran** | Background animated blobs (brand colours). |
| **Props** | `colors: string[]`, `amplitude: number`, `speed: number`. |
| **Fallback** | Gambar blur statis. |

## 4. Catatan Umum Aksesibilitas

1. Gunakan prefers‑reduced‑motion untuk mematikan animasi non‑essential【559371432114617†L28-L39】.
2. Hindari scroll‑jacking; jangan memblokir scroll atau memodifikasi momentum natural【410660868174195†L298-L312】.
3. Pastikan kontras warna memenuhi WCAG AA; token warna sudah disediakan di `globals.css`.
4. Semua navigasi dapat dioperasikan via keyboard; highlight fokus jelas.
5. Berikan deskripsi alternatif (alt) pada gambar dan ikon.

Spesifikasi ini dapat diperluas jika komponen baru ditambahkan. Pastikan setiap komponen mematuhi token desain dan motion grammar yang didefinisikan dalam SSOT.