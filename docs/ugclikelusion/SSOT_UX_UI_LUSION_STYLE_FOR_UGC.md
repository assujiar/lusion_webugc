# Utama Globalindo Cargo (UGC) ‑ Immersive Redesign Single Source of Truth

## Ringkasan eksekutif

Dokumen ini merupakan Single Source of Truth (SSOT) untuk proyek redesign situs company profile **PT Utama Globalindo Cargo** (UGC Logistics). Tujuannya adalah meningkatkan pengalaman UI/UX dengan gaya “immersive cinematic” setara rasa dengan situs rujukan **lusion.co**, tanpa menyalin asset atau kode proprietary. Konten, struktur informasi, dan klaim bisnis dari situs UGC existing harus dipertahankan, tetapi dipoles agar alur narasi lebih teratur. Dokumen ini menyatukan prinsip desain, token, arsitektur informasi, dan kriteria penerimaan. Ini menjadi acuan mutlak untuk implementasi, QA, dan perbaikan di masa depan.

### Misi utama

1. **Immersive & Cinematic Experience:** Menghadirkan feel premium, mendalam, dan berlapis menggunakan motion grammar, depth layering, dan transisi halus. Inspirasi dari Lusion; pengalaman scrollytelling, preloader sinematik, micro‑interaction, dan pacing yang terkontrol.
2. **Stabilitas & Kinerja:** Tetap B2B logistics—struktur informasi jelas, copy tegas, dan performa terjaga. Core Web Vitals harus berada dalam batas optimal (LCP ≤ 2.5 s, INP < 200 ms, CLS < 0.1)【368592982622678†L411-L421】. Motion harus adaptif dengan `prefers‑reduced‑motion` untuk menghormati pengguna dengan sensitivitas gerakan【559371432114617†L28-L39】.
3. **Aksesibilitas & Fleksibilitas:** Menyediakan mode **reduced motion**, fallback non‑WebGL, dan navigasi keyboard. Hindari scroll‑jacking yang mengacaukan ekspektasi pengguna karena dapat menyulitkan pengguna teknologi bantu【410660868174195†L298-L312】.
4. **Brand Consistency:** Menjaga warna aksen **#FF4600**, font utama **Lufga**, dan identitas UGC. Tambahkan font komplementer untuk hierarki visual. Menyediakan tema **gelap** dan **terang**.
5. **Multibahasa & Konten Baru:** Situs tetap bilingual (Bahasa Indonesia dan Inggris) dan siap menampung konten baru seperti blog/berita.

## Identitas Merek

| Atribut | Ketentuan |
|---|---|
| **Logo & Gaya** | Gunakan logo UGC (versi vector terbaru). Jangan memodifikasi bentuk/logo; pastikan kontras baik pada tema terang dan gelap. |
| **Warna Primer** | `--brand-red-orange` (`FF4600`) sebagai aksen utama. Warna tambahan diambil dari palet global yang sudah diset di `globals.css` seperti `--brand-sinopia`, `--brand-amber`, `--brand-space-black` dan turunannya. |
| **Font** | **Lufga** sebagai font display dan body. Perkenankan **inter** atau **Sans‑serif** pendukung untuk body atau UI kecil. |
| **Tone** | Profesional, premium, berani. Meskipun interaktif dan sinematik, hindari kesan “art project”. |
| **Ikonografi & Ilustrasi** | Gunakan ikon minimalis (lucide) dan ilustrasi vektor relevan dengan logistik. Hindari ikon kartun. |

## Arsitektur Informasi (IA)

1. **Beranda** – merupakan journey sinematik: hero video, metrics dan trust badges, perkenalan jaringan global, teaser layanan, timeline proses, testimoni, FAQ, dan CTA utama. Navigasi progresif disediakan via progress indicator.
2. **Services** – daftar ringkas enam layanan: Domestic Distribution, International Freight Forwarding, Import DTD & Customs, Blockspace & Aircraft Charter, Warehousing & Fulfillment, Project Cargo & Heavy Duty. Setiap kartu dilengkapi ikon, summary, dan link ke detail.
3. **Service Detail** – satu halaman per layanan: deskripsi detail, daftar fitur, CTA quote, FAQ, dan contact link.
4. **Track Shipment** – form tracking (nomor resi) dengan panduan dan informasi kontak.
5. **About** – narasi sejarah perusahaan, nilai inti, jaringan internasional, dan angka kinerja.
6. **Contact** – formulir permintaan quotation (nama, email, WhatsApp, perusahaan, jenis layanan, detail pengiriman), alamat kantor, jam operasional, dan tautan ke WhatsApp.
7. **Fallback pages** – 404, privacy & terms (dapat diisi kemudian).

## Design Tokens & Theme

Semua token diturunkan dari `app/globals.css`. Token harus diimplementasikan sebagai CSS custom properties sehingga dapat digunakan baik di Tailwind maupun CSS Modules. Dua tema disiapkan: **light** (profesional bersih) dan **dark** (glassy, glowing, premium). Berikut ringkasan token penting:

| Kategori | Token (contoh) | Keterangan |
|---|---|---|
| **Warna brand** | `--brand-red-orange`, `--brand-sinopia`, `--brand-amber`, `--brand-vivid‑amber`, `--brand-cinnabar` | Palet aksen varian orange dengan saturasi berbeda. |
| **Grayscale** | `--gray-50 … --gray-900` | Derivasi dari Space Black untuk membantu kontras. |
| **Theme variables** | `--bg`, `--surface-card`, `--text`, `--brand-primary`, `--border-default`, dll | Mengatur warna latar, permukaan, teks, border per tema. |
| **Spasi & Radius** | `--radius-sm` hingga `--radius-full` | Radius UI generik. |
| **Durasi Motion** | `--timing-fast`, `--timing-normal`, `--timing-slow`, `--timing-cinematic` | Durasi default animasi; gunakan untuk konsistensi transisi. |
| **Gradien** | `--gradient-primary`, `--gradient-accent`, `--gradient-warm` | Dipakai untuk tombol, garis, highlight. |
| **Blob & Noise** | `--blob-size-xs`–`--blob-size-xl`, `--noise-opacity-*` | Untuk efek latar yang organic. |

### Motion Tokens

Motion grammar diadopsi dari Lusion namun diformalisasikan ke token: durasi, easing, dan stagger. Semua animasi harus mematuhi `prefers‑reduced‑motion` sehingga hanya berlangsung jika `no-preference`【559371432114617†L28-L39】. Token motion:

| Token | Nilai default | Deskripsi |
|---|---|---|
| `motion-duration-xs` | `0.2s` | Interaksi mikro (hover, button ripple). |
| `motion-duration-sm` | `0.4s` | Transisi UI dasar (modals, dropdown). |
| `motion-duration-md` | `0.6s` | Animasi konten (cards, sections). |
| `motion-duration-lg` | `0.8s` | Cinematic reveal (hero, CTA). |
| `easing-standard` | `cubic-bezier(0.25, 0.4, 0.25, 1)` | Easing umum untuk kesan halus. |
| `easing-cinematic` | `cubic-bezier(0.42, 0, 0.58, 1)` | Pacing dramatis di hero. |
| `stagger-step` | `0.1s` | Interval antar elemen saat reveal.

### Grid & Spacing

* Gunakan **12‑column fluid grid** dengan max‑width `1280px` pada desktop. Spacing antar section mengikuti skala 8 pt (8, 16, 24 px dll). Kartu menggunakan radius `--radius-lg` dan `--radius-xl` untuk latar.
* Gunakan `container-custom` dari `globals.css` sebagai container standar.

## Content Mapping (ringkasan)

Dokumen terpisah `CONTENT_MAPPING_NO_LOSS.md` berisi tabel mapping lengkap. Secara ringkas:

| Halaman | Komponen/Section | Status & Deskripsi |
|---|---|---|
| Home | **Hero Cinematic**, **Proof Bar**, **Global Alliances**, **Gamified Metrics**, **Services Teaser**, **Journey Timeline**, **Case Studies Carousel**, **FAQ**, **CTACinematic** | Semua section tetap muncul; copy dapat dipoles ringan. |
| Services | **Cards grid**, **Process steps**, **FAQ**, **CTA** | Daftar enam layanan, proses (Consultation, Quotation, Execution, Monitoring, Confirmation)【769587412969643†L16-L56】 dan FAQ tetap ada. |
| Service Detail | **Hero sub page**, **Feature list**, **CTA**, **FAQ** | Fitur spesifik seperti “Door to door service” dll harus utuh【546497089465419†L16-L44】. |
| Track Shipment | **Form** (tracking number), **Guide text**, **Contact info**【711437135464817†L16-L32】 | UI baru namun fungsionalitas sama. |
| About | **Company story**, **Values** (Integrity, Reliability, Solutions, Partnership), **Metrics**, **Alliances**【144579995980057†L16-L79】 | Narasi bisa diformat naratif sinematik. |
| Contact | **Quote form**, **Office info**, **Operating hours**, **Network offices**【647328335416843†L16-L72】 | Field dan CTA tetap lengkap. |

## Prinsip UX & Acceptance Criteria

1. **Immersive but Usable** – Halaman Home harus terasa seperti perjalanan sinematik: section demi section dengan transisi halus, depth layering (parallax), preloader, micro‑interaction, dan scroll indicator. Pengguna tetap bisa menggunakan mouse scroll dan keyboard; scroll‑jacking dilarang【410660868174195†L298-L312】.
2. **Progressive Reveal** – Konten dimunculkan dengan motion grammar (stagger, parallax). Provide progress indicator (sidebar atau sticky bar) yang menandakan posisi pengguna dalam perjalanan.
3. **Responsive & Mobile Friendly** – Layout menyesuaikan breakpoints (mobile, tablet, desktop). Animasi disesuaikan; pada mobile ganti sequence video ke gambar statis atau kualitas rendah.
4. **Reduced Motion & Fallback** – Jika `prefers‑reduced‑motion: reduce`, semua animasi harus dinonaktifkan dan video atau canvases diganti statis【559371432114617†L28-L39】. Fallback non‑WebGL harus disiapkan.
5. **SEO & Semantik** – Gunakan `next/head` dan `generateMetadata` di Next.js untuk meta title/description. Gunakan heading semantics (H1→H6) sesuai hierarki; alt text pada semua media. Pastikan proper canonical & open graph tags.
6. **Performance Budget** – Halaman harus mematuhi Core Web Vitals: LCP ≤ 2.5 s, INP < 200 ms, CLS < 0.1【368592982622678†L411-L421】. Total JS yang dieksekusi di main thread tidak melebihi 150 kB guna menjaga INP. Gunakan lazy loading (skeleton & blur placeholders) untuk gambar.
7. **Accessibility** – Semua tombol/links dapat difokus dengan keyboard, memiliki fokus visual, dan label aria. Hindari autoplay media tanpa kontrol; audio (jika ada) harus bisa dinyalakan manual. Hindari parallax berlebihan & scroll‑jacking【410660868174195†L298-L312】.
8. **Multilingual** – Struktur `app/[locale]/` dilanjutkan. Semua copy harus diakomodasi via dictionary translation.
9. **Analytics** – Integrasikan Google Analytics dan tracking UTM. Pastikan event (CTA click, form submit) dicatat.
10. **Testable DoD** – Setiap feature memiliki definisi done yang terukur: misal preloader muncul <2s; hero video fallback pada mobile; form error states; translation toggles; core web vitals < target; no content missing vs original as per `CONTENT_MAPPING_NO_LOSS.md`.

## Catatan Asumsi

* Jika tidak ada balasan dari user, asumsi yang dibuat (misal durasi animasi, ukuran grid, atau preferensi UI) dijelaskan di sini dan diisi ke token. Dapat diperbaiki kemudian.
* Library untuk motion (Framer Motion & GSAP) dianggap aman digunakan; state management memakai Zustand; 3D optional via Three.js. Aksesibilitas diacu pada WCAG 2.1.
