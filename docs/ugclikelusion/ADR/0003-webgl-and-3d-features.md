# ADR 0003 – Penggunaan WebGL & 3D

**Status:** Disetujui, 2026‑02‑06

## Konteks

Lusion menampilkan objek 3D (teks, globe). Integrasi WebGL (Three.js) bisa memperkaya pengalaman, namun menambah berat dan kompleksitas. Harus diputuskan apakah UGC perlu 3D, dan bagaimana implementasi serta fallback-nya.

## Keputusan

1. **3D bersifat opsional**: Hanya implementasi pada scene yang benar‑benar membutuhkan depth (misal Global Alliances menampilkan globe) dan hanya untuk perangkat yang mendukung.
2. Gunakan **@react-three/fiber** dan **drei** untuk integrasi React + Three.js. Komponen 3D ditempatkan di `components/three/`.
3. Jika `WEBGL` tidak didukung atau `prefers-reduced-motion` aktif, fallback ke ilustrasi statis (SVG/PNG) atau peta 2D.
4. Textures dan model harus disederhanakan; gunakan low‑poly, compress textures; total ukuran < 10 MB.

## Alasan

* 3D dapat memperkuat storytelling (misal globe menunjukkan jaringan global) dan memberikan depth visual.
* Tidak semua perangkat mampu; fallback statis memastikan aksesibilitas dan performa.
* @react-three/fiber menyederhanakan integrasi; library lain (babylon.js) akan menambah overhead.

## Konsekuensi

* Developer perlu memahami React Three Fiber; menambah waktu pengembangan.
* Perlu definisi fallback logic; menambah cabang kode.
* Ukuran bundle sedikit meningkat; 3D harus dimuat secara lazy.

## Catatan

Keputusan ini dievaluasi per scene. Jika 3D tidak memberikan value signifikan, cukup gunakan ilustrasi statis.