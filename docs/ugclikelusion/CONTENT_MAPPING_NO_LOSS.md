# Content Mapping – Tidak Ada Kehilangan Konten

Dokumen ini memetakan setiap bagian konten yang ada pada situs UGC Logistics versi lama ke struktur baru yang bersifat cinematic. Tujuannya memastikan tidak ada konten penting yang terlewat selama redesign. Setiap entri mencatat halaman, bagian, lokasi baru dalam desain, dan catatan penting.

## Legenda Kolom

| Kolom | Penjelasan |
|---|---|
| **Halaman Asal** | URL atau nama halaman dari situs lama (`utamaglobalindocargo.vercel.app`). |
| **Section/Elemen** | Judul atau komponen konten yang ada di halaman tersebut. |
| **Isi Asal** | Ringkasan isi/copy penting (bahasa Indonesia/Inggris). |
| **Mapping ke Desain Baru** | Di mana konten tersebut ditempatkan dalam struktur baru (scene, component). |
| **Catatan** | Detail khusus (format, catatan perubahan copy, catatan SEO). |

## Home (`/`)

| Halaman Asal | Section/Elemen | Isi Asal | Mapping ke Desain Baru | Catatan |
|---|---|---|---|---|
| Home | Hero tag line & CTA | "Navigate your cargo with confidence", tagline berganti slide, CTA "Pelajari lebih lanjut" | `HeroCinematic` scene | Copy tetap, tagline rotator ditingkatkan; CTA scroll indicator mengarah ke scene berikut. |
| Home | Trust/Proof Bar | Logo sertifikasi (IATA, ISO 9001), badges. | Bagian "Trust & Proof" (terintegrasi dalam `MetricsScene`) | Tetap ditampilkan sebagai bar; animasi fade-in. |
| Home | Real Impact (Metrics) | Angka provinsi, jaringan cabang, pengiriman/bulan【47323647430710†L264-L344】 | `MetricsScene` | Copy dan angka tetap; animasi counting. |
| Home | Global Network | Deskripsi jaringan global & partner, logos alliance | `GlobalAlliancesScene` | Info & logos tidak berubah; peta/ilustrasi baru. |
| Home | Services Teaser | 6 kartu layanan dengan flip ke belakang menampilkan highlights | `ServicesTeaserScene` | Kartu flip di desktop, accordion di mobile; copy & fitur tetap. |
| Home | Structured Workflow | Langkah: Consultation, Quotation, Execution, Monitoring, Confirmation【47323647430710†L264-L344】 | `JourneyTimelineScene` | Timeline horizontal; label & deskripsi langkah tetap. |
| Home | Case Studies / Testimonials | Carousel testimoni klien | `CaseStudiesCarouselScene` | Konten testimoni tetap; visual dan motion ditingkatkan. |
| Home | FAQ | Pertanyaan umum (tentang pengiriman, biaya, layanan) | `FAQScene` | Soal & jawaban tetap; tampilan accordion digrafis. |
| Home | CTA to Contact | Tombol “Get Quote”, “Track Shipment” | `CTAScene` (sticky & inline) | CTA tetap; menambah analytic event. |
| Home | Footer | Link layanan, kontak, alamat kantor, social media | `Footer` component | Semua link dan alamat tetap; styling disesuaikan. |

## Services Index (`/services`)

| Halaman Asal | Section/Elemen | Isi Asal | Mapping ke Desain Baru | Catatan |
|---|---|---|---|---|
| Services | Daftar Layanan | 6 kartu service: Domestic Distribution, International Freight, Import & Customs, Blockspace & Charter, Warehousing & Fulfillment, Project Cargo & Heavy Duty【769587412969643†L16-L56】 | Halaman `services/index` baru dengan grid animasi & filter | Copy ringkasan tetap; menambah filter/segmen opsional. |
| Services | Process Steps | Consultation → Quotation → Execution → Monitoring → Confirmation【769587412969643†L16-L56】 | Diserap ke timeline global; tidak perlu diulang di index services | Link ke timeline scene. |
| Services | FAQ | Pertanyaan khusus layanan | Disatukan ke FAQ global (dengan anchor) | Pastikan tidak kehilangan QA. |
| Services | CTA | Get Quote, Contact | CTA inline & sticky | Menunjukkan service tertentu di query string. |

## Service Detail (`/services/[slug]`)

| Halaman Asal | Section/Elemen | Isi Asal | Mapping ke Desain Baru | Catatan |
|---|---|---|---|---|
| Service Detail | Hero mini | Nama layanan (e.g., Domestic Distribution), tagline, image | Hero section di page detail | Copy tetap; background image/illustration. |
| Service Detail | Description | Penjelasan panjang mengenai layanan【546497089465419†L16-L44】【347029424780888†L18-L35】【954993688688896†L18-L35】【550084958808851†L18-L36】【489684014209013†L18-L34】【236497021879927†L18-L36】 | Section “Overview” | Copy dipoles tipis; susunan bullet dipertahankan. |
| Service Detail | Features List | Bullet list keunggulan | Section “Features” | Disajikan dengan icons; copy tetap. |
| Service Detail | CTA | Get Quote, Contact | CTA sticky di bawah hero | Parameter `service=slug` untuk tracking. |
| Service Detail | Related Services | Kartu service lainnya | Section “Other Services” | Menampilkan 3 layanan lain. |

## Track (`/track`)

| Halaman Asal | Section/Elemen | Isi Asal | Mapping ke Desain Baru | Catatan |
|---|---|---|---|---|
| Track | Form Tracking | Field: Tracking Number (optional), guidance about contacting support【711437135464817†L16-L32】 | Halaman `track/page.tsx` baru dengan layout cinematic ringan | Form fields sama; form styled; menambah bantuan interaktif. |
| Track | Service Links | Link ke layanan terpopuler | Footer or CTA scene | Pastikan link tetap. |

## About (`/about`)

| Halaman Asal | Section/Elemen | Isi Asal | Mapping ke Desain Baru | Catatan |
|---|---|---|---|---|
| About | Sejarah & Perjalanan | Cerita perusahaan sejak 1995, milestone【144579995980057†L16-L79】 | Scene “Company Journey” dengan timeline vertical/horizontal | Narasi sama; menambah parallax gallery & values cards. |
| About | Nilai (Integrity, Reliability, Solutions, Partnership) | Value cards dengan icon & deskripsi【144579995980057†L16-L79】 | Section “Values” | Menambahkan animasi reveal; copy tetap. |
| About | Affiliations & Partner | Logo partner | Bagian “Global Alliances” (merge) | Duplicate removal; crosslink ke home. |
| About | CTA | Get Quote | CTA scene | Sama seperti CTA global. |

## Contact (`/contact`)

| Halaman Asal | Section/Elemen | Isi Asal | Mapping ke Desain Baru | Catatan |
|---|---|---|---|---|
| Contact | Form Quote | Fields: Full Name, Email, WhatsApp, Company Name, Service Type dropdown, Shipment Details【647328335416843†L16-L72】 | Halaman `contact/page.tsx` baru dengan cinematic hero & form | Fields tetap; validasi & animasi baru; integrasi React Hook Form & reCAPTCHA. |
| Contact | Head Office & Networks | Alamat, telp, WhatsApp, email, jam operasional, list kantor cabang【647328335416843†L16-L72】 | Section “Contact Info” di halaman contact & footer | Info tetap; diakses cepat via anchor di footer. |
| Contact | Social Links | icons to social media | Footer | Pastikan tetap. |

## Lain‑lain

| Halaman Asal | Section/Elemen | Isi Asal | Mapping ke Desain Baru | Catatan |
|---|---|---|---|---|
| 404 Terms/Privacy | Halaman privacy/terms 404【321006023346910†L0-L2】 | Tidak relevan | Buat halaman Terms & Privacy baru; konten standar. |
| Future Content | Blog/News | Tidak ada di versi lama | Module Blog terintegrasi; listing posts; dynamic route `/blog/[slug]` | Siapkan template; konten dapat ditambahkan di masa depan. |

Tabel ini berfungsi sebagai panduan QA untuk memastikan konten tidak hilang saat migrasi. Setiap entri harus dichecklist dalam acceptance test.