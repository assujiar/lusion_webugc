# Design System - Utama Globalindo Cargo

## Overview

Dual-theme design system untuk B2B logistics website dengan pendekatan:
- **Light Theme**: Clean, crisp, professional
- **Dark Theme**: Glassy, glowing, premium

---

## Brand Color Palette

| Name            | HEX       | CSS Variable              | Usage                    |
|-----------------|-----------|---------------------------|--------------------------|
| Red-Orange      | `#FF4600` | `--brand-red-orange`      | Primary action, CTA      |
| Sinopia         | `#DC2F02` | `--brand-sinopia`         | Danger, critical states  |
| Amber           | `#F58220` | `--brand-amber`           | Secondary highlight      |
| Vivid Amber     | `#FF9F1C` | `--brand-vivid-amber`     | Hover states, secondary CTA |
| Cinnabar        | `#E35935` | `--brand-cinnabar`        | Warm accent, alerts      |
| Vivid Tangerine | `#FF6B33` | `--brand-vivid-tangerine` | Gradients, warm CTA      |
| Space Black     | `#0B1220` | `--brand-space-black`     | Dark base                |
| Midnight Navy   | `#0F1A2D` | `--brand-midnight-navy`   | Dark surfaces            |
| White           | `#FFFFFF` | `--brand-white`           | Light base               |

### Gradient Combinations
```css
/* Primary gradient */
background: linear-gradient(135deg, #FF4600, #FF6B33);

/* Accent gradient */
background: linear-gradient(135deg, #F58220, #FF9F1C);

/* Dark hero gradient */
background: linear-gradient(135deg, #0B1220 0%, #0F1A2D 50%, #162238 100%);
```

---

## Typography

### Font Family: Lufga

Loaded via `next/font/local` untuk optimal performance.

| Variable         | Usage                          | Weights      |
|------------------|--------------------------------|--------------|
| `font-sans`      | Body, UI, labels, buttons      | 400-600      |
| `font-display`   | H1-H6, hero, large display     | 700-900      |

### Weight Scale

| Style      | Weight | Usage                        |
|------------|--------|------------------------------|
| Thin       | 100    | Decorative only              |
| ExtraLight | 200    | Large display, subtle        |
| Light      | 300    | Secondary text               |
| Regular    | 400    | Body text, paragraphs        |
| Medium     | 500    | Labels, nav items            |
| SemiBold   | 600    | Buttons, emphasis            |
| Bold       | 700    | H3-H6, subheadings           |
| ExtraBold  | 800    | H2, section titles           |
| Black      | 900    | H1, hero headlines           |

### Typography Rules

```html
<!-- Headings: font-display, weight ≥700 -->
<h1 class="font-display font-black">Hero Title</h1>
<h2 class="font-display font-extrabold">Section Title</h2>
<h3 class="font-display font-bold">Card Title</h3>

<!-- Body: font-sans, weight 400-600 -->
<p class="font-sans font-normal">Body paragraph</p>
<span class="font-sans font-medium">Label text</span>
<button class="font-sans font-semibold">Button</button>
```

### Responsive Font Sizes (Base Layer)

| Element | Mobile    | SM+       | LG+       |
|---------|-----------|-----------|-----------|
| H1      | 2.25rem   | 3rem      | 3.75rem   |
| H2      | 1.875rem  | 2.25rem   | -         |
| H3      | 1.5rem    | 1.875rem  | -         |
| H4      | 1.25rem   | 1.5rem    | -         |
| H5      | 1.125rem  | 1.25rem   | -         |
| H6      | 1rem      | 1.125rem  | -         |
| Body    | 1rem      | -         | -         |

---

## Theme Tokens

### Semantic Variables

| Token                    | Light Theme      | Dark Theme                  |
|--------------------------|------------------|-----------------------------|
| `--bg`                   | `#FFFFFF`        | `#0B1220`                   |
| `--bg-subtle`            | `#F8F9FA`        | `#0F1A2D`                   |
| `--text`                 | `#0B1220`        | `#F8F9FA`                   |
| `--text-secondary`       | `#495057`        | `#DEE2E6`                   |
| `--text-muted`           | `#6C757D`        | `#ADB5BD`                   |
| `--surface-card`         | `#FFFFFF`        | `rgba(15, 26, 45, 0.6)`     |
| `--border-default`       | `#DEE2E6`        | `rgba(255, 255, 255, 0.1)`  |
| `--brand-primary`        | `#FF4600`        | `#FF4600`                   |
| `--brand-primary-hover`  | `#DC2F02`        | `#FF6B33`                   |

### Shadow System

**Light Theme** - Subtle, crisp shadows:
```css
--shadow-sm: 0 1px 3px 0 rgba(11, 18, 32, 0.08);
--shadow-md: 0 4px 6px -1px rgba(11, 18, 32, 0.08);
--shadow-lg: 0 10px 15px -3px rgba(11, 18, 32, 0.08);
```

**Dark Theme** - Glow effects with orange accent:
```css
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.4), 0 0 15px -3px rgba(255, 70, 0, 0.05);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.4), 0 0 30px -5px rgba(255, 70, 0, 0.1);
--glow-primary: 0 0 20px rgba(255, 70, 0, 0.3);
```

---

## Component Classes

### Buttons

| Class           | Usage                          |
|-----------------|--------------------------------|
| `.btn`          | Base button styles             |
| `.btn-sm/md/lg` | Size variants                  |
| `.btn-primary`  | Primary CTA (orange)           |
| `.btn-secondary`| Secondary action (subtle)      |
| `.btn-ghost`    | Minimal, transparent           |

```html
<button class="btn btn-md btn-primary">Get Quote</button>
<button class="btn btn-md btn-secondary">Learn More</button>
<button class="btn btn-sm btn-ghost">Cancel</button>
```

**Theme Behavior**:
- Light: Solid backgrounds, subtle hover shadows
- Dark: Glow effects, intensified on hover

### Cards/Surfaces

| Class           | Usage                          |
|-----------------|--------------------------------|
| `.surface-card` | Standard card container        |
| `.surface-glass`| Glass-morphism effect          |

```html
<div class="surface-card p-6">
  <!-- Card content -->
</div>
```

**Theme Behavior**:
- Light: White background, subtle border, soft shadow
- Dark: Glass effect with `backdrop-filter: blur(12px)`, glow on hover

### Inputs

| Class         | Usage                          |
|---------------|--------------------------------|
| `.input-field`| Form inputs, textareas         |

```html
<input class="input-field" placeholder="Enter text" />
```

**Theme Behavior**:
- Light: Clean borders, orange focus ring
- Dark: Glass background, glow focus effect

### Chips/Badges

| Class         | Usage                          |
|---------------|--------------------------------|
| `.chip`       | Tags, labels, badges           |
| `.chip-primary`| Highlighted chip (orange)     |
| `.chip-accent` | Accent chip (amber)           |

```html
<span class="chip">Standard</span>
<span class="chip chip-primary">Featured</span>
```

### Navbar

| Class    | Usage                          |
|----------|--------------------------------|
| `.navbar`| Sticky header navigation       |

**Theme Behavior**:
- Light: `rgba(255, 255, 255, 0.85)`, blur 12px
- Dark: `rgba(11, 18, 32, 0.75)`, blur 20px

### Hero Section

| Class          | Usage                          |
|----------------|--------------------------------|
| `.hero-section`| Full-width hero container      |
| `.blob-backdrop`| Animated gradient blobs       |

**Theme Behavior**:
- Light: Clean gradient, subtle pattern, very subtle blobs
- Dark: Deep gradient with radial orange glow overlay, vibrant animated blobs

```html
<section class="hero-section">
  <div class="blob-backdrop" aria-hidden="true" />
  <!-- Hero content -->
</section>
```

### Section Backgrounds

| Class          | Usage                          |
|----------------|--------------------------------|
| `.section-alt` | Alternating section background |
| `.page-stage`  | Rounded page container (light) |

**Theme Behavior**:
- `.section-alt`:
  - Light: Simple `--bg-subtle` background
  - Dark: Background with subtle radial gradient overlays
- `.page-stage`:
  - Light: Rounded corners, gradient background, inset shadow
  - Dark: No special styling (content flows naturally)

```html
<section class="section-alt relative py-20">
  <div class="container-custom relative z-10">
    <!-- Content -->
  </div>
</section>
```

---

## Utility Classes

### Layout

| Class              | Description                    |
|--------------------|--------------------------------|
| `.container-custom`| Max-width container (1280px)   |
| `.divider`         | Horizontal line separator      |
| `.divider-gradient`| Gradient fade separator        |

### Visual Effects

| Class             | Description                    |
|-------------------|--------------------------------|
| `.text-gradient`  | Orange gradient text           |
| `.gradient-border`| Gradient border effect         |
| `.glow-primary`   | Orange glow (dark only)        |
| `.glow-accent`    | Amber glow (dark only)         |

### Background Patterns

| Class             | Description                    |
|-------------------|--------------------------------|
| `.bg-grid-pattern`| 40px grid lines                |
| `.bg-dots-pattern`| 20px dot pattern               |

### Animations

| Class                | Description                    |
|----------------------|--------------------------------|
| `.animate-fade-in`   | Fade in from below             |
| `.animate-slide-up`  | Slide up with fade             |
| `.animate-pulse-glow`| Pulsing glow (dark only)       |
| `.animate-gradient`  | Shifting gradient background   |

---

## Border Radius Scale

| Variable       | Value    | Usage                  |
|----------------|----------|------------------------|
| `--radius-sm`  | 0.375rem | Small elements         |
| `--radius-md`  | 0.5rem   | Buttons (light)        |
| `--radius-lg`  | 0.75rem  | Cards (light)          |
| `--radius-xl`  | 1rem     | Cards (dark)           |
| `--radius-full`| 9999px   | Pills, chips           |

**Theme Differences**:
- Light: Slightly sharper corners (`0.5rem` buttons, `0.75rem` cards)
- Dark: Rounder corners (`0.625rem` buttons, `1rem` cards)

---

## Z-Index Scale

| Layer       | Value | Usage                  |
|-------------|-------|------------------------|
| Base        | 0     | Default content        |
| Dropdown    | 10    | Dropdown menus         |
| Sticky      | 20    | Sticky elements        |
| Fixed       | 30    | Fixed positioning      |
| Modal       | 40    | Modal overlays         |
| Navbar      | 50    | Navigation header      |
| Tooltip     | 60    | Tooltips               |

---

## Accessibility

### Focus States
```css
:focus-visible {
  outline: none;
  ring: 2px solid var(--ring-default);
  ring-offset: 2px;
}
```

### Color Contrast
- Text on light bg: `#0B1220` on `#FFFFFF` = 18.1:1 (AAA)
- Text on dark bg: `#F8F9FA` on `#0B1220` = 17.5:1 (AAA)
- Primary on white: `#FF4600` on `#FFFFFF` = 4.5:1 (AA)

### Semantic Structure
- Single `<h1>` per page
- Proper heading hierarchy
- Skip links for navigation
- ARIA labels where needed

---

## Marketing Components

Reusable components di `/components/marketing/`:

| Component          | Description                           |
|--------------------|---------------------------------------|
| `Hero`             | Hero section dengan badge, CTAs       |
| `ProofBar`         | Certification badges strip            |
| `MetricsStrip`     | Key metrics display (4 columns)       |
| `ServiceCard`      | Service dengan icon dan features      |
| `IndustryCard`     | Industry card dengan icon             |
| `ProcessSteps`     | Step-by-step process (numbered)       |
| `FAQ`              | Accordion FAQ component               |
| `CTASection`       | CTA dengan gradient background        |
| `CaseStudyTeaser`  | Testimonial/case study cards          |
| `SectionHeader`    | Consistent section titles             |

### Usage Pattern
```tsx
import { Hero, ProofBar, MetricsStrip } from "@/components/marketing";

<Hero
  badge={{ icon: TruckIcon, text: "Trusted" }}
  title="Ship with Confidence"
  titleHighlight="Confidence"
  subtitle="Your logistics partner"
  primaryCta={{ text: "Get Quote", href: "/contact" }}
/>
```

---

## File Structure

```
app/globals.css          # All theme tokens & component styles
components/fonts/lufga.ts # Font configuration
components/marketing/    # Marketing page components
lib/i18n/               # Translation dictionaries
```

---

## Quick Reference

### Must-Use Rules
1. **Headings**: `font-display font-bold` (min weight 700)
2. **Body**: `font-sans font-normal` (weight 400-600)
3. **Primary CTA**: `.btn.btn-primary`
4. **Cards**: `.surface-card`
5. **Inputs**: `.input-field`

### Theme Classes
- `.theme-light` - Clean, professional
- `.theme-dark` - Glassy, glowing

### Color Usage
- Primary actions: `--brand-primary` (#FF4600)
- Hover states: `--brand-primary-hover`
- Accents: `--brand-amber`, `--brand-vivid-amber`
- Danger: `--brand-sinopia` (#DC2F02)
