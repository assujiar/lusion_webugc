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
  return <>{children}</>;
}
