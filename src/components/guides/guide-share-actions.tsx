"use client";

import { Check, Facebook, Link2, Mail, Twitter } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Props {
  shareTitle: string;
  shareUrl: string;
}

export function GuideShareActions({ shareTitle, shareUrl }: Props) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);

      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      window.prompt("Linki kopyala:", shareUrl);
    }
  }

  const buttonClassName =
    "flex h-8 w-8 items-center justify-center rounded-full border border-white/16 bg-white/8 text-white/90 transition hover:bg-white/14";

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/6 px-3 py-2">
      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/68">Paylaş</span>
      <a
        href={`https://x.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="X üzerinde paylaş"
        className={buttonClassName}
      >
        <Twitter className="h-4 w-4" strokeWidth={1.9} />
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook üzerinde paylaş"
        className={buttonClassName}
      >
        <Facebook className="h-4 w-4" strokeWidth={1.9} />
      </a>
      <a
        href={`mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareUrl)}`}
        aria-label="E-posta ile paylaş"
        className={buttonClassName}
      >
        <Mail className="h-4 w-4" strokeWidth={1.9} />
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Bağlantıyı kopyala"
        className={`${buttonClassName} ${copied ? "border-emerald-300/45 bg-emerald-300/16 text-white" : ""}`}
      >
        {copied ? <Check className="h-4 w-4" strokeWidth={2.2} /> : <Link2 className="h-4 w-4" strokeWidth={1.9} />}
      </button>
    </div>
  );
}
