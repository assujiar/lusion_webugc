# Utama Globalindo Cargo - Website

Website resmi Utama Globalindo Cargo - jasa pengiriman dan logistik terpercaya.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Validation**: Zod
- **i18n**: Custom implementation with subpath routing (`/id`, `/en`)
- **Theme**: next-themes with dual design system
- **Font**: Lufga (local font via next/font/local)
- **Package Manager**: pnpm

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

Lihat `.env.example` untuk daftar lengkap.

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
│   │   └── theme-provider.tsx
│   ├── seo/                # SEO components
│   │   └── json-ld.tsx     # Structured data
│   ├── ui/                 # shadcn/ui components
│   └── shared/             # Shared components
├── lib/
│   ├── data/               # Static data definitions
│   │   ├── services.ts     # Service slugs & icons
│   │   └── industries.ts   # Industry slugs & icons
│   ├── i18n/               # Internationalization
│   │   ├── config.ts       # i18n configuration
│   │   ├── dictionaries.ts # Dictionary loader & translator
│   │   └── index.ts        # Exports
│   ├── utils.ts            # Utility functions
│   ├── env.ts              # Environment validation
│   └── validations/        # Zod schemas
├── messages/               # Translation dictionaries
│   ├── id.json             # Indonesian translations
│   └── en.json             # English translations
├── middleware.ts           # i18n routing middleware
├── public/                 # Static assets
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

| Name            | HEX       | Usage                          |
| --------------- | --------- | ------------------------------ |
| Red-Orange      | `#FF4600` | Primary action                 |
| Sinopia         | `#DC2F02` | Danger/critical                |
| Amber           | `#F58220` | Secondary highlight            |
| Vivid Amber     | `#FF9F1C` | Hover/secondary CTA            |
| Cinnabar        | `#E35935` | Warm accent/alert              |
| Vivid Tangerine | `#FF6B33` | Gradient pair/warm CTA         |
| Space Black     | `#0B1220` | Dark base                      |
| Midnight Navy   | `#0F1A2D` | Dark surface                   |
| White           | `#FFFFFF` | Light base                     |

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
| Style      | Weight |
| ---------- | ------ |
| Thin       | 100    |
| ExtraLight | 200    |
| Light      | 300    |
| Regular    | 400    |
| Medium     | 500    |
| SemiBold   | 600    |
| Bold       | 700    |
| ExtraBold  | 800    |
| Black      | 900    |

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
