# Panduan Implementasi Konten & Copywriting (ID/EN)

Fokus dokumen ini: **mengisi konten + microcopy + SEO** untuk semua page yang belum lengkap, **tanpa redesign**. Target output: user bisa copy‑paste, dan developer bisa implement cepat.

---

## 0) Aturan main (wajib)

1) **Dilarang mengarang fakta.**
   - Tidak boleh bikin angka (tahun berdiri, jumlah cabang, jumlah klien, SLA, coverage negara, “on‑time rate”).
   - Kalau data belum ada: pakai placeholder yang jelas, misalnya: **`[FILL: ...]`**.

2) **Bilingual harus simetris.**
   - Struktur section sama (urutan boleh sedikit beda kalau memang butuh flow bahasa), tapi jangan sampai ID lengkap, EN kosong.

3) **Konten = data, UI = render.**
   - Jangan hardcode paragraf panjang di komponen.
   - Konten panjang disimpan di sumber konten (i18n JSON atau TS object), komponen cuma memanggil key.

4) **SEO itu bukan slogan.**
   - “Trusted partner / logistics solution” dipakai buat positioning.
   - SEO pakai keyword intent: *jasa cargo, ekspedisi, forwarder, customs clearance, pengiriman impor, tarif cargo*, dll.

---

## 1) Audit cepat: identifikasi page yang perlu diisi

Di repo Next.js, biasanya page ada di:
- `app/...` (App Router) atau
- `src/app/...` (App Router) atau
- `pages/...` (Pages Router)

Langkah paling cepat:

1) Cari daftar route:
- `ls app` atau `ls src/app`
- kalau pakai locale segment: cari folder `[locale]`, `id`, `en`, atau `/(locale)`.

2) Deteksi konten “kosong / generik / placeholder”:
- jalankan `rg -n "Lorem|Coming soon|TBD|Placeholder|\[FILL:" -S .`
- cari heading yang generik: `rg -n "Trusted Logistics|Our Services|About Us|Contact" -S app src/app pages`

3) Buat **page inventory**:
- Home
- Services hub
- Services detail (kalau ada)
- Tracking
- Request Quote (kalau ada page/modal)
- About
- Contact
- Landing pages SEO (opsional, bisa ditambah)

Dokumen konten siap pakai ada di: `docs/03-Web-Copywriting-Content-ID-EN.md`.

---

## 2) Pilih & rapikan sumber konten (tanpa ubah desain)

Sebelum menambah konten, tentukan mekanisme bilingual yang sudah dipakai di repo. Jangan sok ganti approach kalau sudah ada.

### A. Kalau repo sudah pakai i18n (paling mungkin)
Deteksi cepat:
- `package.json` ada `next-intl`, `next-i18next`, atau folder `messages/`.
- Ada file `i18n.ts`, `middleware.ts`, `next.config.*` yang menyebut locales.

**Standar aman:**
- `messages/id.json`
- `messages/en.json`

Struktur key yang rapi (disarankan):
- `nav.*`
- `common.*`
- `home.*`
- `services.*`
- `serviceDetail.*`
- `tracking.*`
- `quote.*`
- `about.*`
- `contact.*`
- `seo.*`

### B. Kalau repo belum punya i18n, tapi sudah ada /id dan /en
Biasanya konten duplikasi di dua file page.

**Solusi minimal (tanpa refactor besar):**
- Buat `src/content/copy/id.ts` dan `src/content/copy/en.ts` (atau folder sejenis)
- Export object yang berisi semua string.
- Page file cukup import object sesuai locale segment.

---

## 3) Format implementasi konten (biar developer nggak bingung)

Gunakan pola ini:

- **Section content** = object
- **List** = array (service cards, FAQ, industries)
- **Microcopy** = group sendiri (form label, helper text, error text, empty state)

Contoh (i18n JSON):

- `home.hero.titleLine1`
- `home.hero.titleLine2`
- `home.hero.subtitle`
- `home.hero.ctaPrimary`
- `home.hero.ctaSecondary`

FAQ:
- `home.faq.items[0].q`
- `home.faq.items[0].a`

Form:
- `contact.form.fields.fullName.label`
- `contact.form.fields.fullName.placeholder`
- `contact.form.errors.required`

---

## 4) SEO implementasi (tanpa ganti layout)

### Metadata per page
Di App Router, idealnya ada `generateMetadata()` atau export `metadata` di file page/layout.

Praktik aman:
- Home: title brand + keyword intent
- Services: target keyword “jasa cargo / freight forwarding / ekspedisi”
- Tracking: “cek resi cargo / lacak kiriman”
- Quote: “minta penawaran cargo / request quote”

Masukkan meta title/description dari dokumen konten.

### Sitemap & robots
Kalau sudah ada `app/sitemap.ts` dan `app/robots.ts`, tambahkan route yang baru dibuat (mis. landing pages). Kalau belum ada, jangan dipaksa—cukup metadata per page dulu.

---

## 5) Urutan kerja implementasi (recommended)

1) **Inventory route + konten kosong**
2) Tentukan **source konten** (messages JSON atau TS object)
3) Implement konten:
   - Home
   - Services hub
   - Tracking + Quote
   - About + Contact
4) Tambah/benahi metadata page
5) QA:
   - cek bilingual parity
   - cek tidak ada klaim angka tanpa sumber
6) Run:
   - `tsc --noEmit` atau script typecheck
   - `next build` (via package manager di repo)
7) Commit per milestone (lihat superprompt Claude)

---

## 6) Definition of Done (konten)

- Semua page utama punya copy **lengkap** (headline, subheadline, body, CTA, microcopy).
- Semua copy ada versi **ID & EN**.
- Tidak ada klaim faktual tanpa sumber: semua diganti `[FILL: ...]`.
- Tidak ada `Lorem/Coming soon/TBD` yang tersisa.
- Typecheck dan build lolos.

