# Utama Globalindo Cargo - Website

Website resmi Utama Globalindo Cargo - jasa pengiriman dan logistik terpercaya.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Validation**: Zod + React Hook Form
- **i18n**: Custom implementation with subpath routing (`/id`, `/en`)
- **Theme**: next-themes with dual design system
- **Font**: Lufga (local font via next/font/local)
- **Database**: Supabase (PostgreSQL)
- **Email**: Resend
- **Package Manager**: pnpm

### Motion & 3D Stack

- **Animation**: GSAP + ScrollTrigger, Framer Motion
- **3D Graphics**: Three.js + @react-three/fiber + @react-three/drei
- **Smooth Scroll**: Lenis (desktop only)
- **State Management**: Zustand (UI state)

## Getting Started

### Prerequisites

- Node.js 22+
- pnpm 10+

### Installation

1. Clone repository:

   ```bash
   git clone https://github.com/assujiar/newugcweb.git
   cd newugcweb
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Setup environment variables:

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` sesuai kebutuhan.

4. Run development server:

   ```bash
   pnpm dev
   ```

5. Buka [http://localhost:3000](http://localhost:3000) - akan redirect ke `/id`

## Available Scripts

| Command             | Description                               |
| ------------------- | ----------------------------------------- |
| `pnpm dev`          | Start development server dengan Turbopack |
| `pnpm build`        | Build production application              |
| `pnpm start`        | Start production server                   |
| `pnpm lint`         | Run ESLint                                |
| `pnpm lint:fix`     | Run ESLint dengan auto-fix                |
| `pnpm format`       | Format code dengan Prettier               |
| `pnpm format:check` | Check formatting                          |
| `pnpm typecheck`    | Run TypeScript type checking              |

## Environment Variables

| Variable                       | Required | Description                                            |
| ------------------------------ | -------- | ------------------------------------------------------ |
| `NODE_ENV`                     | Yes      | Environment mode (`development`, `production`, `test`) |
| `NEXT_PUBLIC_APP_URL`          | Yes      | Base URL aplikasi                                      |
| `NEXT_PUBLIC_APP_NAME`         | Yes      | Nama aplikasi                                          |
| `NEXT_PUBLIC_GA_ID`            | No       | Google Analytics Measurement ID                        |
| `NEXT_PUBLIC_CONTACT_EMAIL`    | No       | Email kontak                                           |
| `NEXT_PUBLIC_CONTACT_PHONE`    | No       | Nomor telepon kontak                                   |
| `NEXT_PUBLIC_CONTACT_WHATSAPP` | No       | Nomor WhatsApp                                         |
| `SUPABASE_URL`                 | No       | Supabase project URL                                   |
| `SUPABASE_SERVICE_ROLE_KEY`    | No       | Supabase service role key (server-side only)           |
| `RESEND_API_KEY`               | No       | Resend API key for emails                              |
| `RESEND_FROM_EMAIL`            | No       | From email address for transactional emails            |
| `INTERNAL_NOTIFICATION_EMAIL`  | No       | Email untuk menerima notifikasi leads baru             |

Lihat `.env.example` untuk daftar lengkap.

## Supabase Setup

Quote Wizard menggunakan Supabase untuk menyimpan leads. Setup:

### 1. Create Supabase Project

1. Buat project di [supabase.com](https://supabase.com)
2. Copy Project URL dan Service Role Key dari Settings > API

### 2. Apply Migrations

```bash
# Install Supabase CLI
npm install -g supabase

# Login ke Supabase
supabase login

# Link ke project
supabase link --project-ref YOUR_PROJECT_REF

# Apply migrations
supabase db push
```

Atau apply manual via SQL Editor di Supabase Dashboard dengan file:
`supabase/migrations/20260203_create_leads_table.sql`

### 3. Configure Environment

```bash
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

**⚠️ PENTING**: Service role key HANYA digunakan di server-side. Jangan expose ke client.

## Resend Email Setup

Quote Wizard menggunakan Resend untuk mengirim email konfirmasi dan notifikasi internal.

### 1. Create Resend Account

1. Daftar di [resend.com](https://resend.com)
2. Verifikasi domain atau gunakan sandbox domain untuk testing
3. Generate API key

### 2. Configure Environment

```bash
RESEND_API_KEY=re_xxxxxxxxxx
RESEND_FROM_EMAIL=noreply@yourdomain.com
INTERNAL_NOTIFICATION_EMAIL=sales@yourdomain.com
```

**Note**: Jika Resend tidak dikonfigurasi, Quote Wizard tetap berfungsi (leads disimpan ke Supabase), hanya email tidak terkirim.

## UTM Tracking

Website secara otomatis menangkap UTM parameters dari URL dan menyimpannya selama 30 hari.

### Supported Parameters

- `utm_source` - Traffic source (google, facebook, newsletter)
- `utm_medium` - Marketing medium (cpc, email, social)
- `utm_campaign` - Campaign name
- `utm_content` - Content variant (A/B testing)
- `utm_term` - Search keywords
- `gclid` - Google Click ID
- `fbclid` - Facebook Click ID

### Behavior

1. UTM params di-capture saat user landing pertama kali
2. Data disimpan di localStorage dengan expiry 30 hari
3. Saat submit Quote Wizard, UTM data otomatis disertakan
4. Data tersimpan di kolom `utm` (jsonb) di tabel leads

### Contoh URL dengan UTM

```
https://utamaglobalindo.com/id?utm_source=google&utm_medium=cpc&utm_campaign=q1_promo
```

## Project Structure

```
newugcweb/
├── app/
│   ├── [locale]/           # Locale-specific pages
│   │   ├── about/          # About page
│   │   ├── services/       # Services index & detail pages
│   │   ├── industries/     # Industries index & detail pages
│   │   ├── certifications/ # Certifications page
│   │   ├── contact/        # Contact page
│   │   ├── quote/          # Quote Wizard page
│   │   │   ├── page.tsx    # Quote wizard page
│   │   │   └── actions.ts  # Server actions for form submission
│   │   ├── layout.tsx      # Locale layout with Header/Footer
│   │   └── page.tsx        # Home page
│   ├── layout.tsx          # Root layout
│   ├── globals.css         # Global styles & theme tokens
│   ├── robots.ts           # robots.txt generation
│   └── sitemap.ts          # sitemap.xml generation
├── components/
│   ├── fonts/              # Lufga font files & module
│   │   ├── lufga.ts        # Font configuration
│   │   └── *.ttf           # Font files
│   ├── layout/             # Layout components
│   │   ├── header.tsx      # Global header
│   │   ├── footer.tsx      # Global footer
│   │   ├── theme-toggle.tsx
│   │   └── language-switch.tsx
│   ├── marketing/          # Marketing page components
│   │   ├── hero.tsx        # Hero section
│   │   ├── proof-bar.tsx   # Certification proof bar
│   │   ├── metrics-strip.tsx # Key metrics display
│   │   ├── service-card.tsx
│   │   ├── industry-card.tsx
│   │   ├── process-steps.tsx
│   │   ├── faq.tsx
│   │   ├── cta-section.tsx
│   │   ├── case-study-teaser.tsx
│   │   └── section-header.tsx
│   ├── providers/          # React providers
│   │   ├── theme-provider.tsx
│   │   └── utm-provider.tsx # UTM tracking provider
│   ├── quote/              # Quote Wizard components
│   │   ├── quote-wizard.tsx # Main wizard component
│   │   ├── quote-success.tsx # Success confirmation
│   │   └── steps/          # Step components
│   │       ├── step1-service.tsx
│   │       ├── step2-route.tsx
│   │       ├── step3-cargo.tsx
│   │       └── step4-contact.tsx
│   ├── seo/                # SEO components
│   │   └── json-ld.tsx     # Structured data
│   ├── ui/                 # shadcn/ui components
│   ├── shared/             # Shared components
│   └── core/               # Core playful components
│       ├── index.ts        # Exports
│       ├── preloader.tsx   # Cinematic preloader
│       ├── blob-cluster.tsx # Animated gradient blobs
│       ├── industrial-grid.tsx # Animated grid background
│       └── skeleton.tsx    # Playful skeleton loaders
├── lib/
│   ├── data/               # Static data definitions
│   │   ├── services.ts     # Service slugs & icons
│   │   └── industries.ts   # Industry slugs & icons
│   ├── email/              # Email service
│   │   └── index.ts        # Resend integration
│   ├── i18n/               # Internationalization
│   │   ├── config.ts       # i18n configuration
│   │   ├── dictionaries.ts # Dictionary loader & translator
│   │   └── index.ts        # Exports
│   ├── supabase/           # Supabase client
│   │   ├── server.ts       # Server-side client
│   │   └── index.ts        # Exports
│   ├── utm/                # UTM tracking
│   │   └── index.ts        # UTM capture & storage
│   ├── utils.ts            # Utility functions
│   ├── motion.ts           # GSAP & Framer Motion utilities
│   ├── env.ts              # Environment validation
│   ├── rate-limit.ts       # Rate limiting utility
│   ├── stores/             # Zustand state stores
│   │   ├── index.ts        # Exports
│   │   ├── ui-store.ts     # Core UI state
│   │   └── ui-playful-store.ts # Playful features state
│   └── validations/        # Zod schemas
│       └── quote.ts        # Quote wizard validation
├── messages/               # Translation dictionaries
│   ├── id.json             # Indonesian translations
│   └── en.json             # English translations
├── middleware.ts           # i18n routing middleware
├── public/                 # Static assets
├── supabase/               # Supabase files
│   └── migrations/         # Database migrations
│       └── 20260203_create_leads_table.sql
└── .github/workflows/      # CI/CD workflows
```

## i18n Routing

Website menggunakan subpath routing untuk internationalization:

- `/id/*` - Indonesian (default)
- `/en/*` - English

### Middleware Behavior

1. Request tanpa locale prefix akan redirect ke locale berdasarkan `Accept-Language` header
2. Default fallback: `/id`

### Menambah String Baru

1. Tambahkan key di `messages/id.json` dan `messages/en.json`:

   ```json
   {
     "mySection": {
       "title": "Judul Baru",
       "description": "Deskripsi baru"
     }
   }
   ```

2. Update type di `lib/i18n/dictionaries.ts` jika perlu:

   ```typescript
   export interface Dictionary {
     // ... existing types
     mySection: {
       title: string;
       description: string;
     };
   }
   ```

3. Gunakan di komponen:

   ```tsx
   const dictionary = await getDictionary(locale);
   return <h1>{dictionary.mySection.title}</h1>;
   ```

## Theme System

Website menggunakan dual-theme design system (bukan hanya color swap):

- **Light Theme**: Clean, crisp, professional dengan subtle shadows
- **Dark Theme**: Glassy, glowing, premium dengan glass effects dan glow

### CSS Classes Theme-Aware

Gunakan CSS classes yang sudah theme-aware:

```tsx
// Buttons
<button className="btn btn-primary btn-md">Primary</button>
<button className="btn btn-secondary btn-sm">Secondary</button>
<button className="btn btn-ghost btn-lg">Ghost</button>

// Cards
<div className="surface-card p-6">Card content</div>
<div className="surface-glass p-6">Glass surface</div>

// Inputs
<input className="input-field" placeholder="Input" />

// Chips/Badges
<span className="chip">Default Chip</span>
<span className="chip chip-primary">Primary</span>
<span className="chip chip-accent">Accent</span>

// Links
<a className="link">Primary Link</a>
<a className="link-subtle">Subtle Link</a>

// Dividers
<hr className="divider" />
<hr className="divider-gradient" />

// Containers
<div className="container-custom">Max-width container</div>
```

### Menambah Komponen Theme-Aware

1. Definisikan CSS variables di `globals.css` untuk kedua theme:

   ```css
   .theme-light {
     --my-component-bg: #ffffff;
     --my-component-border: #e9ecef;
   }

   .theme-dark {
     --my-component-bg: rgba(15, 26, 45, 0.6);
     --my-component-border: rgba(255, 255, 255, 0.1);
   }
   ```

2. Gunakan CSS classes dengan theme prefix untuk styling berbeda:

   ```css
   .my-component {
     background: var(--my-component-bg);
     border: 1px solid var(--my-component-border);
   }

   .theme-light .my-component {
     border-radius: 0.5rem;
     box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
   }

   .theme-dark .my-component {
     border-radius: 0.75rem;
     backdrop-filter: blur(12px);
     box-shadow: 0 0 20px rgba(255, 70, 0, 0.1);
   }
   ```

## Color Palette

Brand colors (HEX values, tidak boleh diubah):

| Name            | HEX       | Usage                  |
| --------------- | --------- | ---------------------- |
| Red-Orange      | `#FF4600` | Primary action         |
| Sinopia         | `#DC2F02` | Danger/critical        |
| Amber           | `#F58220` | Secondary highlight    |
| Vivid Amber     | `#FF9F1C` | Hover/secondary CTA    |
| Cinnabar        | `#E35935` | Warm accent/alert      |
| Vivid Tangerine | `#FF6B33` | Gradient pair/warm CTA |
| Space Black     | `#0B1220` | Dark base              |
| Midnight Navy   | `#0F1A2D` | Dark surface           |
| White           | `#FFFFFF` | Light base             |

CSS Variables tersedia:

- `var(--brand-red-orange)`
- `var(--brand-sinopia)`
- `var(--brand-amber)`
- `var(--brand-vivid-amber)`
- `var(--brand-cinnabar)`
- `var(--brand-vivid-tangerine)`
- `var(--brand-space-black)`
- `var(--brand-midnight-navy)`

## Font System

Menggunakan Lufga font (local, bukan Google Fonts):

- **Font Sans** (`font-sans`): Body text, UI elements (weight 400-600)
- **Font Display** (`font-display`): Headings, hero text (weight 700-900)

Tailwind classes:

```html
<p class="font-sans font-normal">Body text</p>
<h1 class="font-display font-bold">Heading</h1>
<span class="font-sans font-medium tracking-wide text-sm">Caption</span>
```

Weight mapping:
| Style | Weight |
| ---------- | ------ |
| Thin | 100 |
| ExtraLight | 200 |
| Light | 300 |
| Regular | 400 |
| Medium | 500 |
| SemiBold | 600 |
| Bold | 700 |
| ExtraBold | 800 |
| Black | 900 |

## Motion & 3D System

Website menggunakan progressive enhancement untuk animasi dan 3D:

### Design Philosophy

1. **Depth Over Flat** - Tidak ada aesthetic template SaaS flat
2. **Motion Explains Meaning** - Setiap animasi punya tujuan (proses, skala, presisi)
3. **Progressive Enhancement** - Desktop: full experience, Mobile: simplified elegance
4. **Trust First** - Tidak ada scroll hijacking, navigasi jelas

### Progressive Enhancement

| Device              | 3D Scene | Smooth Scroll | Animations |
| ------------------- | -------- | ------------- | ---------- |
| Desktop (≥1024px)   | Yes      | Lenis         | Full       |
| Tablet (768-1023px) | No       | Native        | Reduced    |
| Mobile (<768px)     | No       | Native        | Minimal    |
| Reduced Motion      | No       | Native        | None       |

### Cinematic Components

```tsx
import {
  HeroCinematic,
  ProcessCinematic,
  MetricsCinematic,
  ServicesSectionCinematic,
  CTACinematic,
} from "@/components/cinematic";

// Hero dengan 3D background
<HeroCinematic
  title="Main Title"
  titleHighlight="Highlighted"
  subtitle="Description"
  primaryCta={{ text: "Get Quote", href: "/contact" }}
/>

// Process dengan scroll-driven animation
<ProcessCinematic
  title="Our Process"
  steps={[
    { icon: PackageIcon, title: "Step 1", description: "..." },
    // ...
  ]}
/>

// Metrics dengan animated counters
<MetricsCinematic
  metrics={[
    { value: "50K", suffix: "+", label: "Shipments" },
    // ...
  ]}
/>

// Services dengan 3D tilt effect
<ServicesSectionCinematic
  title="Our Services"
  services={services}
  learnMoreText="Learn More"
/>

// CTA dengan industrial design
<CTACinematic
  title="Ready to Ship?"
  description="Get a quote now"
  primaryCta={{ text: "Contact", href: "/contact" }}
/>
```

### 3D Scene Rules

1. **Hero only** - 3D hanya untuk hero section
2. **Abstract visualization** - Grid, route arcs, floating containers
3. **No free camera** - User tidak bisa rotate/zoom sendiri
4. **No game-like interaction** - Bukan gamifikasi
5. **Mobile fallback** - Static/image fallback di mobile

### Motion Rules

1. **Scroll-triggered** - Animasi dimulai saat element masuk viewport
2. **No autoplay** - Tidak ada video/animasi berat yang autoplay
3. **Purposeful** - Setiap motion menjelaskan sesuatu
4. **Interruptible** - User bisa scroll melewati animasi

### Performance Constraints

```bash
# Target Lighthouse scores:
# Desktop: Performance > 80
# Mobile: Performance > 70

# 3D optimizations:
- DPR capped at 1.5
- 200 particles max
- No heavy post-processing
- Canvas lazy loaded
```

### UI State Store (Zustand)

```tsx
import { useUIStore, useShouldEnhance } from "@/lib/stores";

// Check if should use enhanced features
const shouldEnhance = useShouldEnhance();
// Returns true if: desktop + WebGL + !reducedMotion

// Access state
const { isMobile, scrollY, heroVisible } = useUIStore();

// Programmatic scroll
import { useSmoothScroll } from "@/components/providers";
const { scrollTo } = useSmoothScroll();
scrollTo("#section", { offset: -100, duration: 1.2 });
```

### Playful UI Store

```tsx
import { useUIPlayfulStore, useShouldEnablePlayful } from "@/lib/stores";

// Check if playful features should be enabled
const { enableBlobs, enableGridMorph, enable3D } = useShouldEnablePlayful();

// Access playful state
const { isExplorationMode, setExplorationMode, hasSeenPreloader } = useUIPlayfulStore();
```

## Playful Features (Enhancement Cycle)

### Preloader

Cinematic preloader that shows once per session:

- Logo transforms into logistics lines
- Progress bar indicator
- Respects `prefers-reduced-motion`

```tsx
// Preloader is automatically rendered via PlayfulProvider
// Clear session storage to see it again during development
```

### Exploration Mode

Experimental navigation where nav items scatter across screen:

```tsx
// Toggle via compass icon in header (desktop only)
// Or programmatically:
const { isExplorationMode, setExplorationMode } = useUIPlayfulStore();
setExplorationMode(true); // Enable
// Press Escape or click item to exit
```

### Background Effects

Animated organic backgrounds for sections:

```tsx
import { BlobCluster, IndustrialGrid } from "@/components/core";

// Blob cluster with preset variants
<BlobCluster variant="hero" /> // hero, default, subtle, footer

// Animated grid background
<IndustrialGrid variant="default" scrollAnimated />
```

### Skeleton Loaders

Playful loading states:

```tsx
import {
  Skeleton,
  TextSkeleton,
  CardSkeleton,
  GridSkeleton,
  PageSkeleton,
} from "@/components/core";

// Basic shimmer
<Skeleton className="h-40 w-full" />

// Text lines
<TextSkeleton lines={3} width="lg" />

// Full page loading
<PageSkeleton variant="playful" sections={3} />
```

### Motion Utilities

Reusable animation presets:

```tsx
import {
  fadeInUp,
  staggerContainer,
  transitions,
  easing,
  createTimeline,
} from "@/lib/motion";

// Framer Motion variants
<motion.div variants={fadeInUp}>Content</motion.div>

// Stagger container
<motion.div variants={staggerContainer}>
  <motion.div variants={fadeInUp}>Item 1</motion.div>
  <motion.div variants={fadeInUp}>Item 2</motion.div>
</motion.div>

// Transition presets
<motion.div
  whileHover={{ scale: 1.02 }}
  transition={transitions.spring}
>
  Hover me
</motion.div>

// GSAP timeline
const tl = createTimeline({ onComplete: () => console.log('done') });
tl.to(element, { opacity: 1, duration: 0.5 });
```

## Marketing Components

Reusable components untuk marketing pages (`/components/marketing/`):

```tsx
import {
  Hero,
  ProofBar,
  MetricsStrip,
  ServiceCard,
  IndustryCard,
  ProcessSteps,
  FAQ,
  CTASection,
  CaseStudyTeaser,
  SectionHeader,
} from "@/components/marketing";

// Hero section with badge and CTAs
<Hero
  badge={{ icon: TruckIcon, text: "Trusted Logistics" }}
  title="Main Headline"
  titleHighlight="Highlighted Text"
  subtitle="Supporting description text"
  primaryCta={{ text: "Get Quote", href: "/contact" }}
  secondaryCta={{ text: "WhatsApp", href: "https://wa.me/...", isWhatsApp: true }}
/>

// Certification proof bar
<ProofBar certifications={dict.proofBar.certifications} title={dict.proofBar.title} />

// Key metrics display
<MetricsStrip metrics={dict.metrics} />

// Section headers
<SectionHeader title="Our Services" subtitle="Description text" />

// Service and industry cards
<ServiceCard
  title="Service Name"
  description="Service description"
  features={["Feature 1", "Feature 2"]}
  icon={TruckIcon}
  href="/services/domestic"
/>

// Process steps visualization
<ProcessSteps steps={dict.process.steps} />

// FAQ accordion
<FAQ items={dict.faq.items} />

// CTA section with gradient
<CTASection
  title="Ready to Ship?"
  buttonText="Get Quote"
  buttonHref="/contact"
  whatsappText="WhatsApp"
  whatsappHref="https://wa.me/..."
/>
```

## Quote Wizard

Multi-step form untuk request quote, accessible di `/{locale}/quote`.

### Steps

1. **Service Selection** - Pilih jenis layanan (International, Domestic, Project Cargo, B3, Medical)
2. **Route Details** - Origin, destination, date, recurring option
3. **Cargo Information** - Cargo details dengan field khusus untuk B3 dan Medical
4. **Contact & Estimate** - Info kontak dan estimasi harga

### Usage

```tsx
import { QuoteWizard, QuoteSuccess } from "@/components/quote";

// Di halaman quote
<QuoteWizard
  locale="id"
  dictionary={dictionary.quote}
/>

// Setelah sukses
<QuoteSuccess
  locale="id"
  dictionary={dictionary.quote}
  estimate={estimateData}
/>
```

### Anti-Spam Protection

- **Honeypot field** - Hidden field yang jika diisi oleh bot akan reject submission
- **Rate limiting** - Max 5 requests per menit per IP

### Submission Flow

1. User isi form
2. Client validate dengan Zod
3. Server action menerima data
4. Rate limit check
5. Honeypot check
6. Validate ulang di server
7. Insert ke Supabase
8. Send email via Resend (user confirmation + internal notification)
9. Return success dengan estimate

## Branch Strategy

- `main` - Production branch, protected
- `develop` - Development/staging branch
- `feature/*` - Feature branches
- `fix/*` - Bug fix branches

## Commit Convention

Format: `type: description`

Types:

- `feat` - Fitur baru
- `fix` - Bug fix
- `docs` - Dokumentasi
- `style` - Formatting (tidak mengubah logic)
- `refactor` - Refactoring code
- `test` - Menambah/memperbaiki tests
- `chore` - Maintenance tasks

Contoh:

```
feat: add hero section component
fix: resolve mobile navigation issue
docs: update README installation steps
```

## Code Quality

Project ini menggunakan:

- **ESLint** - Linting JavaScript/TypeScript
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **lint-staged** - Run linters on staged files

Pre-commit hook akan otomatis menjalankan lint dan format pada file yang di-stage.

## Deployment

Project dikonfigurasi untuk deploy ke Vercel. Push ke `main` branch akan trigger production deployment.

## License

Private - Utama Globalindo Cargo
