import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | UG Cargo",
  description: "UG Cargo Admin Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Wrap in theme-light to apply CSS variables for admin interface
  return <div className="theme-light min-h-screen bg-[var(--bg)]">{children}</div>;
}
