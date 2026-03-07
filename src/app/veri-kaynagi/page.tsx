import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Veri Kaynağı",
  description:
    "Rotamio’da kullanılan fiyat sinyallerinin kaynağını, cache mantığını ve güncelleme yapısını açıklar.",
};

export default function DataSourcePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 pb-16 pt-10 sm:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--petrol)]">
        Veri kaynağı
      </p>
      <h1 className="mt-4 font-display text-5xl leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
        Fiyat sinyalleri nereden geliyor?
      </h1>
      <div className="mt-8 grid gap-4 text-[15px] leading-8 text-[var(--muted)]">
        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Rotamio, Travelpayouts veri katmanını kullanır ve gelen sinyalleri kendi
          veritabanında toplar. Bu yüzden sayfalar her istekte üçüncü parti API’ye
          yük bindirmez.
        </section>
        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Kısa vadeli yük için Redis cache kullanılır. Daha kalıcı karşılaştırma için
          snapshot, baseline ve deal tabloları Neon üzerinde tutulur.
        </section>
        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Bazı sayfalarda veri doğrudan canlı API önizlemesi olabilir. Bu tip sayfalar
          aynı anda herkese indexe açılmaz; önce yayın eşiği değerlendirilir.
        </section>
      </div>
    </main>
  );
}
