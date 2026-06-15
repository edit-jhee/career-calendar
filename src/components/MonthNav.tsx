"use client";

import { MONTHS } from "@/lib/constants";

interface MonthNavProps {
  activeMonth: number;
  eventCounts: Map<number, number>;
}

export default function MonthNav({ activeMonth, eventCounts }: MonthNavProps) {
  const scrollToMonth = (month: number) => {
    const el = document.getElementById(`month-${month}`);
    if (el) {
      const yOffset = -120;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-[120px] z-30 bg-[#0a0a0f]/80 backdrop-blur-sm py-2 border-b border-white/5 overflow-x-auto">
      <div className="max-w-6xl mx-auto px-4 flex gap-1">
        {MONTHS.map((label, i) => {
          const month = i + 1;
          const count = eventCounts.get(month) || 0;
          const isActive = activeMonth === month;
          return (
            <button
              key={month}
              onClick={() => scrollToMonth(month)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                isActive
                  ? "bg-indigo-500/20 text-indigo-300"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {label}
              {count > 0 && (
                <span className="ml-1 text-[10px] opacity-60">({count})</span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
