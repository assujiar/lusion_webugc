# Project Progress Log

## Phase 1: Bootstrap Next.js 16 Foundation

**Date**: Initial setup
**Commit**: `294b7ab`

### Summary

- Initialized Next.js 16 project with TypeScript
- Configured Tailwind CSS v4 with PostCSS
- Set up ESLint, Prettier, Husky for code quality
- Added shadcn/ui with Radix UI components
- Created basic project structure

### Files Created

- `app/layout.tsx` - Root layout
- `app/page.tsx` - Home page
- `app/globals.css` - Global styles
- `components/ui/button.tsx` - Button component
- `components/ui/card.tsx` - Card component
- `lib/utils.ts` - Utility functions (cn)
- `lib/env.ts` - Environment validation
- Configuration files (tsconfig, eslint, prettier, etc.)

---

## Phase 2: i18n + Dual-Theme Design Systems + Lufga + Palette + Global Layout

**Date**: 2026-02-03
**Commit**: (current)

### Summary

Implemented bilingual website foundation with dual-theme system that provides two distinct UI styles (not just color swaps). Set up typography with Lufga font, locked brand color palette, and created global layout with header/footer.

### Key Decisions

#### i18n Approach

- **Subpath routing**: `/id/*` and `/en/*` segments
- **Middleware**: Auto-redirect based on `Accept-Language` header, default to `/id`
- **Dictionary system**: JSON files with typed keys, server-safe translator function
- **Why this approach**: Simple, SEO-friendly, no external dependencies

#### Theme Approach

- **Library**: `next-themes` with class-based theming
- **Classes**: `theme-light` and `theme-dark` on `<html>`
- **Design philosophy**: Two distinct design systems, not just color swaps
  - Light: Clean, crisp shadows, solid surfaces, subtle hover states
  - Dark: Glass effects, glow shadows, blur surfaces, prominent hover states
- **Component differences**:
  - Buttons: Different shadows, glow on dark
  - Cards: Solid vs glass, different border radius
  - Inputs: Different radius, glow focus on dark
  - Navbar: Different blur intensities
  - Tables: Different header treatments

#### Token System

- CSS variables defined in `globals.css`
- Theme-specific values under `.theme-light` and `.theme-dark`
- Semantic naming: `--brand-primary`, `--surface-card`, `--text-muted`, etc.
- All brand colors use fixed HEX values as specified

#### Font Setup

- **Font**: Lufga (local files in `/components/fonts/`)
- **Implementation**: `next/font/local` with all weights (100-900) + italics
- **Variables**: `--font-sans` for body, `--font-display` for headings
- **Preload**: Enabled with `display: swap`

### Files Created/Modified

#### New Files

- `middleware.ts` - i18n routing middleware
- `lib/i18n/config.ts` - i18n configuration
- `lib/i18n/dictionaries.ts` - Dictionary loader & translator
- `lib/i18n/index.ts` - Exports
- `messages/id.json` - Indonesian translations
- `messages/en.json` - English translations
- `components/fonts/lufga.ts` - Font configuration module
- `components/providers/theme-provider.tsx` - Theme provider wrapper
- `components/providers/index.ts` - Exports
- `components/layout/header.tsx` - Global header with nav, language switch, theme toggle
- `components/layout/footer.tsx` - Global footer with sitemap, contact, social links
- `components/layout/theme-toggle.tsx` - Theme toggle button
- `components/layout/language-switch.tsx` - Language switcher
- `components/layout/index.ts` - Exports
- `components/seo/json-ld.tsx` - JSON-LD structured data components
- `components/seo/index.ts` - Exports
- `app/[locale]/layout.tsx` - Locale-specific layout
- `app/[locale]/page.tsx` - Home page with hero & services
- `app/robots.ts` - robots.txt generation
- `app/sitemap.ts` - sitemap.xml generation

#### Modified Files

- `app/layout.tsx` - Updated to use Lufga fonts, minimal root layout
- `app/globals.css` - Complete rewrite with:
  - Brand color palette
  - Light theme variables
  - Dark theme variables
  - Dual-theme component styles
  - Animations and utilities
- `package.json` - Added `next-themes` dependency
- `README.md` - Updated with i18n, theme, font documentation

#### Deleted Files

- `app/page.tsx` - Replaced with `app/[locale]/page.tsx`
- `components/layout/.gitkeep` - No longer needed

### How to Test

```bash
# Install dependencies (if not already)
pnpm install

# Run development server
pnpm dev

# Test routes
# - http://localhost:3000 -> redirects to /id
# - http://localhost:3000/id -> Indonesian home
# - http://localhost:3000/en -> English home

# Test theme toggle
# - Click moon/sun icon in header
# - Verify components look different (not just colors)

# Run quality checks
pnpm lint
pnpm typecheck
pnpm build
```

### Quality Gates Status

- [x] `/id` and `/en` routes work
- [x] Middleware redirect works correctly
- [x] Theme toggle works without hydration warnings
- [x] Components visually different between themes (radius/shadow/border/glow/blur)
- [x] Lufga font loaded correctly
- [x] No Google Fonts imports
- [x] `pnpm lint` passes
- [x] `pnpm typecheck` passes
- [x] `pnpm build` passes

---

## Phase 3: Marketing MVP Pages (Bilingual)

**Date**: 2026-02-03
**Commit**: (current)

### Summary

Implemented bilingual marketing pages with reusable theme-aware components. Created index and detail pages for services and industries with static generation.

### Key Decisions

#### Component Architecture

- **Reusable marketing components** in `/components/marketing/`
- **Theme-aware styling** using CSS class tokens from Phase 2
- **Typography**: `font-display` (weight ≥700) for H1/H2/Hero, `font-sans` (weight 400-600) for body
- **Data-driven pages**: Service/Industry data in `/lib/data/` with slug and icon mappings

#### Page Structure

- **Static generation** with `generateStaticParams()` for all dynamic routes
- **Consistent layout**: Hero → Content sections → CTA
- **Bilingual metadata** via dictionary system

### Files Created/Modified

#### New Marketing Components (`/components/marketing/`)

- `hero.tsx` - Reusable hero section with badge, CTAs, optional image
- `proof-bar.tsx` - Certification proof bar with icons
- `metrics-strip.tsx` - Key metrics display (shipments, countries, clients, on-time)
- `service-card.tsx` - Service card with icon and features
- `industry-card.tsx` - Industry card with icon
- `process-steps.tsx` - Step-by-step process visualization
- `faq.tsx` - Accordion FAQ component
- `cta-section.tsx` - Call-to-action section with gradient background
- `case-study-teaser.tsx` - Case study testimonial cards
- `section-header.tsx` - Consistent section headers
- `index.ts` - Barrel exports

#### New Data Files (`/lib/data/`)

- `services.ts` - Service definitions with slugs, icons, dictionary keys
- `industries.ts` - Industry definitions with slugs, icons, dictionary keys
- `index.ts` - Barrel exports

#### New Pages (`/app/[locale]/`)

- `about/page.tsx` - Company story, vision, mission, values
- `services/page.tsx` - Services index with all service cards
- `services/[slug]/page.tsx` - Individual service detail pages
- `industries/page.tsx` - Industries index with all industry cards
- `industries/[slug]/page.tsx` - Individual industry detail pages
- `certifications/page.tsx` - Certifications and compliance
- `contact/page.tsx` - Contact form and company info

#### Modified Files

- `app/[locale]/page.tsx` - Updated with full marketing sections (Hero, ProofBar, Metrics, Services, Industries, Process, CaseStudies, FAQ, CTA)
- `messages/id.json` - Comprehensive Indonesian marketing copy
- `messages/en.json` - Comprehensive English marketing copy
- `lib/i18n/dictionaries.ts` - Expanded Dictionary type with all new sections

### Routes Generated

```
/[locale]                        - Home page
/[locale]/about                  - About page
/[locale]/services               - Services index
/[locale]/services/domestic      - Domestic shipping detail
/[locale]/services/international - International shipping detail
/[locale]/services/warehouse     - Warehousing detail
/[locale]/services/consultation  - Consultation detail
/[locale]/industries             - Industries index
/[locale]/industries/ecommerce   - E-commerce industry detail
/[locale]/industries/manufacturing - Manufacturing industry detail
/[locale]/industries/fmcg        - FMCG industry detail
/[locale]/industries/healthcare  - Healthcare industry detail
/[locale]/industries/automotive  - Automotive industry detail
/[locale]/industries/construction - Construction industry detail
/[locale]/certifications         - Certifications page
/[locale]/contact                - Contact page
```

### How to Test

```bash
# Run development server
pnpm dev

# Test routes (both locales)
# - http://localhost:3000/id (Indonesian home)
# - http://localhost:3000/en (English home)
# - http://localhost:3000/id/about
# - http://localhost:3000/en/services/domestic
# - http://localhost:3000/id/industries/ecommerce
# - http://localhost:3000/en/certifications
# - http://localhost:3000/id/contact

# Verify theme toggle works on all pages
# Verify language switch maintains current page

# Run quality checks
pnpm lint
pnpm typecheck
pnpm build
```

### Quality Gates Status

- [x] All pages render safely (both locales)
- [x] Theme switch works on all pages
- [x] Language switch works and maintains current page
- [x] Typography rules followed (font-display for headings, font-sans for body)
- [x] All components theme-aware
- [x] `pnpm lint` passes
- [x] `pnpm typecheck` passes
- [x] `pnpm build` passes (37 static pages generated)

---

## Design System Hardening

**Date**: 2026-02-03
**Commit**: (current)

### Summary

Enhanced visual differentiation between light and dark themes. Added blob backdrop for hero sections and section-alt class for alternating backgrounds with theme-aware styling.

### Design Audit Findings

- ✅ Lufga font properly configured via `next/font/local`
- ✅ Brand colors correctly defined in CSS variables
- ✅ Theme provider using `theme-light`/`theme-dark` classes
- ✅ Component classes (btn, surface-card, etc.) are theme-aware
- ⚠️ Some sections used inline `bg-[var(--bg-subtle)]` instead of themed class
- ⚠️ H2 headings used `font-bold` instead of `font-extrabold`

### Key Changes

#### New CSS Classes (`app/globals.css`)

1. **`.page-stage`** - Rounded container wrapper for light theme
   - Light: Rounded corners, subtle border, gradient background, inset shadow
   - Dark: No special styling (content flows naturally)

2. **`.blob-backdrop`** - Animated gradient blobs for hero sections
   - Light: Very subtle orange/amber radial gradients
   - Dark: Vibrant animated blobs with glow effect

3. **`.section-alt`** - Alternating section backgrounds
   - Light: Simple `--bg-subtle` background
   - Dark: Background with subtle radial gradient overlays

#### Component Updates

- **Hero**: Replaced static gradient orb with `.blob-backdrop`
- **FAQ**: Removed inline background (now controlled by parent)
- **ProcessSteps, CTASection, CaseStudyTeaser**: Updated to `font-extrabold` for H2

#### Page Updates (All Phase 3 pages)

- Replaced `bg-[var(--bg-subtle)]` with `section-alt relative`
- Added `relative z-10` to content containers for proper z-index
- Updated H2 headings from `font-bold` to `font-extrabold`

### Files Modified

- `app/globals.css` - Added page-stage, blob-backdrop, section-alt classes
- `components/marketing/hero.tsx` - Use blob-backdrop
- `components/marketing/faq.tsx` - Remove inline background
- `components/marketing/process-steps.tsx` - font-extrabold H2
- `components/marketing/cta-section.tsx` - font-extrabold H2
- `components/marketing/case-study-teaser.tsx` - font-extrabold H2
- `app/[locale]/page.tsx` - Use section-alt
- `app/[locale]/about/page.tsx` - Use section-alt, font-extrabold
- `app/[locale]/services/page.tsx` - Use section-alt
- `app/[locale]/services/[slug]/page.tsx` - Use section-alt, font-extrabold
- `app/[locale]/industries/page.tsx` - Use section-alt, font-extrabold
- `app/[locale]/industries/[slug]/page.tsx` - Use section-alt, font-extrabold
- `app/[locale]/certifications/page.tsx` - Use section-alt, font-extrabold
- `app/[locale]/contact/page.tsx` - font-extrabold H2

### Visual Differences (Light vs Dark)

| Element         | Light Theme                   | Dark Theme                                   |
| --------------- | ----------------------------- | -------------------------------------------- |
| Hero Background | Clean gradient + subtle blobs | Deep gradient + vibrant glowing blobs        |
| Section Alt     | Subtle gray background        | Dark surface + radial gradient overlay       |
| H2 Headings     | font-extrabold, crisp         | font-extrabold, slight glow potential        |
| Cards           | White + soft border + shadow  | Glass effect + backdrop blur + glow on hover |
| Buttons         | Solid + subtle shadow         | Solid + glow effect                          |

### Quality Gates Status

- [x] Light theme feels clean, crisp, professional
- [x] Dark theme feels glassy, glowing, premium
- [x] All colors from brand palette
- [x] Typography uses Lufga (font-display/font-sans)
- [x] `pnpm lint` passes
- [x] `pnpm typecheck` passes
- [x] `pnpm build` passes (37 static pages)

---

## Phase 4: Smart Quote Wizard + Lead Capture

**Date**: 2026-02-03
**Commit**: (current)

### Summary

Implemented multi-step Quote Wizard for capturing qualified B2B leads. Features include UTM tracking end-to-end, email notifications via Resend, anti-spam measures (honeypot + rate limiting), and Supabase database storage.

### Database Schema (`public.leads`)

```sql
CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  contact_name text,
  contact_email text NOT NULL,
  contact_phone text,
  service_interest text NOT NULL,
  cargo_data jsonb DEFAULT '{}',
  route_data jsonb DEFAULT '{}',
  status text NOT NULL DEFAULT 'new',
  utm jsonb DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX idx_leads_status ON public.leads (status);
CREATE INDEX idx_leads_service_interest ON public.leads (service_interest);
CREATE INDEX idx_leads_email ON public.leads (contact_email);
```

### Quote Wizard Flow

```
Step 1: Service Selection
├── International Shipping
├── Domestic Shipping
├── Project / Special Cargo
├── Hazardous Materials (B3)
└── Medical / Pharmaceutical

Step 2: Route Information
├── Origin (city/location)
├── Destination (city/location)
├── Estimated shipping date
└── Recurring shipment option

Step 3: Cargo Details
├── Description (required)
├── Weight & dimensions
├── Quantity
├── Estimated value
├── Special requirements (chips)
└── Service-specific fields (B3, Medical)

Step 4: Contact + Estimate
├── Company name (required)
├── Contact person
├── Email (required)
├── Phone
├── Preferred contact method
├── Estimate display (rule-based)
└── Submit
```

### Estimate Calculation Rules (Dummy)

| Service Type    | Min (IDR)  | Max (IDR)   |
| --------------- | ---------- | ----------- |
| International   | 5,000,000  | 50,000,000  |
| Domestic        | 500,000    | 10,000,000  |
| Project/Special | 10,000,000 | 100,000,000 |
| B3 (Hazardous)  | 8,000,000  | 80,000,000  |
| Medical         | 3,000,000  | 30,000,000  |

_Note: These are placeholder values. Actual quotes require review by sales team._

### UTM Tracking

**Captured Parameters:**

- `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`
- `gclid` (Google Ads), `fbclid` (Facebook Ads)

**Behavior:**

- Captured on page load via URL parameters
- Persisted in localStorage for 30 days
- URL params override stored params
- Submitted with lead data to Supabase

### Anti-Spam Measures

1. **Honeypot Field**: Hidden `website` field that bots fill automatically
2. **Rate Limiting**: 5 submissions per minute per IP address

### Email Notifications (Resend)

1. **User Confirmation**: Sent to lead's email with request summary
2. **Internal Notification**: Sent to sales/marketing team

_Note: If Resend is not configured, lead is still saved. Emails are logged as warnings._

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Resend
RESEND_API_KEY=re_your_api_key
EMAIL_FROM_ADDRESS=noreply@ugcargo.co.id
INTERNAL_NOTIFICATION_EMAIL=sales@ugcargo.co.id,marketing@ugcargo.co.id
```

### Files Created

**Core Infrastructure:**

- `supabase/migrations/20260203_create_leads_table.sql` - Database migration
- `lib/supabase/server.ts` - Server-side Supabase client
- `lib/supabase/index.ts` - Exports
- `lib/email/index.ts` - Resend email service
- `lib/rate-limit.ts` - Rate limiting utility
- `lib/utm/index.ts` - UTM capture utility
- `lib/validations/quote.ts` - Zod schemas

**Components:**

- `components/providers/utm-provider.tsx` - UTM capture provider
- `components/quote/quote-wizard.tsx` - Main wizard component
- `components/quote/quote-success.tsx` - Success screen
- `components/quote/steps/step1-service.tsx` - Service selection
- `components/quote/steps/step2-route.tsx` - Route info
- `components/quote/steps/step3-cargo.tsx` - Cargo details
- `components/quote/steps/step4-contact.tsx` - Contact + estimate

**Pages:**

- `app/[locale]/quote/page.tsx` - Quote page
- `app/[locale]/quote/actions.ts` - Server action

### How to Test

```bash
# 1. Set up Supabase
# - Create project at supabase.com
# - Run migration: supabase db push (or apply via SQL editor)
# - Copy URL and service role key to .env.local

# 2. Set up Resend (optional)
# - Create account at resend.com
# - Get API key
# - Add to .env.local

# 3. Test the wizard
# Visit: http://localhost:3000/en/quote?utm_source=test&utm_campaign=demo

# 4. Check database
# - Go to Supabase Table Editor > leads
# - Verify UTM data is captured
```

### Quality Gates Status

- [x] Quote wizard end-to-end (submit → Supabase)
- [x] UTM parameters captured and stored
- [x] Service role key not exposed to client
- [x] Honeypot anti-spam implemented
- [x] Rate limiting implemented
- [x] Email notifications (graceful degradation)
- [x] `pnpm lint` passes
- [x] `pnpm typecheck` passes
- [x] `pnpm build` passes

---

## Next Steps (Future Phases)

### Phase 5: CMS Integration

- Content management setup
- Blog/news section
- Dynamic service pages

### Phase 6: Performance & Analytics

- Image optimization
- Core Web Vitals tuning
- Google Analytics integration
- Performance monitoring

---

## Phase 5: Cinematic Experimental UI Foundation

**Date**: 2026-02-04
**Commit**: (current)

### Summary

Transformed the website from a standard company profile into a cinematic industrial experience. Implemented progressive enhancement with 3D visuals (desktop), scroll-driven animations, and depth-based design system while maintaining accessibility and mobile performance.

### Design Philosophy Applied

1. **Depth Over Flat** - No flat SaaS template aesthetics
2. **Motion Explains Meaning** - Every animation serves a purpose (process, scale, precision)
3. **Progressive Enhancement** - Desktop: full experience, Mobile: simplified elegance
4. **Trust First** - No scroll hijacking, clear navigation, no hidden menus

### Core Infrastructure

#### Zustand UI State Store (`lib/stores/ui-store.ts`)

- Device detection: isMobile, isTablet, isDesktop
- Feature flags: supportsWebGL, prefersReducedMotion
- Scroll tracking: scrollY, scrollDirection, scrollProgress
- Hero/Scene state coordination
- `useShouldEnhance()` hook for progressive enhancement decisions

#### Device Provider (`components/providers/device-provider.tsx`)

- Screen width detection on mount/resize
- WebGL capability detection
- Reduced motion preference detection
- Reactive Zustand store updates

#### Smooth Scroll Provider (`components/providers/smooth-scroll-provider.tsx`)

- Lenis smooth scroll integration
- Auto-disabled on mobile (native scroll)
- Auto-disabled for prefers-reduced-motion
- `scrollTo()` method for programmatic scrolling
- Scroll position sync with Zustand

### Three.js Logistics Scene (`components/three/logistics-scene.tsx`)

Abstract visualization representing global logistics:

| Component         | Purpose                                        |
| ----------------- | ---------------------------------------------- |
| LogisticsGrid     | Perspective grid = global trade infrastructure |
| RouteArc          | Animated arcs = shipping routes with pulsing   |
| FloatingContainer | Cargo containers with float animation          |
| ParticleField     | 200 particles for atmospheric depth            |
| GlassSphere       | Central sphere = global connectivity           |
| CameraController  | Subtle scroll-linked camera movement           |

**Progressive Enhancement:**

- Only renders on desktop with WebGL
- Returns null on mobile/tablet
- Respects prefers-reduced-motion

### Cinematic Components

#### HeroCinematic (`components/cinematic/hero-cinematic.tsx`)

- Full viewport with 3D background
- TextReveal: Staggered word-by-word animation
- Scroll-based parallax (desktop only)
- Gradient overlays for depth/readability
- Scroll indicator with bounce
- Falls back to blob backdrop on mobile

#### ProcessCinematic (`components/cinematic/process-cinematic.tsx`)

- Vertical timeline on mobile/tablet
- Horizontal timeline on desktop (sticky)
- GSAP ScrollTrigger for progress tracking
- Active step highlighting with glow
- Animated connecting lines

#### MetricsCinematic (`components/cinematic/metrics-cinematic.tsx`)

- AnimatedNumber: Spring-animated counters
- Cards with gradient accents
- Scroll-triggered reveals
- GSAP parallax on background

#### ServiceCardCinematic (`components/cinematic/service-card-cinematic.tsx`)

- 3D tilt effect on hover (desktop)
- Mouse-tracked rotation via Framer springs
- Glowing orb behind icon
- Animated bottom gradient line

#### CTACinematic (`components/cinematic/cta-cinematic.tsx`)

- Dark industrial background
- Animated gradient orbs
- Glass card with backdrop blur
- Parallax background
- Trust indicators (ISO, IATA, 24/7)

### CSS Enhancements (`app/globals.css`)

#### Lenis Integration

```css
html.lenis {
  height: auto;
}
.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}
```

#### New Animation Utilities

- `.animate-reveal-up`: Cubic-bezier reveal
- `.animate-reveal-scale`: Scale-in reveal
- `.stagger-1` to `.stagger-5`: Animation delays

#### Depth & Glass Layers

- `.glass-depth-1/2/3`: Progressive blur levels
- `.industrial-grid`: Brand-colored grid overlay
- `.noise-overlay`: Subtle texture
- `.text-cinematic`: Theme-aware text shadow

#### Performance

- `.gpu-accelerated`: Force GPU compositing
- `@media (prefers-reduced-motion)`: Disable all motion

### Dependencies Added

```json
{
  "gsap": "^3.x",
  "@gsap/react": "^2.x",
  "framer-motion": "^11.x",
  "three": "^0.x",
  "@react-three/fiber": "^8.x",
  "@react-three/drei": "^9.x",
  "lenis": "^1.x",
  "zustand": "^4.x"
}
```

### File Structure

```
components/
├── cinematic/
│   ├── index.ts
│   ├── hero-cinematic.tsx
│   ├── process-cinematic.tsx
│   ├── metrics-cinematic.tsx
│   ├── service-card-cinematic.tsx
│   └── cta-cinematic.tsx
├── three/
│   └── logistics-scene.tsx
├── providers/
│   ├── device-provider.tsx
│   └── smooth-scroll-provider.tsx
lib/
└── stores/
    ├── index.ts
    └── ui-store.ts
```

### How to Test

#### Desktop Experience

1. Open http://localhost:3000/en in Chrome/Firefox
2. Verify 3D scene loads in hero
3. Scroll slowly - observe parallax/reveals
4. Hover service cards - verify 3D tilt
5. Check process section timeline animation

#### Mobile Experience

1. Open in mobile viewport
2. Verify NO 3D scene (performance)
3. Verify smooth native scroll
4. Verify all content accessible
5. Check vertical process timeline

#### Reduced Motion

1. Enable "Reduce motion" in OS settings
2. Reload page
3. Verify NO animations
4. Verify all content instantly visible

#### Performance Checks

```bash
npm run build
# Lighthouse audit target:
# Desktop: Performance > 80
# Mobile: Performance > 70
```

### Quality Gates Status

- [x] Desktop: cinematic, premium feel
- [x] Mobile: fast, elegant, no broken UX
- [x] No CLS issues
- [x] No external fonts
- [x] All colors from brand palette
- [x] All motion has purpose
- [x] Reduced motion fully supported
- [x] `npm run build` passes

---

## Enhancement Cycle Phase 1-2: Playful Industrial Foundation

**Date**: 2026-02-04
**Commit**: (current)

### Summary

Initiated Enhancement Cycle to transform the "safe" UI into a more stunning, playful, and anti-mainstream experience while maintaining brand consistency, SEO strength, and accessibility. This phase establishes the motion foundations, extended design tokens, cinematic preloader, exploration mode navigation, and organic background effects.

### Design Goals

- **Premium but Playful**: Unexpected delights in micro-interactions
- **Cinematic Transitions**: Page transitions feel like movie scenes
- **Non-boring Layouts**: Visual surprise without sacrificing usability
- **Industrial yet Organic**: Grid morph + blob clusters = playful industrial

### Phase 1: Motion Foundations + Extended Tokens

#### Dependencies Added

```json
{
  "@headlessui/react": "^2.2.0",
  "react-markdown": "^10.1.0",
  "rehype-sanitize": "^6.0.0"
}
```

#### New State Store (`lib/stores/ui-playful-store.ts`)

Extended Zustand store with:

- **Preloader state**: `showPreloader`, `preloaderProgress`, `hasSeenPreloader`
- **Exploration mode**: `isExplorationMode`, `explorationTransitioning`
- **3D capabilities**: `supports3D`, `webglTier` (0-3), `gpuInfo`
- **Motion intensity**: `none | reduced | normal | enhanced`
- **Background effects**: `blobsEnabled`, `gridMorphEnabled`, `noiseEnabled`
- **Interaction tracking**: `cursorPosition`, `isPointerActive`

Utility hooks:

- `useShouldEnablePlayful()`: Determines feature enablement
- `useDetectWebGLCapabilities()`: Auto-detects GPU tier

#### Motion Utilities (`lib/motion.ts`)

GSAP + Framer Motion utility library:

**GSAP Helpers:**

- `easing`: Preset easings (cinematic, elastic, expo, back)
- `createTimeline()`: Preconfigured timeline factory
- `staggerReveal()`: Staggered element reveals
- `scrollReveal()`: ScrollTrigger-based reveals
- `parallax()`: Scroll-linked parallax effect

**Framer Motion Variants:**

- `fadeInUp`, `scaleIn`, `slideInLeft/Right`
- `blurReveal`: Premium blur-to-clear effect
- `staggerContainer`, `staggerContainerFast`
- `letterReveal`, `wordReveal`: Text animation variants

**Transition Presets:**

- `smooth`, `spring`, `springBouncy`, `springStiff`
- `cinematic`, `slow`, `pageEnter`, `pageExit`

**Micro-interactions:**

- `hoverScale`, `hoverScaleLarge`, `tapScale`, `hoverLift`, `hoverGlow`

#### Extended CSS Tokens (`app/globals.css`)

New organic background tokens:

```css
:root {
  /* Noise opacity */
  --noise-opacity-light: 0.015;
  --noise-opacity-dark: 0.03;

  /* Blob sizes */
  --blob-size-xs: 150px;
  --blob-size-sm: 250px;
  --blob-size-md: 400px;
  --blob-size-lg: 600px;
  --blob-size-xl: 800px;

  /* Grid morph */
  --grid-morph-speed: 20s;
  --grid-morph-intensity: 1;

  /* Gradients */
  --gradient-primary: linear-gradient(135deg, ...);
  --gradient-accent: linear-gradient(135deg, ...);
  --gradient-warm: linear-gradient(135deg, ...);
  --gradient-dark-surface: ...;
  --gradient-dark-glow: ...;

  /* Blob colors */
  --blob-color-primary: rgba(255, 70, 0, 0.12);
  --blob-color-accent: rgba(255, 159, 28, 0.1);
  --blob-color-secondary: rgba(227, 89, 53, 0.08);

  /* Timing */
  --timing-fast/normal/slow/cinematic
  --preloader-duration: 2s;
  --preloader-exit-duration: 0.6s;
}
```

New utility classes:

- `.noise-layer`: SVG noise texture overlay
- `.grid-morph`: Animated industrial grid (scale/skew/rotate)
- `.blob-cluster`: Container for floating blobs
- `.skeleton-*`: Playful skeleton loaders
- `.fluid-underline`: Animated hover underline
- `.hover-glow`: Dark theme glow on hover
- `.bobbing`: Float animation for icons
- `.magnetic-hover`: Magnetic cursor effect

### Phase 2: Nav Transformation + Playful Skeleton

#### Preloader (`components/core/preloader.tsx`)

Cinematic preloader inspired by Cartier/Aramco:

- GSAP timeline animation
- Logo transforms into logistics lines spreading outward
- Progress bar indicator
- Only shows once per session (Zustand persisted)
- Respects `prefers-reduced-motion`
- ~2 second duration, satisfying exit transition

#### PlayfulProvider (`components/providers/playful-provider.tsx`)

New provider that:

- Initializes WebGL capability detection
- Manages preloader lifecycle
- Coordinates with Lenis smooth scroll

#### Animated Header (`components/layout/header.tsx`)

Enhanced with:

- Scroll-based opacity/blur transitions
- Glowing progress line indicator
- Fluid underline on nav hover
- Logo micro-interaction (scale/rotate)
- Animated mobile menu (icon rotation)
- **Exploration Mode**: Nav items scatter across screen

##### Exploration Mode

Experimental navigation feature:

- Toggle via compass icon (desktop only)
- Nav items animate to scattered positions
- Full-screen backdrop with blur
- Click item or press Escape to exit
- Accessibility: optional, keyboard navigable

#### Animated Footer (`components/layout/footer.tsx`)

Enhanced with:

- Industrial grid background
- Blob cluster overlay
- Bobbing social icons
- Staggered reveal animations
- Hover shift on links

#### Blob Cluster (`components/core/blob-cluster.tsx`)

Animated gradient blobs component:

- Preset variants: `default`, `hero`, `subtle`, `footer`
- Custom blob configuration support
- Automatic disable on mobile/reduced motion
- Uses Framer Motion for smooth animation

#### Industrial Grid (`components/core/industrial-grid.tsx`)

Animated grid background:

- GSAP ScrollTrigger integration
- Scale/skew transforms on scroll
- Variants: `default`, `subtle`, `intense`
- Parallax-capable via `ScrollGrid` component

#### Skeleton Loaders (`components/core/skeleton.tsx`)

Playful loading states:

- `Skeleton`: Base with shimmer
- `TextSkeleton`: Line placeholders
- `CardSkeleton`: Card loading state
- `AvatarSkeleton`: Circle placeholder
- `GridSkeleton`: Grid of skeletons
- `HeroSkeleton`: Full hero placeholder
- `PageSkeleton`: Complete page loading
- `skeleton-playful`: Blob-pulse variant

### File Structure

```
components/
├── core/
│   ├── index.ts
│   ├── preloader.tsx
│   ├── blob-cluster.tsx
│   ├── industrial-grid.tsx
│   └── skeleton.tsx
├── providers/
│   └── playful-provider.tsx (new)
lib/
├── motion.ts (new)
└── stores/
    └── ui-playful-store.ts (new)
```

### How to Test

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Test preloader
# - Clear session storage
# - Refresh page
# - Verify logo → lines → exit animation

# Test exploration mode (desktop)
# - Click compass icon in header
# - Verify nav items scatter
# - Click item or press Escape

# Test animations
# - Scroll through pages
# - Verify header glow line
# - Verify footer blob/grid effects
# - Verify skeleton loaders on slow network

# Test reduced motion
# - Enable OS setting
# - Verify all animations disabled
# - Content still visible/functional

# Build verification
pnpm build
```

### Quality Gates Status

- [x] Build passes (`pnpm build`)
- [x] New tokens don't conflict with existing
- [x] Preloader ≤2s, non-blocking on reduced motion
- [x] Exploration mode keyboard accessible
- [x] Blobs/grid disabled on mobile
- [x] Skeleton loaders functional
- [x] State store doesn't break existing features
- [x] Header/footer animations smooth

---

## Enhancement Cycle Phase 3: Immersive Scrollytelling

**Date**: 2026-02-04
**Commit**: (current)

### Summary

Implemented immersive scrollytelling experience for the home page. Created journey-driven narrative from "Origin" to "Destination" using GSAP scroll-driven animations, kinetic typography, 3D flip cards, and gamified metrics. All effects progressively enhanced for desktop while maintaining elegant mobile fallbacks.

### Design Philosophy

- **Narrative Journey**: Every section advances the "Origin → Destination" story
- **Scrollytelling**: Scroll position drives the story, not just triggers
- **Playful Industrial**: Grid morph + blob clusters + heat haze effects
- **Progressive Enhancement**: Desktop gets full cinematic, mobile gets elegant simplicity
- **No Scroll Hijacking**: Users control their scroll speed at all times

### Components Created

#### HeroCinematicV2 (`components/scrollytelling/hero-cinematic-v2.tsx`)

Enhanced hero with:

- **Animated Headline**: GSAP character-by-character reveal with stagger
- **Tagline Rotator**: Cycling dynamic taglines with slide animation
- **Pointer-Following Icons**: Floating Ship, Plane, Truck icons that follow cursor
- **Scroll Progress**: Animated progress indicator at bottom
- **Background Layers**: BlobCluster + IndustrialGrid

#### JourneyTimeline (`components/scrollytelling/journey-timeline.tsx`)

Aramco-style horizontal scrollytelling:

- **Desktop**: Horizontal GSAP ScrollTrigger with pinning
- **Mobile**: Vertical timeline with connecting lines
- **Origin/Destination Labels**: Narrative bookends
- **Dust Particles**: Atmospheric industrial effect
- **Step Progress**: Visual indication of active step

#### GamifiedMetrics (`components/scrollytelling/gamified-metrics.tsx`)

Dashboard-mini inspired by Shopify Globe:

- **AnimatedCounter**: Spring-physics counting animation
- **MiniBarChart**: Hover-triggered bar chart reveal (desktop)
- **TrendIndicator**: Animated percentage badges
- **Particle Effects**: Subtle floating particles
- **Globe Placeholder**: Prepared for future 3D globe

#### ServicesTeaser (`components/scrollytelling/services-teaser.tsx`)

3D flip cards:

- **3D Tilt Effect**: Mouse-tracked rotation (max 7°)
- **Flip Animation**: Click to reveal backface
- **Front Face**: Icon, title, description
- **Back Face**: Stats and features list
- **Spring Physics**: Smooth return to neutral

#### CaseStudiesCarousel (`components/scrollytelling/case-studies-carousel.tsx`)

3D perspective carousel:

- **Desktop**: 3D perspective with depth
- **Mobile**: Snap-scroll horizontal carousel
- **Auto-Advance**: Optional autoplay with pause on hover
- **Keyboard Navigation**: Arrow key support
- **Quote Cards**: Company, quote, author, metric

#### StickyCTA (`components/scrollytelling/sticky-cta.tsx`)

Contextual floating CTA:

- **Scroll-Triggered**: Appears after 800px scroll
- **Hero/Footer Aware**: Hides in those sections
- **Dismissible**: User can close, respects session
- **Mobile**: Full-width bottom bar
- **Desktop**: Floating card with backdrop blur

#### KineticText (`components/scrollytelling/kinetic-text.tsx`)

WHOISJOA-inspired typography:

- **CharacterRevealText**: Letter-by-letter animation
- **WeightTransitionText**: Medium → Bold → Black on scroll
- **ScaleRevealText**: Scale-up on reveal
- **GradientSweepText**: Gradient sweep across text
- **KineticQuote**: Testimonial-specific with quote marks
- **ScrollKineticText**: Scroll-driven word reveal

### CSS Additions (`app/globals.css`)

New scrollytelling utilities:

- `.heat-haze`: Warping heat effect
- `.backface-hidden`: 3D flip support
- `.scrollbar-hide`: Hidden scrollbar
- `.flip-card-*`: 3D flip card styles
- `.carousel-snap-*`: Scroll snap utilities
- `.kinetic-text-*`: Typography animation styles
- `.progress-line`: Animated progress indicator
- `.sticky-cta`: Positioning utilities
- `.metric-pulse`: Pulsing glow effect
- `.tilt-card-3d`: 3D tilt container
- `.dust-particle`: Atmospheric particles
- `.globe-visualization`: Globe placeholder
- `.mini-chart-bar`: Bar chart animations
- Reduced motion overrides for all effects

### SEO Enhancements

Updated `messages/en.json` and `messages/id.json`:

- **Long-tail Keywords**: 20+ industry-specific keywords
- **Enhanced Description**: B2B focus, ISO certification, delivery stats
- **Local SEO**: Jakarta, Indonesia specific terms
- **Industry Keywords**: e-commerce, manufacturing, pharmaceutical, FMCG

### Files Created

```
components/scrollytelling/
├── index.ts
├── hero-cinematic-v2.tsx
├── journey-timeline.tsx
├── gamified-metrics.tsx
├── services-teaser.tsx
├── case-studies-carousel.tsx
├── sticky-cta.tsx
└── kinetic-text.tsx
```

### Files Modified

- `app/[locale]/page.tsx` - Integrated all scrollytelling components
- `app/globals.css` - Added scrollytelling CSS utilities
- `messages/en.json` - Enhanced SEO metadata
- `messages/id.json` - Enhanced SEO metadata

### How to Test

```bash
# Run dev server
pnpm dev

# Desktop Experience
# - Open http://localhost:3000/en
# - Scroll slowly through hero
# - Observe tagline rotation
# - Move cursor near floating icons
# - Check horizontal journey timeline
# - Hover metrics for mini charts
# - Click service cards to flip
# - Navigate case studies carousel
# - Scroll past hero to see sticky CTA

# Mobile Experience
# - Open in mobile viewport
# - Verify vertical timeline
# - Verify snap-scroll carousel
# - Verify sticky CTA as bottom bar
# - Verify no performance issues

# Reduced Motion
# - Enable OS reduce motion
# - Verify all animations disabled
# - Content instantly visible

# Build verification
pnpm build
```

### Quality Gates Status

- [x] No scroll hijacking (users control scroll)
- [x] Graceful degradation on mobile
- [x] Reduced motion fully supported
- [x] 3D tilt max 7° (no motion sickness)
- [x] Lufga font-display: swap
- [x] All colors from brand palette
- [x] `pnpm build` passes
- [x] TypeScript types correct

---

## Content & SEO Implementation (Execution-Focused Copywriting)

**Date**: 2026-02-04
**Commits**:

- `d6fa1f2` - content(i18n): update bilingual copywriting ID/EN - execution-focused
- `4a275a6` - types(i18n): extend Dictionary with tracking/quote/form fields
- `30b37fb` - chore(admin): clean up TODO/placeholder comments

### Summary

Implemented execution-focused bilingual copywriting (ID/EN) and SEO improvements across all pages. Replaced generic "trusted/professional" messaging with process-focused copy that speaks to operations teams. Removed unverified numeric claims and replaced with `[FILL: ...]` placeholders.

### Design Philosophy

- **Execution over Promises**: Focus on what actually happens (PIC, status updates, docs, escalation)
- **No Fake Numbers**: Replaced unverified metrics with process-focused messaging
- **Ops Team Focus**: Copy speaks to people who need certainty in their logistics
- **Clear Placeholders**: `[FILL: ...]` markers for data that needs verification

### Content Updates

#### Hero Section

- Badge: "Freight Command Center"
- Title: "Cargo & Forwarding yang Bisa Kamu Pegang Update-nya" / "Cargo & Forwarding with Updates You Can Trust"
- Subtitle: Process-focused (PIC jelas, status jelas, dokumen jelas)

#### ProofBar (Now Trust Indicators)

- Changed from certification-focused to process-focused
- Items: One PIC per shipment, Structured status updates, Clean documentation, Clear escalation path

#### Services

- Domestic → "Distribusi Domestik" with FTL/LTL focus
- International → "Sea & Air Freight" with timeline/doc control
- Warehouse → "Warehousing" with auditable process focus
- Consultation → "Customs & Forwarding" with lane/cost optimization

#### Industries

- Title: "Cocok untuk bisnis yang nggak bisa telat" / "For businesses that can't afford delays"
- Each industry has handling context and timeline focus

#### Process Steps

- Renamed: Request → Brief → Quote → Execution → Updates → Close
- Clear what happens at each step

#### FAQ

- Practical Q&A format (forwarder vs carrier, quick quote, tracking)
- Action-oriented answers

#### About Page

- Focus on operating standards instead of company history
- Vision: "What sets us apart" with process differentiators
- Mission: Operating standards list
- Added `compliance` section with `[FILL: ...]` placeholder

#### Contact Page

- Form helpers added for each field
- Validation messages added
- Contact info replaced with `[FILL: ...]` placeholders

#### Tracking Page (New Content)

- Full states: empty, loading, notFound, error
- Timeline labels and status descriptions
- Validation messages

#### Quote Page (New Content)

- Step names: Shipment Details, Timeline, Contact
- Field labels with helpers and placeholders
- Success/error messages

### Dictionary Type Updates

Extended `lib/i18n/dictionaries.ts`:

- `hero.micro` (optional)
- `trustIndicators` section
- `about.compliance` section
- Extended `contact.form` with helpers and validation
- `footer.headline` (optional)
- Full `tracking` section
- Full `quote` section

### Admin Cleanup

- Removed TODO comment in `app/admin/login/page.tsx`
- Renamed placeholder comment to "controls" in `app/admin/posts/page.tsx`

### Placeholders Remaining

These `[FILL: ...]` markers need verified data:

| Location                       | Placeholder                        |
| ------------------------------ | ---------------------------------- |
| `about.compliance.description` | Daftar izin/sertifikasi yang benar |
| `contact.info.address.value`   | Alamat kantor                      |
| `contact.info.phone.value`     | Nomor telepon                      |
| `contact.info.whatsapp.value`  | Nomor WhatsApp                     |
| `contact.info.email.value`     | Email                              |
| `contact.info.hours.value`     | Jam operasional                    |

### SEO Metadata Updates

| Page     | ID Title                                  | EN Title                                |
| -------- | ----------------------------------------- | --------------------------------------- |
| Root     | Jasa Cargo & Freight Forwarding Indonesia | Cargo & Freight Forwarding in Indonesia |
| About    | Tentang UGC Logistics                     | About UGC Logistics                     |
| Contact  | Kontak & Minta Penawaran Cargo            | Contact & Request a Cargo Quote         |
| Tracking | Cek Resi Cargo & Lacak Kiriman            | Track Cargo Shipment                    |
| Quote    | Minta Penawaran Cargo                     | Request a Cargo Quote                   |

### Files Modified

- `messages/id.json` - Comprehensive Indonesian copywriting update
- `messages/en.json` - Comprehensive English copywriting update
- `lib/i18n/dictionaries.ts` - Extended Dictionary type
- `app/admin/login/page.tsx` - Removed TODO comment
- `app/admin/posts/page.tsx` - Renamed placeholder comment

### Quality Gates Status

- [x] All pages have bilingual content (ID/EN parity)
- [x] No unverified numeric claims (replaced with process messaging or `[FILL]`)
- [x] No TODO/TBD/lorem in user-facing content
- [x] All pages have SEO metadata per locale
- [x] `pnpm typecheck` passes
- [x] `pnpm build` passes (105 static pages)
- [x] Commits follow conventional commit format

---
