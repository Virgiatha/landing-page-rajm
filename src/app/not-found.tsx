import { Button } from "@/components/ui/Button";
import { LabelPill } from "@/components/ui/LabelPill";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-24">
      <div className="flex max-w-[560px] flex-col items-center text-center">
        <LabelPill icon={<Compass className="h-3 w-3" strokeWidth={2.2} />}>Halaman 404</LabelPill>
        <h1 className="mt-4 text-balance font-display text-display font-medium text-on-surface">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 max-w-[440px] text-pretty text-body-lg text-on-surface-variant">
          Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <Button href="/" variant="primary" tone="light" className="mt-8">
          Kembali ke Beranda
        </Button>
      </div>
    </main>
  );
}
