# Blueprint Experience Patterns

Dokumen ini menganalisis pola pengalaman (experience patterns) dari situs referensi Lusion, kemudian mengekstrak pola netral yang dapat diimplementasikan di UGC Logistics tanpa melanggar hak cipta. Pola ini mencakup grammar motion, sistem scene, navigasi, pipeline asset, dan transisi state. Semua pola harus diterapkan dengan memperhatikan performa, aksesibilitas, dan brand identity UGC.

## 1. Motion Grammar

Motion grammar merupakan aturan mikro yang mengendalikan bagaimana elemen bergerak dan muncul. Berikut komponen utamanya:

### 1.1 Cinematic Reveal

* **Reveal‑Up:** Elemen muncul dari bawah ke posisi final dengan easing `ease-out` dan durasi 0.6–1.2 s. Digunakan untuk heading, angka besar, CTA.
* **Reveal‑Scale:** Elemen muncul dengan scale dari 0.9→1; untuk gambar, video, atau blok CTA.
* **Staggered Sequence:** Anak‑anak element direveal berurutan dengan delay tetap (`stagger-step`). Hal ini menciptakan ritme (pacing) yang menuntun perhatian.

### 1.2 Depth & Parallax

* **Foreground vs Background:** Gunakan transform translateY atau translateZ untuk lapisan berbeda. Elemen latar bergerak lebih lambat dari elemen depan (parallax-slow vs parallax-fast) untuk memberikan kedalaman.
* **Blob Cluster:** Animated gradient blobs (primary, accent, secondary) bergerak perlahan di latar. Pilihan warna diambil dari palet brand; amplitudo gerakan kecil. Fallback: gambar statis di perangkat low‑end.
* **Heat‑Haze & Noise:** Lapisan heat haze menambahkan tekstur halus (strip bergerak) di latar; noise overlay menambahkan grain industrial. Semua ini dimatikan bila `prefers‑reduced‑motion`【559371432114617†L28-L39】.

### 1.3 Micro‑interactions

* **Cursor & Hover Effects:** Tombol dan kartu memberikan respons melalui transform (translateX 1–2 px), glows, atau fluid underline. Pastikan transisi ≤ 0.3 s. Hindari efek yang membuat pengguna pusing.
* **Ripple & Glow on Buttons:** Buttons memiliki ripple effect saat ditekan dan glow subtle pada tema gelap. Nonaktifkan ripple untuk pengguna yang memilih reduced motion.
* **Magnetic Hover (opsional):** Elemen bergerak sedikit ke arah kursor. Gunakan hanya untuk interactive showcase (mis. case studies) dan jangan ganggu usability.

### 1.4 Preloading & Skeleton

* **Preloader Cinematic:** Tampilkan logo UGC dengan garis animasi dan progress bar selama assets dimuat (durasi 2 s). Baris preloader hilang dengan fade‑out saat halaman siap.
* **Skeleton & Placeholders:** Untuk gambar/video yang di‑lazy load, gunakan skeleton shimmer atau blur placeholder. Gunakan varian “skeleton playful” dengan blob animasi untuk layanan list.

## 2. Scene / Section System

Halaman Home di Lusion dibagi menjadi **section‑as‑scene** yang masing‑masing memiliki mood dan transisi. Pada UGC:

1. **Hero Scene:** Video/gambar sinematik dengan tagline animasi. Fitur: rotating tagline (rotator) dan CTA scroll indicator. Pengguna scroll; video bergerak minimal (parallax atau zoom subtle). Fallback: gambar hero + overlay.
2. **Trust & Metrics Scene:** Deretan sertifikasi (ISO 9001, IATA) dan angka kinerja (jumlah proyek, provinsi, pengiriman per bulan). Animasi: angka counting up, icons fade‑in. Background: grid morph subtle.
3. **Global Alliances Scene:** Peta/ilustrasi world network. Animasi: rings/lines muncul, logos fade in. Terdapat mini‑globe optional (Three.js). Fallback: static image.
4. **Services Teaser Scene:** Kartu flip 3D yang menampilkan summary layanan. Hover/scroll men trigger flip; di mobile, gunakan accordion.
5. **Journey Timeline Scene:** Timeline horizontal dengan heat‑haze effect, dust particles, dan steps (Consultation, Quotation, Execution, Monitoring, Confirmation). Scroll atau drag horizontally; progress line indicates step.
6. **Case Studies Carousel Scene:** Carousel 3D yang menampung case study; tilting card effect dan navigation arrows. Scenes ini harus memiliki fallback slider tanpa 3D.
7. **FAQ & CTA Scene:** Accordion FAQ; CTACinematic section dengan parallax background and glowing gradient orbs. CTA section menampilkan trust badges (ISO 9001, IATA, 24/7 Support).

Setiap scene dihubungkan oleh **scroll‑driven transitions** dengan “threshold triggers” (offset) untuk memulai animasi saat scene masuk viewport. Hindari abrupt jump; gunakan `section-alt` backgrounds untuk memisahkan secara visual.

## 3. Navigation Model

* **Top Navbar:** Sticky navbar dengan transparansi (Frosted glass) dan perubahan warna saat scroll melewati threshold. Menampilkan logo, links (Home, Services, About, Track, Contact), dan language toggle. On mobile, gunakan hamburger menu animasi.
* **Section Indicator:** Untuk halaman Home, tampilkan vertical progress bar/indicator di sisi kiri atau bottom yang menandakan posisi scene. Juga bisa ada label nama section. Klik item indicator melompat ke section terkait.
* **Keyboard & Accessible Navigation:** Semua navigasi dapat diakses via Tab/Shift+Tab. Pastikan `aria-label` dan `role` untuk toggles. Scroll‑jacking dihindari; library smooth scroll (Lenis) hanya memperhalus scroll tanpa mengubah arah atau kecepatan default【410660868174195†L298-L312】.

## 4. Asset Pipeline

* **Media Types:** Hero video (MP4, web-optimized), image sequences (for subtle loops), WebGL canvas (Three.js) optional. Gunakan `next/image` untuk gambar: gunakan responsive sizes dan blur placeholders. Video harus disediakan dalam beberapa resolusi; fallback ke poster image jika mobile atau `prefers-reduced-motion`.
* **Compression & Encoding:** Video dikompres dengan H.265/AV1 (fallback H.264) dan ukuran <2 MB. Gambar PNG/JPG/WebP dikompres; P3 colour disabled. Use `tinify` or similar pipeline. Preload LCP asset (hero image/video). Use HTTP/2 & Vercel CDN.
* **Preloading & Lazy Loading:** Use `<link rel="preload">` for hero video/image and fonts (Lufga). Components outside viewport lazy loaded via dynamic import. Preload critical CSS; use `priority` in `next/image`.
* **Caching & CDN:** Host media assets on Vercel Edge and set caching headers with long max‑age. Use `Cache-Control: immutable` for versioned assets.

## 5. State & Routing Transitions

* **Global UI Store:** Gunakan Zustand untuk menyimpan state global: theme, prefersReducedMotion, exploration mode, current section index. Provide hooks `useUIStore`, `useShouldEnhance` (sudah ada). Extend store untuk progress indicator & language.
* **Route Transitions:** Gunakan `next/router` events dan `framer-motion` `AnimatePresence` untuk transisi antar halaman. Gunakan layer transition (div full screen) yang crossfades between pages. Preload target page via `next/link` prefetch.
* **Scroll Management:** Gunakan `@studio-freight/lenis` untuk smooth scroll yang tidak merubah kecepatan default (disable scroll‑jacking). Pastikan fallback to native scroll if script fails.
* **Reduced Motion Handling:** `useShouldEnhance` harus memeriksa `prefers‑reduced‑motion` dan device capability. Seluruh animasi (GSAP/Framer) conditional.

## 6. Additional Patterns

* **Exploration Mode (Optional):** Seperti Lusion, mode interaktif di mana menu terbuka secara dramatis. UGC dapat memakai mode ini untuk menampilkan “Our Networks” di peta: tombol memicu overlay peta; item menu “scattered” kemudian diatur di posisi acak menggunakan `exploration-mode` CSS. Pastikan menonaktifkan mode ini pada mobile.
* **3D/Three.js Scenes (Optional):** Peta globe interaktif atau logistic icons dapat dihadirkan via `@react-three/fiber`. Pastikan fallback 2D image; degrade gracefully.
* **Audio Cues (Optional):** Lusion memiliki audio. Untuk UGC, audio tidak wajib dan disarankan off by default; pengguna dapat mengaktifkan suara ambient di hero CTA.

## 7. Fallback Matrix

| Device/Preference | Experience |
|---|---|
| **Desktop/High‑end** | Full immersive: hero video, parallax, animated blobs, 3D optional. Smooth scroll via Lenis. |
| **Mobile/Low‑end** | Use static hero image or compressed video; disable heavy blur and reduce blob sizes; hide 3D; only essential animations. |
| **prefers‑reduced‑motion: reduce** | Semua animasi (GSAP/Framer) nonaktif; video tidak autoplay; parallax dan blob animations dihentikan【559371432114617†L28-L39】. |
| **No WebGL (older browsers)** | Fallback 2D images; disable Three.js. |

Blueprint ini menjadi referensi untuk implementasi. Detail lebih lanjut disediakan dalam dokumen arsitektur dan spesifikasi komponen.
