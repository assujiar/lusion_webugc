# ADR 0005 – Aksesibilitas & Fallback Strategy

**Status:** Disetujui, 2026‑02‑06

## Konteks

Pengalaman sinematik harus tetap dapat dinikmati oleh semua pengguna, termasuk mereka yang memiliki sensitivitas terhadap gerakan, menggunakan perangkat low‑end, atau teknologi bantu. Lusion menggunakan animasi intens; kita harus memastikan compliance dengan WCAG dan pedoman aksesibilitas lainnya.

## Keputusan

1. **Prefers Reduced Motion:** Gunakan media query `prefers-reduced-motion` pada CSS dan hook `useReducedMotion` di React untuk mendeteksi preferensi pengguna. Jika aktif, matikan animasi non‑esensial (parallax, heat-haze, 3D) dan ganti dengan fade sederhana【559371432114617†L28-L39】.
2. **No Scroll‑Jacking:** Hindari library atau teknik yang merubah momentum scroll atau memaksa scroll berhenti【410660868174195†L298-L312】. Pengguna harus selalu dapat scroll bebas, menggunakan keyboard atau assistive device.
3. **Fallback Media:** Sediakan fallback statis untuk video, 3D, dan animasi; mis. hero video diganti poster image; globe diganti peta statis. 
4. **Keyboard & Screen Reader Support:** Semua komponen interaktif (carousel, timeline, menu) dapat dikendalikan via keyboard. Berikan `aria-label`, `aria-controls`, `aria-live` pada komponen sesuai kebutuhan.
5. **Dual Theme:** Implementasikan tema terang & gelap dengan token di `globals.css`; theme default mengikuti `prefers-color-scheme`; user dapat mengganti manual. Simpan preferensi di `localStorage`.
6. **Contrast & Font Legibility:** Pastikan kontras minimum 4.5:1. Gunakan font utama Lufga; sediakan fallback system font.

## Alasan

* WCAG 2.1 mensyaratkan menyediakan alternatif dan menghindari animasi yang dapat menyebabkan masalah vestibular【559371432114617†L28-L39】.
* Scroll-jacking dapat menghambat navigasi, terutama bagi pengguna screen reader【410660868174195†L298-L312】.
* Fallback memastikan bahwa konten tetap bisa diakses di perangkat lama atau koneksi lambat.

## Konsekuensi

* Implementasi memerlukan kondisi cabang di banyak komponen; menambah kompleksitas.
* Fallback assets (gambar) harus disiapkan dan dikompress.
* Perlu testing manual dengan screen reader, keyboard, high contrast mode.

## Catatan

Keputusan ini mewajibkan tim QA untuk menambahkan test accesibility di pipeline. Document update harus mencatat setiap kali ada pengecualian.