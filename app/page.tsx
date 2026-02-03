import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Truck, Globe, Phone } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <header className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Utama Globalindo Cargo
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/80">
            Jasa pengiriman dan logistik terpercaya untuk kebutuhan bisnis dan personal Anda.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" variant="secondary">
              Hubungi Kami
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/20">
              Layanan Kami
            </Button>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <main className="container mx-auto flex-1 px-4 py-16">
        <h2 className="mb-12 text-center text-3xl font-bold">Layanan Kami</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <Package className="mb-2 h-10 w-10 text-primary" />
              <CardTitle>Pengiriman Domestik</CardTitle>
              <CardDescription>Layanan pengiriman ke seluruh Indonesia</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Jangkauan luas ke seluruh nusantara dengan harga kompetitif.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Globe className="mb-2 h-10 w-10 text-primary" />
              <CardTitle>Pengiriman Internasional</CardTitle>
              <CardDescription>Ekspor dan impor ke berbagai negara</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Jaringan global untuk kebutuhan ekspor-impor bisnis Anda.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Truck className="mb-2 h-10 w-10 text-primary" />
              <CardTitle>Logistik & Gudang</CardTitle>
              <CardDescription>Solusi penyimpanan dan distribusi</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Fasilitas gudang modern dengan sistem manajemen terintegrasi.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Phone className="mb-2 h-10 w-10 text-primary" />
              <CardTitle>Konsultasi</CardTitle>
              <CardDescription>Solusi logistik sesuai kebutuhan</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Tim ahli siap membantu merancang solusi logistik terbaik.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2026 Utama Globalindo Cargo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
