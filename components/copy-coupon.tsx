"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

/*
  Um toque: copia o cupom e abre o site. Continua sendo um link comum, então sem JS ainda leva ao site.
*/
export function CopyCoupon({ code, href }: { code: string; href: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        navigator.clipboard?.writeText(code).then(() => setCopied(true), () => {});
      }}
      className="flex h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-cream text-[0.95rem] font-semibold text-espresso transition-[opacity,scale] duration-300 hover:opacity-90 active:scale-[0.97]"
    >
      {copied ? <Check className="size-[18px]" aria-hidden="true" /> : null}
      {copied ? "Cupom copiado" : "Copiar cupom e ir ao site"}
      {!copied && <ArrowUpRight className="size-[18px]" aria-hidden="true" />}
      <span className="sr-only"> (abre em nova aba)</span>
      <span aria-live="polite" className="sr-only">
        {copied ? `Cupom ${code} copiado` : ""}
      </span>
    </a>
  );
}
