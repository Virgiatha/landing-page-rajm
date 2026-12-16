import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-mist-50 px-5 py-24">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">404</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-ink-900 sm:text-4xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mx-auto mt-3 max-w-md text-ink-500">
          Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <Link href="/" className="mt-8 inline-block">
          <Button>Kembali ke Beranda</Button>
        </Link>
      </div>
    </main>
  );
}
