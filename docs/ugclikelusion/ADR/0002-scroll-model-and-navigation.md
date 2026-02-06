# ADR 0002 – Model Scroll & Navigasi

**Status:** Disetujui, 2026‑02‑06

## Konteks

Situs rujukan Lusion menggunakan scroll‑driven narrative di mana setiap section merupakan scene yang menampilkan animasi berbeda. Kita perlu menentukan apakah UGC menggunakan scroll jacking (menangkap scroll dan mengganti pergerakan) atau natural scrolling. 

## Keputusan

1. Gunakan model **Section‑as‑Scene** untuk halaman Home: konten dibagi menjadi beberapa scene (hero, metrics, alliances, services, timeline, case studies, FAQ & CTA). Scroll user mengontrol progres animasi scene, tetapi **tidak** memodifikasi momentum natural. Tidak ada scroll‑jacking.
2. Setiap scene memiliki tinggi minimal satu viewport; animasi diikat ke progress scroll (0–1) menggunakan GSAP ScrollTrigger atau Framer Motion `useScroll`. 
3. Navigasi global menggunakan progress indicator dan menu overlay. Pengguna dapat mengklik menu untuk melompat ke section (smooth scroll) atau ke halaman lain.  
4. Di mobile dan prefers‑reduced‑motion, animasi scroll minimal; scene berubah sebagai blok biasa; scroll behaviour standar.

## Alasan

* WCAG & Webflow guidelines melarang scroll‑jacking yang mengubah ekspektasi pengguna【410660868174195†L298-L312】. Ini penting untuk aksesibilitas.
* Section‑as‑Scene memperbolehkan narasi terstruktur seperti Lusion namun tetap adaptif; setiap scene memiliki ID anchor agar bisa dinavigasi.
* Menyediakan progress indicator meningkatkan orientasi pengguna dalam pengalaman scrollytelling.

## Konsekuensi

* Implementasi scroll‑driven animasi membutuhkan hook dan observasi scroll; membutuhkan testing cross‑browser.
* Pengelolaan state aktif (active section) diperlukan untuk highlight nav; diimplementasikan via Zustand.
* Perlu fallback di mobile/assistive tech; harus membangun layout simpler.

## Catatan

Keputusan ini selaras dengan prinsip performa, aksesibilitas, dan narasi. Tidak menutup kemungkinan scene di halaman lain (misal About) menggunakan model berbeda.