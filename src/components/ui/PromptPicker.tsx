"use client";

import { useState } from "react";
import { CopyBlock } from "./CopyBlock";

/** Pick a starting point (e.g. with or without Hermes) and get the matching prompt to copy. */
export function PromptPicker({
  options,
  copyLabel,
  copiedLabel,
}: {
  options: { label: string; hint: string; prompt: string }[];
  copyLabel: string;
  copiedLabel: string;
}) {
  const [active, setActive] = useState(0);
  const current = options[active];

  return (
    <div>
      <div role="tablist" className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-elev p-1">
        {options.map((o, i) => (
          <button
            key={o.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`h-10 rounded-full px-5 text-sm font-semibold transition-colors ${
              i === active ? "bg-invert text-invert-fg" : "text-muted hover:text-fg"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">{current.hint}</p>
      <div className="mt-4" role="tabpanel">
        <CopyBlock text={current.prompt} label="Prompt" copyLabel={copyLabel} copiedLabel={copiedLabel} />
      </div>
    </div>
  );
}
