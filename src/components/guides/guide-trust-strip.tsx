import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

function TrustSignalCard({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <article className="rounded-[1.35rem] border border-slate-200/90 bg-white px-5 py-4 shadow-[0_18px_44px_-50px_rgba(15,23,42,0.12)]">
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-400">{eyebrow}</p>
      <h2 className="mt-2 text-[1rem] font-semibold text-slate-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
      {children ? <div className="mt-3 flex flex-wrap gap-2">{children}</div> : null}
    </article>
  );
}

interface GuideTrustStripProps {
  authorName: string;
  authorRole: string;
  updatedLabel: string;
  sourceNote: string;
  methodologyPath: string;
  editorialPolicyPath: string;
  officialSourceUrl: string;
}

export function GuideTrustStrip({
  authorName,
  authorRole,
  updatedLabel,
  sourceNote,
  methodologyPath,
  editorialPolicyPath,
  officialSourceUrl,
}: GuideTrustStripProps) {
  return (
    <section aria-label="Güven sinyalleri" className="mt-6 grid gap-3 md:grid-cols-3">
      <TrustSignalCard eyebrow="Yazar" title={authorName} body={authorRole} />
      <TrustSignalCard eyebrow="Son doğrulama" title={updatedLabel} body={sourceNote} />
      <TrustSignalCard
        eyebrow="Nasıl üretildi?"
        title="Karar rehberi + resmî veri"
        body="Bu içerik tek başına gezi yazısı gibi değil; resmî kaynak, saha mantığı ve Rotamio metodolojisi birlikte okunarak yazıldı."
      >
        <Link
          href={methodologyPath}
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#fbfdfc] px-3 py-2 text-sm font-semibold text-slate-950 transition hover:border-slate-300"
        >
          Metodoloji
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
        </Link>
        <Link
          href={editorialPolicyPath}
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#fbfdfc] px-3 py-2 text-sm font-semibold text-slate-950 transition hover:border-slate-300"
        >
          Editoryal politika
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
        </Link>
        <a
          href={officialSourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#fbfdfc] px-3 py-2 text-sm font-semibold text-slate-950 transition hover:border-slate-300"
        >
          Resmî kaynak
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
        </a>
      </TrustSignalCard>
    </section>
  );
}
