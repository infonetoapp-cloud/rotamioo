import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Metodoloji",
  description:
    "Rotamio rota sayfalarının hangi veri, yayın eşiği ve kalite sinyaliyle açıldığını açıklar.",
};

export default function MethodologyPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 pb-16 pt-10 sm:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--petrol)]">
        Metodoloji
      </p>
      <h1 className="mt-4 font-display text-5xl leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
        Rotamio hangi sayfayı neden yayına alıyor?
      </h1>
      <div className="mt-8 grid gap-4 text-[15px] leading-8 text-[var(--muted)]">
        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Rotamio doğrudan “uçak bileti arama motoru” gibi çalışmaz. Önce fiyat
          sinyalini toplar, sonra bunu rota dosyasına çevirir.
        </section>
        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Bir rota sayfası ancak yeterli örnek, tazelik ve bağlam oluşursa indexe
          açılır. Düşük örnekli veya zayıf sayfalar kullanıcıya açık kalabilir ama
          arama motoruna zorla itilmez.
        </section>
        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Değerlendirmede özellikle şunlara bakılır: örnek sayısı, son sinyal tazeliği,
          açık deal varlığı, hedef isminin netliği, fiyatın baseline ortalamaya göre
          konumu ve kullanıcının karar vermesine yardım edecek ek bağlam.
        </section>
        <section className="rounded-[28px] border border-[var(--line)] bg-white/80 p-6">
          Amacımız mümkün olduğunca çok URL üretmek değil, gerçekten “neden şimdi
          bakılmalı?” sorusuna cevap veren sayfalar üretmektir.
        </section>
      </div>
    </main>
  );
}
