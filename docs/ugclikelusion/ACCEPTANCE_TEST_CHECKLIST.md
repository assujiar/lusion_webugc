# Acceptance Test Checklist – UGC Immersive Redesign

Gunakan daftar periksa ini untuk memverifikasi bahwa implementasi redesign memenuhi seluruh persyaratan fungsional, non‑fungsional, konten, dan aksesibilitas. Setiap poin harus diuji di desktop dan mobile dalam bahasa Indonesia dan Inggris.

## Konten & Struktur

1. **Konten Lengkap:** Setiap section dan copy dari situs lama ada di situs baru (divalidasi dengan tabel mapping). Tidak ada klaim bisnis yang hilang.
2. **Multi‑Bahasa:** Semua halaman tersedia dalam bahasa Indonesia dan Inggris dengan terjemahan yang benar; link `hreflang` berfungsi.
3. **Navigation:** Menu menampilkan seluruh halaman; progress indicator bekerja; anchor links lompat ke section dengan smooth scroll.
4. **URL konsisten:** Struktur slug untuk layanan (`/services/[slug]`) tetap; redirect 301 dari slug lama jika berubah.

## UX & Visual

5. **Hero Cinematic:** Video/gambar hero muncul cepat; tagline rotator; scroll indicator terlihat. Fallback gambar muncul ketika motion dimatikan.
6. **Scene Transition:** Perpindahan antar scene halus; tidak ada scroll‑jacking; user dapat scroll bebas dan keyboard navigasi.
7. **Micro‑interactions:** Hover & focus state ada di buttons, cards, links; ripple effect; tidak mengganggu input.
8. **Responsive Design:** Tata letak adaptif di berbagai resolusi (360 px, 768 px, 1024 px, 1440 px). Kartu flip berubah ke accordion di mobile.
9. **Theme Toggle:** Tema terang/gelap berfungsi; teks kontras; preferensi disimpan.

## Aksesibilitas

10. **Keyboard Navigation:** Semua komponen interaktif dapat diakses via keyboard (Tab, Enter, Space, Arrow). Fokus ring jelas.
11. **Screen Reader:** Heading hierarchy benar; landmark `nav`, `main`, `footer` ada; alt text pada gambar; aria attributes untuk accordions, carousels.
12. **Reduced Motion:** Saat `prefers-reduced-motion` aktif atau toggle off, animasi intens dimatikan; situs tetap berfungsi.
13. **Contrast & Font:** Kontras memenuhi WCAG AA; font dapat dibaca; ukuran minimal 14 px.

## Performa & SEO

14. **Core Web Vitals:** LCP ≤ 2.5 s, INP < 200 ms, CLS < 0.1【368592982622678†L411-L421】 di home dan halaman kritis; Verified via Lighthouse.
15. **Bundle Size:** JavaScript bundle < 150 KB per halaman; memuat cepat di koneksi 3G.
16. **SEO Metadata:** Title, description, canonical, og tags benar; structured data (Organization, FAQ, Breadcrumbs, Services) tervalidasi.
17. **Analytics & UTM:** Google Analytics 4 event tracking bekerja; UTM parameters diteruskan ke form submission.

## Form & Integrasi

18. **Quote Form:** Fields lengkap (Nama, Email, WhatsApp, Company, Service, Details); validasi; error & success message; reCAPTCHA jika ada.
19. **Track Shipment:** Form tracking bekerja (dummy API selama development); guidance text; error states.
20. **Contact Info:** Alamat, telepon, WhatsApp, email, jam operasional tampil di halaman contact dan footer; link dapat diklik.

## Deployment & CI/CD

21. **Build & Typecheck:** `npm run build` lulus tanpa error; `tsc` lulus; linting (eslint) lulus.
22. **CI Pipeline:** Pull request memiliki test & lint; preview deployment di Vercel.
23. **ADR & Docs:** ADR minimal 5; SSOT, blueprint, arsitektur, mapping, plan, komponen, performance/SEO, risiko tersedia di repo.
24. **Feature Flag:** Fitur immersive dapat dihidupkan/matikan via env variable; fallback ke versi lama tanpa crash.

Semua poin harus dicentang sebelum rilis ke produksi. Catat bukti (screenshots, log) untuk masing‑masing poin.