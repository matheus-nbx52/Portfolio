"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCodeBlock({
  filename,
  code,
}: {
  filename?: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard indisponível: ignora.
    }
  }

  return (
    <div className="rounded-md bg-surface-low border border-outline-variant overflow-hidden">
      <div className="px-3.5 md:px-4 py-2 md:py-2.5 border-b border-outline-variant flex items-center justify-between gap-2 md:gap-4">
        <span className="font-mono text-mono-sm text-on-surface-variant truncate">
          {filename ?? "código"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copiar código${filename ? ` de ${filename}` : ""}`}
          className="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant hover:text-primary transition-colors duration-150 shrink-0 cursor-pointer"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-accent" aria-hidden="true" />
          ) : (
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{copied ? "Copiado!" : "Copiar"}</span>
        </button>
      </div>
      <pre className="p-3.5 md:p-4 overflow-x-auto font-mono text-mono-sm text-on-surface leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
