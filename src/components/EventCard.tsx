import { CalendarEvent } from "@/lib/types";
import { JOB_CATEGORIES, EVENT_TYPES } from "@/lib/constants";
import { getDdayLabel, getDdayColor } from "@/lib/utils";

interface EventCardProps {
  event: CalendarEvent;
}

export default function EventCard({ event }: EventCardProps) {
  const ddayLabel = getDdayLabel(event.deadline);
  const ddayColorClass = getDdayColor(event.deadline);
  const eventType = EVENT_TYPES.find((t) => t.key === event.type);

  return (
    <div
      className={`group relative bg-[#1a1a2e] rounded-xl p-5 border border-white/5 hover:border-white/10 transition-all ${
        event.importance === "high" ? "ring-1 ring-indigo-500/20" : ""
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-gray-400">
          {eventType?.emoji} {eventType?.label}
        </span>
        {ddayLabel && (
          <span
            className={`text-xs font-bold px-2 py-0.5 rounded-full ${ddayColorClass}`}
          >
            {ddayLabel}
          </span>
        )}
      </div>

      <h4 className="text-base font-semibold text-white mb-2 group-hover:text-indigo-300 transition-colors">
        {event.url ? (
          <a href={event.url} target="_blank" rel="noopener noreferrer">
            {event.title}
          </a>
        ) : (
          event.title
        )}
      </h4>

      <p className="text-sm text-gray-400 mb-3">{event.desc}</p>

      <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
        {event.period && <span>📅 {event.period}</span>}
        {event.location && <span>📍 {event.location}</span>}
        {event.deadline && <span>⏰ ~{event.deadline}</span>}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {event.jobs.map((job) => {
          const jobInfo = JOB_CATEGORIES.find((j) => j.key === job);
          return (
            <span
              key={job}
              className="px-2 py-0.5 rounded-full text-[10px] font-medium"
              style={{
                backgroundColor: `${jobInfo?.color}20`,
                color: jobInfo?.color,
              }}
            >
              {job}
            </span>
          );
        })}
      </div>
    </div>
  );
}
