# Utama Globalindo Cargo - Website

Website resmi Utama Globalindo Cargo - jasa pengiriman dan logistik terpercaya.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Validation**: Zod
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

5. Buka [http://localhost:3000](http://localhost:3000)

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
├── app/                    # Next.js App Router pages
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── layout/            # Layout components (header, footer, etc)
│   └── shared/            # Shared/reusable components
├── lib/
│   ├── utils.ts           # Utility functions
│   ├── env.ts             # Environment validation
│   └── validations/       # Zod schemas
├── styles/                # Additional styles
├── content/               # MDX content (for future use)
├── public/                # Static assets
└── .github/workflows/     # CI/CD workflows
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
