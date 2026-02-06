# ADR 0004 – State Management

**Status:** Disetujui, 2026‑02‑06

## Konteks

Redesign UGC membutuhkan penyimpanan state global: status preloader, active section, prefersReducedMotion, theme, dan menu navigation. Beberapa opsi: React Context, Redux Toolkit, MobX, Recoil, Zustand.

## Keputusan

1. Gunakan **Zustand** sebagai library state management global. File store disimpan di `lib/stores/ui-store.ts`.
2. Store ini memuat properti: `immersiveMode` (feature flag), `isPreloaderDone`, `prefersReducedMotion`, `activeSection`, `theme`, `navOpen`, `utmParams`.
3. Akses store melalui hook `useUIStore()` di komponen client. Jangan menyimpan data berat; gunakan server data fetch di server component.
4. Untuk forms, gunakan local state/React Hook Form; global store tidak diperlukan.

## Alasan

* Zustand ringan (1–2 KB), sederhana, tidak memerlukan provider wrapper; cocok untuk UI state.
* Redux Toolkit memerlukan boilerplate dan middleware; overkill untuk UI state terbatas.
* React Context saja memerlukan mempropagasi state ke banyak komponen; memicu re-render.

## Konsekuensi

* Developer perlu familiar dengan API `create` dan store pattern; namun sangat sederhana.
* Jangan menyimpan data persisten (UTM) tanpa sinkronisasi; manage via localStorage if necessary.

## Catatan

Jika state complexity bertambah (e.g., caching API data), evaluasi integrasi dengan TanStack Query atau perubahan ke Redux Toolkit.