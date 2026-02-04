# Checklist Content Gap (buat audit cepat di repo)

Gunakan checklist ini untuk memastikan tidak ada halaman yang "setengah jadi".

## 1) Deteksi halaman yang kontennya belum lengkap

Cari indikasi berikut di codebase:
- string seperti: `TODO`, `TBD`, `coming soon`, `lorem`, `placeholder`
- section yang judulnya ada tapi body kosong
- CTA yang mengarah ke route 404
- meta title/description generik atau sama persis antar halaman

Command yang disarankan:
- `rg -n "TODO|TBD|coming soon|lorem|placeholder"`
- `rg -n "Coming Soon|Under Construction"`
- `rg -n "meta.*title|meta.*description|generateMetadata"`

## 2) Minimum content per page (do not skip)

**Home**
- H1 jelas + subheadline (bukan slogan generik)
- 3–5 value props (tanpa klaim angka)
- Services overview + CTA ke quote
- Industries served
- Process / how it works
- FAQ (3–6 Q)
- Final CTA

**Services hub**
- Intro (apa yang user dapat)
- Daftar layanan (cards) + CTA
- "How to start" (brief → quote → execution)

**Service detail page**
- H1 + lead paragraph
- What’s included (bullet)
- Ideal for (3 persona)
- Required info (form helper)
- FAQ khusus layanan
- CTA request quote

**Tracking**
- Instruksi input
- Empty state + validation + error state
- CTA fallback (whatsapp / contact)

**Quote**
- Form fields + helper text
- Validation + success message
- Privacy/consent microcopy

**About**
- Story singkat (tanpa angka)
- Differentiators (proses, kontrol, komunikasi)
- Compliance placeholders

**Contact**
- CTA jelas
- Form microcopy lengkap
- Info kantor + `[FILL]`

## 3) Bilingual parity

- Semua section harus ada versi ID & EN.
- CTA label konsisten.
- Jangan ada page yang EN lengkap tapi ID kosong (atau kebalikannya).

## 4) SEO minimum

- Setiap page: title + description unik.
- Canonical (kalau sudah ada pattern).
- OG image minimal default.
- Internal linking antar services dan landing.
