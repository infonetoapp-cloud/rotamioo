import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affiliate Açıklama",
  description:
    "Rotamio’nun affiliate gelir modelini ve kullanıcıya nasıl şeffaf kaldığını açıklar.",
};

export default function AffiliateDisclosurePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 pb-16 pt-10 sm:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--petrol)]">
        Affiliate açıklama
      </p>
      <h1 className="mt-4 font-display text-5xl leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
        Rotamio nasıl gelir elde eder?
      </h1>
      <div className="mt-8 grid gap-4 text-[15px] leading-8 text-[var(--muted)]">
        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Rotamio bazı yönlendirmelerde affiliate komisyonu kazanabilir. Kullanıcı
          satın almayı Rotamio içinde değil, ilgili satıcı veya havayolu sitesinde
          tamamlar.
        </section>
        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Bu gelir modeli, sayfaların editöryel mantığını tek başına belirlemez.
          Rotanın yayına alınması için veri eşiği, tazelik ve açıklayıcı bağlam
          gerekir.
        </section>
        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Amaç sadece “fiyat var” demek değildir. Amaç, hangi rotanın neden ilginç
          olduğunu ve neden şimdi takip edilmesi gerektiğini göstermektir.
        </section>
      </div>
    </main>
  );
}
