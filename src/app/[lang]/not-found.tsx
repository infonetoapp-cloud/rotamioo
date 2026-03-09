import Link from "next/link";
import { defaultLocale, getLocalizedPath } from "@/lib/i18n";

export default function LocalizedNotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center justify-center px-6 py-16 text-center sm:px-8">
      <div className="rounded-full border border-[var(--line)] bg-white/80 px-4 py-2 text-sm text-[var(--petrol)] shadow-[0_14px_40px_rgba(20,32,43,0.08)]">
        Rotamio rota arşivi
      </div>
      <h1 className="mt-6 max-w-2xl font-display text-5xl leading-[0.95] tracking-[-0.04em] text-[var(--ink)] sm:text-6xl">
        Bu rota şu an yayınlanacak kadar güçlü veri üretmedi.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
        İnce içerik sayfası açmak yerine yalnızca gerçekten sinyal üreten rotaları
        yayına alıyoruz. Ana sayfaya dönüp bugün radarda olan fırsatlara bakabilirsin.
      </p>
      <Link
        href={getLocalizedPath(defaultLocale, "/")}
        className="mt-8 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-white transition-transform duration-200 hover:-translate-y-0.5"
      >
        Ana sayfaya dön
      </Link>
    </main>
  );
}
