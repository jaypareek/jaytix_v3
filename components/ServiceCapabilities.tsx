"use client";
import { useState } from "react";

type Props = {
  covers: [string, string][];
};

export default function ServiceCapabilities({ covers }: Props) {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>(() => ({
    [covers[0]?.[0] ?? ""]: true,
    [covers[1]?.[0] ?? ""]: true,
  }));
  const [allExpanded, setAllExpanded] = useState(false);

  function toggleOne(title: string) {
    setOpenMap((prev) => ({ ...prev, [title]: !prev[title] }));
  }

  function toggleAll() {
    const next = !allExpanded;
    setAllExpanded(next);
    const updated: Record<string, boolean> = {};
    for (const [title] of covers) {
      updated[title] = next;
    }
    setOpenMap(updated);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="h-display text-2xl md:text-3xl">What we cover ({covers.length} Capabilities)</h2>
          <p className="mt-1 text-sm text-muted">Tap any service card below to inspect full details.</p>
        </div>
        <button
          type="button"
          onClick={toggleAll}
          className="rounded-full border border-line bg-panel px-4 py-2 text-xs font-semibold text-text transition-colors hover:border-[#1746d6]"
        >
          {allExpanded ? "Collapse all details" : "Expand all 12 capabilities"}
        </button>
      </div>

      <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
        {covers.map(([title, desc]) => {
          const isOpen = Boolean(openMap[title]);
          return (
            <li
              key={title}
              className={`overflow-hidden rounded-2xl border transition-all ${
                isOpen
                  ? "border-[#1746d6] bg-gradient-to-br from-[#1746d6] to-[#0f2f94] text-white shadow-lg"
                  : "border-line bg-panel text-text hover:border-[#1746d6]"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleOne(title)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
              >
                <span className="h-display text-base font-bold">{title}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-transform ${
                    isOpen ? "rotate-45 bg-white/20 text-white" : "bg-ink text-[#1746d6] border border-line"
                  }`}
                >
                  +
                </span>
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-sm leading-relaxed text-blue-50">
                  {desc}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
