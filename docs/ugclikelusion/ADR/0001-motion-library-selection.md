# ADR 0001 – Pemilihan Library Motion

**Status:** Disetujui, 2026‑02‑06

## Konteks

Desain baru UGC membutuhkan animasi rich: transisi halaman, scroll‑driven reveal, micro‑interaction, dan potensi integrasi 3D. Ada beberapa library populer: **Framer Motion**, **GSAP**, **React Spring**, dan **anime.js**. Kita perlu memilih library yang cocok dengan Next.js App Router, memiliki API yang ekspresif, mendukung SSR, dan mudah dioptimasi.

## Keputusan

1. Gunakan **Framer Motion** sebagai library utama untuk animasi deklaratif, transisi route, dan micro‑interaction. Library ini memiliki API variant yang mudah dibaca, integrasi dengan `AnimatePresence` untuk page transitions, serta dukungan hook `useReducedMotion`.
2. Gunakan **GSAP** sebagai pelengkap untuk animasi scroll‑driven yang kompleks seperti parallax multi‑element, timeline yang sinkron, dan integrasi ScrollTrigger. GSAP lebih fleksibel dalam mengontrol timeline dibanding Framer untuk kasus tertentu.
3. Gunakan **Lenis** (atau library sejenis) untuk memberikan efek smooth scrolling tanpa scroll‑jacking; mematikan di perangkat low‑end.
4. Pertimbangkan **React Spring** hanya untuk micro‑interaction berbasis physics jika diperlukan; tetapi bukan default.

## Alasan

* Framer Motion didesain untuk React; mendukung SSR; memiliki komunitas besar dan dokumentasi lengkap.
* GSAP menawarkan timeline & ScrollTrigger yang sangat fleksibel; cocok untuk scene cinematic.
* Kombinasi keduanya memberikan keseimbangan: Framer untuk component-level, GSAP untuk global timeline.
* Library lain (anime.js) tidak menyediakan integrasi React, sehingga memerlukan wrapper custom.

## Konsekuensi

* Perlu manajemen koordinasi antara Framer dan GSAP; harus memastikan tidak ada konflik requestAnimationFrame.
* Bundle size meningkat (~50 KB untuk GSAP); harus dipanggil secara dynamic import.
* Developer harus menguasai dua API; dokumentasi internal diperlukan.

## Catatan

Keputusan ini dapat dievaluasi kembali jika library lain menawarkan keuntungan signifikan atau performa tidak memenuhi target. Catatan integrasi dan penggunaan harus dimasukkan dalam dokumentasi teknik.