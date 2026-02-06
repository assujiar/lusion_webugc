# Implementation Plan – Step by Step

Dokumen ini memaparkan roadmap implementasi redesign UGC Logistics secara terperinci. Setiap langkah memiliki tujuan, aktivitas, estimasi kompleksitas, risiko, dependensi, serta definisi selesai (DoD). Implementasi bertahap ini memungkinkan tim mengontrol kualitas dan menjaga situs tetap operasional melalui feature flag dan domain staging.

## Legenda Kompleksitas

* **S** – Kecil (< 1 hari engineer), **M** – Menengah (1–3 hari), **L** – Besar (≥ 1 minggu). Angka di bawah asumsi tim berpengalaman dengan Next.js.

## Tahap 1 – Persiapan & POC (Proof of Concept)

| Langkah | Deskripsi Tugas | Kompleksitas | Risiko & Mitigasi | DoD |
|---|---|---|---|---|
|1.1 Audit dan Setup Repo| Clone repo existing, jalankan dengan `npm install` dan `npm run dev`. Pastikan halaman dalam kedua bahasa memuat. | S | **Risiko:** dependensi out‑of‑date. **Mitigasi:** jalankan `npm outdated`, upgrade minor semver. | Repo berjalan tanpa error; semua halaman existing ter-render. |
|1.2 Create Branch & Feature Flag| Buat branch `immersive-redesign` dan feature flag di `lib/stores/ui-store.ts` (`immersiveMode`). | S | **Risiko:** branch divergen. **Mitigasi:** sering rebase dari main. | Branch dibuat; flag default `false`. |
|1.3 POC Hero Cinematic| Implementasikan scene hero baru di `components/scrollytelling/hero-cinematic.tsx` menggunakan Framer Motion + GSAP. Masukkan video dummy dan overlay tagline rotator. Pastikan fallback gambar. | M | **Risiko:** bundle size bertambah, performance drop. **Mitigasi:** gunakan lazy load, compress video. | Hero scene tampil di staging di bawah feature flag; fallback non‑WebGL bisa diaktifkan. |
|1.4 Motion Tokens & Theme| Buat file `components/motion/tokens.ts` yang mengekspor durasi, easing, dan staging. Gunakan di POC. Buat `useReducedMotion` hook. | S | **Risiko:** duplikasi nilai. **Mitigasi:** konsolidasi dengan `globals.css`. | Token dan hook tersedia; test toggling reduced motion mematikan animasi. |
|1.5 Preloader Component| Implementasikan preloader cinematic simple. Integrasi dengan Zustand store `isPreloaderDone`. | S | **Risiko:** memblokir interaksi terlalu lama. **Mitigasi:** progress bar sinkron dengan asset load. | Preloader muncul dan hilang dengan animasi; state diatur. |

## Tahap 2 – Integrasi Scene System

| Langkah | Deskripsi Tugas | Kompleksitas | Risiko & Mitigasi | DoD |
|---|---|---|---|---|
|2.1 Scene Layout Structure| Refactor `app/[locale]/page.tsx` menjadi sequence of scenes sesuai blueprint (hero, metrics, alliances, services, timeline, case studies, FAQ/CTA). | M | **Risiko:** broken layout. **Mitigasi:** commit kecil, snapshot test. | Halaman home menjadi komposisi scenes; tampilan mirip Figma wireframe. |
|2.2 Implement Metrics & Alliances Scenes| Build `components/scrollytelling/metrics-scene.tsx` dan `alliances-scene.tsx` memakai counts, icons, peta. Gunakan counting animation. | M | **Risiko:** data tidak sinkron di dua bahasa. **Mitigasi:** injeksi data via props berdasarkan locale. | Scenes menampilkan metrik & network dengan animasi. |
|2.3 Services Teaser 3D Flip| Port flip card dari existing `ServicesTeaser` ke scene context; implement hover/scroll triggers via GSAP. | M | **Risiko:** performance drop di mobile. **Mitigasi:** fallback accordion di mobile; test with `prefersReducedMotion`. | Kartu berputar halus di desktop; accordion di mobile. |
|2.4 Journey Timeline & Case Studies Carousel| Integrasi timeline horizontal dan carousel dengan micro‑interaction. Gunakan lazy loading dan `IntersectionObserver`. | M | **Risiko:** horizontalscroll accessible. **Mitigasi:** tambahkan arrow navigation, keyboard support. | Scene timeline & carousel bekerja; keyboard navigation. |
|2.5 Sticky CTA & Footer| Implement sticky CTA overlay; unify CTA across scenes. Refactor footer to support new themes. | S | **Risiko:** CTA menutupi konten. **Mitigasi:** test responsive breakpoints. | CTA muncul sesuai trigger; menyesuaikan theme. |

## Tahap 3 – Route Transitions & Navigation

| Langkah | Deskripsi Tugas | Kompleksitas | Risiko & Mitigasi | DoD |
|---|---|---|---|---|
|3.1 Implement AnimatePresence| Tambahkan `AnimatePresence` di `app/layout.tsx` dan `motion.div` wrapper untuk halaman. Definisikan variants di `components/motion/route-variants.ts`. | S | **Risiko:** FOUC (flash). **Mitigasi:** atur initial false, definisikan exit baik. | Halaman transisi fade/slide; test manual. |
|3.2 Navigation Overlay & Progress Indicator| Buat overlay menu (hamburger) dengan framer-motion; progress indicator yang menunjukkan posisi scene. | M | **Risiko:** overlay blocking content. **Mitigasi:** test accessible escape (Esc key). | Menu overlay tampil; progress bar sinkron dengan scroll. |
|3.3 Smooth Scroll & Section Observer| Integrasikan Lenis untuk scroll yang smooth, non‑scroll‑jacking. Buat `useSectionObserver` hook untuk memantau section intersection dan update active state di navbar. | M | **Risiko:** library conflict with GSAP. **Mitigasi:** isolasi scroll container; test cross‑browser. | Scroll halus, scroll‑linked animation stabil; active link highlight benar. |

## Tahap 4 – Refactor Layanan & Halaman Lain

| Langkah | Deskripsi Tugas | Kompleksitas | Risiko & Mitigasi | DoD |
|---|---|---|---|---|
|4.1 Refactor Services Index| Terapkan desain cinematic ke halaman `/services`: grid cards animasi, filter by type, CTA. Pastikan konten dari `services-config.ts` tetap sama. | M | **Risiko:** SEO meta terhapus. **Mitigasi:** maintain `generateMetadata` per halaman. | Halaman layanan baru; slug still valid; meta OK. |
|4.2 Refactor Service Detail Pages| Ubah tampilan halaman `/services/[slug]` menjadi sectioned: hero mini, highlights, features list, CTA. Tambahkan micro‑animation. | M | **Risiko:** kehilangan konten detail. **Mitigasi:** mapping konten ke layout; cross-check table content mapping. | Semua poin fitur muncul; link CTA ke contact/quote. |
|4.3 About Page Cinematic| Desain ulang About dengan timeline perusahaan, values cards, metrics. Tambahkan parallax mini‑gallery. | M | **Risiko:** page weight. **Mitigasi:** compress gallery; load on scroll. | About page menampilkan narasi 1995→sekarang; values cards interaktif. |
|4.4 Contact & Tracking Forms| Integrasi React Hook Form, validasi, error states, dan animasi halus. Pastikan form accessible (labels, aria). | S | **Risiko:** spam. **Mitigasi:** reCAPTCHA & rate limiter. | Forms berfungsi; data dikirim; notifikasi sukses/error. |

## Tahap 5 – Optimasi, QA, dan Rilis

| Langkah | Deskripsi Tugas | Kompleksitas | Risiko & Mitigasi | DoD |
|---|---|---|---|---|
|5.1 Audit Core Web Vitals| Jalankan Lighthouse & WebPageTest untuk home dan layanan. Optimasi asset, compress video, tree‑shake dependensi, splitting code. | M | **Risiko:** LCP lambat karena video. **Mitigasi:** ubah poster image, shorten video. | Skor LCP ≤ 2.5 s, INP < 200 ms, CLS < 0.1【368592982622678†L411-L421】. |
|5.2 Accessibility Audit| Gunakan axe-core & manual testing. Pastikan ARIA, keyboard navigation, colour contrast, prefers reduced motion. | S | **Risiko:** oversight. **Mitigasi:** pair review; user testing. | Semua linting accessibility pass; manual test OK. |
|5.3 SEO & Schema Markup| Pasang meta tags (title, description, og:image), breadcrumbs JSON‑LD, and multi‑language hrefLang. Integrasikan Google Analytics & UTM tracking. | S | **Risiko:** meta duplication. **Mitigasi:** centralize SEO util. | Meta valid; test sharing on social; GA events working. |
|5.4 Beta Release & Feedback| Deploy ke domain staging (`utamaglobalindocargo-staging.vercel.app`) dengan feature flag `immersiveMode` on. Ajak stakeholder untuk testing. | S | **Risiko:** bug tersembunyi. **Mitigasi:** bug bash session. | Feedback dikumpulkan; bug dilaporkan & ditindaklanjuti. |
|5.5 Incremental Rollout| Gunakan feature flag untuk memperkenalkan redesign ke persentase traffic (e.g., 10%→50%→100%). Monitor analytics & error logs. | S | **Risiko:** traffic drop. **Mitigasi:** rollback ke versi lama via flag. | Redesign diluncurkan penuh; metrics menunjukkan peningkatan atau netral. |

## Migration Strategy

1. **Feature Flag:** Semua perubahan besar dibungkus oleh flag `immersiveMode` yang dapat dimatikan via environment variable. Versi lama tetap tersedia.
2. **Staging Domain:** Deploy iterasi ke subdomain staging untuk QA. Pastikan environment isolated.
3. **Incremental PR:** Pecah fitur ke pull request kecil; review & merge ke branch staging. Setelah stabil, merge ke main.
4. **Content Mapping Validation:** Gunakan tabel di `CONTENT_MAPPING_NO_LOSS.md` untuk memastikan setiap konten existing dipindahkan. Uji manual.
5. **Rollout Plan:** Release ke publik secara bertahap, monitor metrics, rollback jika diperlukan.

## Definition of Done (DoD)

* Komponen sesuai spesifikasi, teruji unit/integration; tsc pass, build pass.
* Semua konten existing tetap ada (divalidasi lewat mapping). Tidak ada broken link.
* Skor Core Web Vitals sesuai target【368592982622678†L411-L421】. Animasi menyesuaikan prefers-reduced-motion【559371432114617†L28-L39】. Tidak ada scroll‑jacking【410660868174195†L298-L312】.
* SEO & analitik berjalan; multi‑bahasa konsisten; form berfungsi.
* Dokumentasi (README, progress.md) diperbarui; ADR ditulis untuk keputusan utama.
* Stakeholder menandatangani acceptance checklist.

Dokumen ini merupakan panduan eksekusi utama. Pastikan setiap langkah tercatat di issue tracker dan diselesaikan sebelum melanjutkan tahap berikutnya.