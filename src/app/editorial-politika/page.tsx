import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Editoryal Politika",
  description:
    "Rotamio rehberlerinin kim tarafından, hangi veri mantığıyla ve hangi şeffaflık ilkeleriyle yazıldığını açıklar.",
};

export default function EditorialPolicyPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 pb-16 pt-10 sm:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--petrol)]">
        Editoryal politika
      </p>
      <h1 className="mt-4 font-display text-5xl leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
        Rotamio rehberleri nasıl yazılır?
      </h1>

      <div className="mt-8 grid gap-4 text-[15px] leading-8 text-[var(--muted)]">
        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Rehberler tek başına “gezilecek yerler listesi” mantığında üretilmez. Amaç, özellikle ilk geliş, havalimanı
          ulaşımı, bagaj, bütçe ve zaman baskısı gibi anlarda doğru kararı hızlandırmaktır.
        </section>

        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Her rehberde üç katman birlikte okunur: resmî kaynaklar, saha mantığı ve editoryal karar çerçevesi.
          Elimizde yeterli veri yoksa net öneri veriyor gibi davranmayız; belirsizliği açıkça yazarız.
        </section>

        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Affiliate bağlantılar olabilir; ancak affiliate yerleşimi tek başına “en iyi seçenek” kararını belirlemez.
          Karar mantığı önce kullanıcı sürtünmesini azaltma hedefinden, sonra veri ve bağlamdan gelir.
        </section>

        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Fiyat, saat ve ulaşım gibi oynak bilgiler mümkün olduğunca son doğrulama tarihiyle birlikte verilir. Eski veya
          şüpheli veri görüldüğünde rehber ya güncellenir ya da daha ihtiyatlı yazılır.
        </section>

        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Daha detaylı veri mantığı için{" "}
          <Link href="/metodoloji" className="font-semibold text-[var(--ink)] underline underline-offset-4">
            metodoloji sayfasını
          </Link>{" "}
          ve gelir modeli için{" "}
          <Link href="/affiliate-aciklama" className="font-semibold text-[var(--ink)] underline underline-offset-4">
            affiliate açıklamasını
          </Link>{" "}
          açabilirsin.
        </section>
      </div>
    </main>
  );
}
