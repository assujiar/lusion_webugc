# SEO Optimization Plan (Actionable)

Fokus: ngebenerin fondasi SEO yang paling ngaruh untuk website logistics B2B, tanpa perlu redesign.

---

## 1) Target keyword cluster (ID)

Ini cluster yang realistis buat logistics B2B. Pilih 1–2 cluster utama per page, jangan semuanya ditumpuk.

### A. Intent: jasa / provider
- jasa cargo jakarta
- perusahaan logistik jakarta
- jasa freight forwarding indonesia
- jasa pengiriman barang perusahaan
- jasa ekspedisi b2b

### B. Intent: lane / rute
- forwarder china indonesia
- cargo jakarta surabaya
- pengiriman barang indonesia singapore
- ekspor impor indonesia

### C. Intent: mode / service
- sea freight indonesia
- air freight indonesia
- jasa trucking kontainer
- jasa gudang fulfillment
- customs clearance indonesia

### D. Intent: tools
- cek resi cargo
- lacak kiriman cargo
- minta penawaran cargo

---

## 2) Page mapping (keyword → halaman)

- **Home**: brand + jasa cargo/logistik + freight forwarding (broad)
- **Services hub**: jasa cargo + freight forwarding (commercial intent)
- **Service detail**: 1 mode/service per page (sea/air/warehousing/customs/domestic)
- **Tracking**: cek resi / lacak kiriman
- **Quote**: minta penawaran / request quote
- **Landing**: lane-specific atau intent-specific (CN–ID, cek ongkir B2B)

---

## 3) Metadata standard (Next.js App Router)

### Rules
- Title: 50–60 chars (boleh sedikit lebih kalau brand perlu)
- Description: 140–160 chars
- H1: 1 per page, match intent, bukan gimmick

### Implement (developer)
Cari file `generateMetadata` atau `metadata` di setiap route:
- `app/[locale]/page.tsx`
- `app/[locale]/services/page.tsx`
- `app/[locale]/tracking/page.tsx`
- `app/[locale]/about/page.tsx`
- `app/[locale]/contact/page.tsx`

Kalau repo pakai helper metadata, ikuti pattern-nya.

---

## 4) Internal linking (biar “seamless SEO”, bukan cuma konten)

Minimal rules:
- Home → Services hub (anchor: “Lihat semua layanan”)
- Services hub → Service detail (anchor: “Lihat detail”)
- Service detail → Quote (anchor: “Minta penawaran”)
- Tracking → Contact/WhatsApp (anchor: “Butuh bantuan?”)
- Landing pages → Services + Quote (2 link internal minimum)

Tambahkan **section “Related Services”** di bawah service detail (pakai existing card component).

---

## 5) Schema (tanpa ngarang data)

Wajib aman: **Organization** + **BreadcrumbList**. Opsional: **FAQPage** di landing/service detail.

### Organization (placeholder)
- Name: `[FILL: legal name]`
- URL: `[FILL: canonical domain]`
- Logo: `[FILL: absolute logo URL]`
- Address: `[FILL: address]`
- Telephone: `[FILL: phone]`

Developer: cek apakah repo sudah inject JSON-LD. Kalau belum, jangan nambah library berat—cukup `script type="application/ld+json"` di layout.

---

## 6) Content hygiene

- Hapus klaim yang nggak bisa dibuktikan (mis. “150+ negara”, “ISO 9001”, “98% on-time”) sampai ada sumber. Ganti `[FILL: ...]`.
- Konsisten bilingual: struktur section sama, isi boleh adaptif.
- Jangan keyword stuffing. 1 page = 1 intent.

---

## 7) Quick wins (yang biasanya langsung kebaca impact-nya)

1) Per page: title/description/H1 rapih.
2) Landing CN–ID + “cek ongkir B2B” live.
3) FAQ schema di landing pages.
4) Internal linking rapi.
5) Konten services detail tidak “thin content” (min. 600–900 kata, tapi tetap enak dibaca).
