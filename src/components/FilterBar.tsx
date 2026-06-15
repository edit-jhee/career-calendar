"use client";

import { JobCategory, EventType } from "@/lib/types";
import { JOB_CATEGORIES, EVENT_TYPES } from "@/lib/constants";

interface FilterBarProps {
  selectedJobs: JobCategory[];
  selectedTypes: EventType[];
  onJobToggle: (job: JobCategory) => void;
  onTypeToggle: (type: EventType) => void;
  onClearAll: () => void;
}

export default function FilterBar({
  selectedJobs,
  selectedTypes,
  onJobToggle,
  onTypeToggle,
  onClearAll,
}: FilterBarProps) {
  const hasFilters = selectedJobs.length > 0 || selectedTypes.length > 0;

  return (
    <div className="sticky top-0 z-40 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/5 py-4">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-gray-400">필터</h3>
          {hasFilters && (
            <button
              onClick={onClearAll}
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
            >
              초기화
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {JOB_CATEGORIES.map(({ key, label, color }) => {
            const active = selectedJobs.includes(key);
            return (
              <button
                key={key}
                onClick={() => onJobToggle(key)}
                className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all"
                style={{
                  borderColor: active ? color : "rgba(255,255,255,0.1)",
                  backgroundColor: active ? `${color}20` : "transparent",
                  color: active ? color : "#888",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2">
          {EVENT_TYPES.map(({ key, label, emoji }) => {
            const active = selectedTypes.includes(key);
            return (
              <button
                key={key}
                onClick={() => onTypeToggle(key)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  active
                    ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-300"
                    : "border-white/10 text-gray-500 hover:text-gray-300"
                }`}
              >
                {emoji} {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
