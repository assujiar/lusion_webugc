-- ============================================================================
-- PHASE 6 & 7: Articles (Resources/Insights) and Route Catalog Tables
-- ============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- ARTICLES TABLE (Phase 6: Resources/Insights)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(255) NOT NULL UNIQUE,

  -- Multilingual content
  title_en VARCHAR(500) NOT NULL,
  title_id VARCHAR(500) NOT NULL,
  excerpt_en TEXT,
  excerpt_id TEXT,
  content_en TEXT NOT NULL,
  content_id TEXT NOT NULL,

  -- Media
  cover_image_url TEXT,
  cover_image_alt VARCHAR(255),

  -- Categorization
  category VARCHAR(100) NOT NULL DEFAULT 'general',
  tags TEXT[] DEFAULT '{}',

  -- SEO
  meta_title_en VARCHAR(255),
  meta_title_id VARCHAR(255),
  meta_description_en TEXT,
  meta_description_id TEXT,
  keywords TEXT[] DEFAULT '{}',

  -- Publishing
  status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  featured BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ,

  -- Author
  author_name VARCHAR(255) NOT NULL DEFAULT 'UGC Team',
  author_role VARCHAR(255) DEFAULT 'Content Team',
  author_avatar_url TEXT,

  -- Stats
  read_time_minutes INT DEFAULT 5,
  view_count INT DEFAULT 0,

  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- ARTICLE CATEGORIES TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.article_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(100) NOT NULL UNIQUE,
  name_en VARCHAR(255) NOT NULL,
  name_id VARCHAR(255) NOT NULL,
  description_en TEXT,
  description_id TEXT,
  color VARCHAR(20) DEFAULT '#FF4600',
  icon VARCHAR(50) DEFAULT 'FileText',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- ROUTE CATALOG TABLE (Phase 7: Interactive Route Explorer)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.route_catalog (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(500) NOT NULL UNIQUE,

  -- Route details
  service_type VARCHAR(100) NOT NULL CHECK (service_type IN ('international', 'domestic', 'project', 'warehouse')),
  origin_city VARCHAR(255) NOT NULL,
  origin_country VARCHAR(100) NOT NULL DEFAULT 'Indonesia',
  origin_code VARCHAR(10),
  destination_city VARCHAR(255) NOT NULL,
  destination_country VARCHAR(100) NOT NULL,
  destination_code VARCHAR(10),

  -- Coordinates for map
  origin_lat DECIMAL(10, 7),
  origin_lng DECIMAL(10, 7),
  destination_lat DECIMAL(10, 7),
  destination_lng DECIMAL(10, 7),

  -- Route metadata
  distance_km INT,
  avg_transit_days_min INT,
  avg_transit_days_max INT,
  avg_cost_min DECIMAL(15, 2),
  avg_cost_max DECIMAL(15, 2),
  currency VARCHAR(10) DEFAULT 'IDR',

  -- Demand and rating
  demand_score INT DEFAULT 50 CHECK (demand_score BETWEEN 0 AND 100),
  reliability_score INT DEFAULT 80 CHECK (reliability_score BETWEEN 0 AND 100),

  -- Content
  title_en VARCHAR(500),
  title_id VARCHAR(500),
  description_en TEXT,
  description_id TEXT,
  notes_en TEXT,
  notes_id TEXT,

  -- Media
  image_url TEXT,

  -- SEO
  meta_title_en VARCHAR(255),
  meta_title_id VARCHAR(255),
  meta_description_en TEXT,
  meta_description_id TEXT,
  keywords TEXT[] DEFAULT '{}',

  -- Status
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'seasonal')),
  featured BOOLEAN DEFAULT FALSE,

  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- INDEXES
-- ============================================================================

-- Articles indexes
CREATE INDEX IF NOT EXISTS idx_articles_slug ON public.articles(slug);
CREATE INDEX IF NOT EXISTS idx_articles_status ON public.articles(status);
CREATE INDEX IF NOT EXISTS idx_articles_category ON public.articles(category);
CREATE INDEX IF NOT EXISTS idx_articles_featured ON public.articles(featured);
CREATE INDEX IF NOT EXISTS idx_articles_published_at ON public.articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_tags ON public.articles USING GIN(tags);

-- Route catalog indexes
CREATE INDEX IF NOT EXISTS idx_routes_slug ON public.route_catalog(slug);
CREATE INDEX IF NOT EXISTS idx_routes_service_type ON public.route_catalog(service_type);
CREATE INDEX IF NOT EXISTS idx_routes_origin ON public.route_catalog(origin_city, origin_country);
CREATE INDEX IF NOT EXISTS idx_routes_destination ON public.route_catalog(destination_city, destination_country);
CREATE INDEX IF NOT EXISTS idx_routes_demand ON public.route_catalog(demand_score DESC);
CREATE INDEX IF NOT EXISTS idx_routes_featured ON public.route_catalog(featured);
CREATE INDEX IF NOT EXISTS idx_routes_status ON public.route_catalog(status);

-- ============================================================================
-- ROW LEVEL SECURITY
-- ============================================================================

ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.route_catalog ENABLE ROW LEVEL SECURITY;

-- Allow public read for published articles
CREATE POLICY "Allow public read for published articles" ON public.articles
  FOR SELECT USING (status = 'published');

-- Allow public read for categories
CREATE POLICY "Allow public read for categories" ON public.article_categories
  FOR SELECT USING (true);

-- Allow public read for active routes
CREATE POLICY "Allow public read for active routes" ON public.route_catalog
  FOR SELECT USING (status = 'active');

-- ============================================================================
-- SEED DEFAULT CATEGORIES
-- ============================================================================
INSERT INTO public.article_categories (slug, name_en, name_id, description_en, description_id, color, icon, sort_order) VALUES
  ('project-cargo', 'Project Cargo', 'Kargo Proyek', 'Heavy equipment and oversized cargo logistics', 'Logistik alat berat dan kargo berukuran besar', '#FF4600', 'Truck', 1),
  ('customs', 'Customs & Regulations', 'Kepabeanan & Regulasi', 'Import/export compliance and customs procedures', 'Kepatuhan impor/ekspor dan prosedur kepabeanan', '#FF9F1C', 'Shield', 2),
  ('b3-hazmat', 'B3/Hazmat', 'B3/Hazmat', 'Dangerous goods and hazardous materials handling', 'Penanganan barang berbahaya dan beracun', '#E63946', 'AlertTriangle', 3),
  ('medical', 'Medical Logistics', 'Logistik Medis', 'Healthcare and pharmaceutical supply chain', 'Rantai pasokan kesehatan dan farmasi', '#2A9D8F', 'Heart', 4),
  ('warehouse', 'Warehousing', 'Pergudangan', 'Storage and fulfillment solutions', 'Solusi penyimpanan dan fulfillment', '#264653', 'Warehouse', 5),
  ('industry-news', 'Industry News', 'Berita Industri', 'Latest updates in logistics industry', 'Pembaruan terkini di industri logistik', '#6C757D', 'Newspaper', 6)
ON CONFLICT (slug) DO NOTHING;

-- ============================================================================
-- SEED SAMPLE ARTICLES
-- ============================================================================
INSERT INTO public.articles (
  slug, title_en, title_id, excerpt_en, excerpt_id, content_en, content_id,
  category, tags, author_name, author_role, read_time_minutes, status, featured, published_at
) VALUES
(
  'guide-heavy-equipment-transport-indonesia',
  'Complete Guide to Heavy Equipment Transport in Indonesia',
  'Panduan Lengkap Pengiriman Alat Berat di Indonesia',
  'Everything you need to know about transporting heavy machinery across Indonesian archipelago, from permits to best practices.',
  'Semua yang perlu Anda ketahui tentang pengiriman mesin berat di seluruh kepulauan Indonesia, dari izin hingga praktik terbaik.',
  '## Introduction

Transporting heavy equipment across Indonesia presents unique challenges due to the archipelago''s geography. This comprehensive guide covers everything from regulatory requirements to practical logistics considerations.

## Key Regulations

### Permits Required
- **Oversized Load Permit (ODOL)**: Required for cargo exceeding standard dimensions
- **Special Transport License**: Issued by Ministry of Transportation
- **Route Survey Clearance**: Mandatory for first-time routes

### Weight Restrictions
The maximum allowable weights vary by road class:
- Class I Roads: 40 tons
- Class II Roads: 25 tons
- Class III Roads: 15 tons

## Best Practices

1. **Route Planning**: Always conduct thorough route surveys
2. **Escort Vehicles**: Use proper escort for oversized loads
3. **Time Windows**: Plan transport during low-traffic hours
4. **Documentation**: Keep all permits readily accessible

## Cost Factors

The cost of heavy equipment transport depends on:
- Distance and route complexity
- Equipment dimensions and weight
- Required permits and escorts
- Season and demand

## Conclusion

Successful heavy equipment transport in Indonesia requires careful planning, proper documentation, and experienced logistics partners. Contact UGC for expert assistance with your next project cargo shipment.',
  '## Pendahuluan

Mengangkut alat berat di seluruh Indonesia menghadirkan tantangan unik karena geografi kepulauan. Panduan komprehensif ini mencakup semua hal mulai dari persyaratan peraturan hingga pertimbangan logistik praktis.

## Regulasi Utama

### Izin yang Diperlukan
- **Izin Muatan Lebih (ODOL)**: Diperlukan untuk kargo melebihi dimensi standar
- **Lisensi Transportasi Khusus**: Diterbitkan oleh Kementerian Perhubungan
- **Izin Survei Rute**: Wajib untuk rute pertama kali

### Batasan Berat
Berat maksimum yang diizinkan bervariasi menurut kelas jalan:
- Jalan Kelas I: 40 ton
- Jalan Kelas II: 25 ton
- Jalan Kelas III: 15 ton

## Praktik Terbaik

1. **Perencanaan Rute**: Selalu lakukan survei rute secara menyeluruh
2. **Kendaraan Pengawal**: Gunakan pengawal yang tepat untuk muatan besar
3. **Jendela Waktu**: Rencanakan transportasi saat lalu lintas rendah
4. **Dokumentasi**: Simpan semua izin agar mudah diakses

## Faktor Biaya

Biaya transportasi alat berat bergantung pada:
- Jarak dan kompleksitas rute
- Dimensi dan berat peralatan
- Izin dan pengawal yang diperlukan
- Musim dan permintaan

## Kesimpulan

Transportasi alat berat yang sukses di Indonesia memerlukan perencanaan yang cermat, dokumentasi yang tepat, dan mitra logistik yang berpengalaman. Hubungi UGC untuk bantuan ahli dengan pengiriman kargo proyek Anda berikutnya.',
  'project-cargo',
  ARRAY['heavy-equipment', 'project-cargo', 'permits', 'regulations'],
  'Ahmad Sulaiman',
  'Project Cargo Specialist',
  8,
  'published',
  true,
  NOW() - INTERVAL '2 days'
),
(
  'understanding-b3-hazmat-shipping-requirements',
  'Understanding B3/Hazmat Shipping Requirements in Indonesia',
  'Memahami Persyaratan Pengiriman B3/Hazmat di Indonesia',
  'A detailed overview of Indonesian regulations for shipping dangerous goods and hazardous materials safely and compliantly.',
  'Tinjauan terperinci tentang regulasi Indonesia untuk pengiriman barang berbahaya dan bahan berbahaya dengan aman dan sesuai peraturan.',
  '## What is B3?

B3 (Bahan Berbahaya dan Beracun) refers to hazardous and toxic materials that require special handling during transportation. Indonesia has strict regulations governing the transport of these materials.

## Classification of Hazardous Materials

### Class 1: Explosives
- Division 1.1: Mass explosion hazard
- Division 1.2: Projection hazard

### Class 2: Gases
- Flammable gases
- Non-flammable gases
- Toxic gases

### Class 3: Flammable Liquids
- Flash point requirements
- Packaging standards

## Regulatory Framework

The Ministry of Environment (KLHK) oversees B3 transportation through:
- Government Regulation No. 101/2014
- Minister Decree on B3 Transport
- International ADR compliance

## Required Documentation

1. Material Safety Data Sheet (MSDS)
2. B3 Transport Permit
3. Emergency Response Plan
4. Driver certification
5. Vehicle inspection certificate

## Best Practices

- Use UN-certified packaging
- Ensure proper labeling and placarding
- Train all personnel
- Maintain emergency response equipment

## Conclusion

Compliance with B3 regulations is not optional. Partner with experienced logistics providers who understand these requirements thoroughly.',
  '## Apa itu B3?

B3 (Bahan Berbahaya dan Beracun) mengacu pada bahan berbahaya dan beracun yang memerlukan penanganan khusus selama transportasi. Indonesia memiliki regulasi ketat yang mengatur transportasi bahan-bahan ini.

## Klasifikasi Bahan Berbahaya

### Kelas 1: Bahan Peledak
- Divisi 1.1: Bahaya ledakan massal
- Divisi 1.2: Bahaya proyeksi

### Kelas 2: Gas
- Gas mudah terbakar
- Gas tidak mudah terbakar
- Gas beracun

### Kelas 3: Cairan Mudah Terbakar
- Persyaratan titik nyala
- Standar pengemasan

## Kerangka Regulasi

Kementerian Lingkungan Hidup (KLHK) mengawasi transportasi B3 melalui:
- Peraturan Pemerintah No. 101/2014
- Keputusan Menteri tentang Transportasi B3
- Kepatuhan ADR internasional

## Dokumentasi yang Diperlukan

1. Lembar Data Keselamatan Material (MSDS)
2. Izin Transportasi B3
3. Rencana Tanggap Darurat
4. Sertifikasi pengemudi
5. Sertifikat inspeksi kendaraan

## Praktik Terbaik

- Gunakan kemasan bersertifikat UN
- Pastikan pelabelan dan penandaan yang tepat
- Latih semua personel
- Pertahankan peralatan tanggap darurat

## Kesimpulan

Kepatuhan terhadap regulasi B3 tidak bersifat opsional. Bermitra dengan penyedia logistik berpengalaman yang memahami persyaratan ini secara menyeluruh.',
  'b3-hazmat',
  ARRAY['b3', 'hazmat', 'dangerous-goods', 'compliance', 'regulations'],
  'Dr. Siti Rahma',
  'Compliance Officer',
  10,
  'published',
  true,
  NOW() - INTERVAL '5 days'
),
(
  'cold-chain-logistics-pharmaceutical-industry',
  'Cold Chain Logistics for the Pharmaceutical Industry',
  'Logistik Cold Chain untuk Industri Farmasi',
  'How to maintain product integrity in pharmaceutical cold chain logistics across Indonesia''s challenging climate.',
  'Cara menjaga integritas produk dalam logistik cold chain farmasi di iklim Indonesia yang menantang.',
  '## The Importance of Cold Chain

Pharmaceutical products often require strict temperature control throughout the supply chain. A broken cold chain can result in:
- Product degradation
- Regulatory violations
- Patient safety risks
- Financial losses

## Temperature Requirements

### Frozen Products (-20°C to -10°C)
- Vaccines requiring deep freeze
- Certain biologics

### Refrigerated Products (2°C to 8°C)
- Most vaccines
- Insulin
- Many biologics

### Controlled Room Temperature (15°C to 25°C)
- Many oral medications
- Some injectables

## Cold Chain Infrastructure

Key components include:
1. **Cold storage facilities**
2. **Refrigerated vehicles**
3. **Temperature monitoring devices**
4. **Insulated packaging**
5. **Dry ice/gel packs**

## Challenges in Indonesia

- Tropical climate (high ambient temperatures)
- Island geography (long transit times)
- Infrastructure gaps in remote areas
- Power reliability issues

## Solutions

- GPS-enabled temperature monitoring
- Backup power systems
- Strategic cold storage locations
- Trained personnel
- Contingency planning

## Conclusion

Successful pharmaceutical cold chain logistics requires specialized expertise, proper equipment, and meticulous planning. UGC offers comprehensive cold chain solutions tailored to Indonesia''s unique challenges.',
  '## Pentingnya Cold Chain

Produk farmasi seringkali memerlukan kontrol suhu yang ketat di seluruh rantai pasokan. Cold chain yang rusak dapat mengakibatkan:
- Degradasi produk
- Pelanggaran regulasi
- Risiko keselamatan pasien
- Kerugian finansial

## Persyaratan Suhu

### Produk Beku (-20°C hingga -10°C)
- Vaksin yang memerlukan pembekuan dalam
- Biologis tertentu

### Produk Berpendingin (2°C hingga 8°C)
- Sebagian besar vaksin
- Insulin
- Banyak biologis

### Suhu Ruangan Terkontrol (15°C hingga 25°C)
- Banyak obat oral
- Beberapa suntikan

## Infrastruktur Cold Chain

Komponen utama meliputi:
1. **Fasilitas penyimpanan dingin**
2. **Kendaraan berpendingin**
3. **Perangkat pemantauan suhu**
4. **Kemasan berinsulasi**
5. **Es kering/gel pack**

## Tantangan di Indonesia

- Iklim tropis (suhu lingkungan tinggi)
- Geografi kepulauan (waktu transit panjang)
- Kesenjangan infrastruktur di daerah terpencil
- Masalah keandalan listrik

## Solusi

- Pemantauan suhu dengan GPS
- Sistem cadangan listrik
- Lokasi penyimpanan dingin strategis
- Personel terlatih
- Perencanaan kontingensi

## Kesimpulan

Logistik cold chain farmasi yang sukses memerlukan keahlian khusus, peralatan yang tepat, dan perencanaan yang cermat. UGC menawarkan solusi cold chain komprehensif yang disesuaikan dengan tantangan unik Indonesia.',
  'medical',
  ARRAY['cold-chain', 'pharmaceutical', 'temperature-control', 'healthcare'],
  'Dr. Michael Chen',
  'Healthcare Logistics Lead',
  7,
  'published',
  false,
  NOW() - INTERVAL '10 days'
)
ON CONFLICT (slug) DO NOTHING;

-- ============================================================================
-- UPDATE TRIGGERS
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_articles_updated_at
    BEFORE UPDATE ON public.articles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_routes_updated_at
    BEFORE UPDATE ON public.route_catalog
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
