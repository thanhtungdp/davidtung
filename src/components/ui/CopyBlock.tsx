"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** A text block with a copy button, for commands and prompts meant to be pasted. */
export function CopyBlock({
  text,
  label,
  copyLabel,
  copiedLabel,
  maxHeight,
}: {
  text: string;
  label: string;
  copyLabel: string;
  copiedLabel: string;
  maxHeight?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers or insecure origins: fall back to a hidden textarea.
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="overflow-hidden rounded-[1.25rem] bg-neutral-950 text-white shadow-xl">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 py-2 pl-5 pr-2">
        <span className="text-xs font-semibold text-white/60">{label}</span>
        <button
          type="button"
          onClick={copy}
          className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${
            copied ? "bg-white/15 text-white" : "bg-brand text-white hover:bg-brand-strong"
          }`}
          aria-live="polite"
        >
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <pre
        className="overflow-auto whitespace-pre-wrap break-words p-5 font-mono text-[13px] leading-relaxed text-white/90 sm:text-sm"
        style={maxHeight ? { maxHeight } : undefined}
      >
        {text}
      </pre>
    </div>
  );
}
