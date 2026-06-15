import { CalendarEvent, SeasonGuideEntry } from "@/lib/types";
import { MONTHS } from "@/lib/constants";
import EventCard from "./EventCard";

interface MonthSectionProps {
  month: number;
  events: CalendarEvent[];
  seasonGuide?: SeasonGuideEntry;
}

export default function MonthSection({ month, events, seasonGuide }: MonthSectionProps) {
  if (events.length === 0) return null;

  return (
    <section id={`month-${month}`} className="mb-12">
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-2xl font-bold text-white">{MONTHS[month - 1]}</h2>
        <span className="text-sm text-gray-500">{events.length}개 일정</span>
        <div className="flex-1 h-px bg-white/5" />
      </div>

      {seasonGuide && (
        <div className="mb-6 p-4 rounded-lg bg-indigo-500/5 border border-indigo-500/10">
          <p className="text-sm text-gray-300 mb-2">{seasonGuide.summary}</p>
          <div className="flex flex-wrap gap-2">
            {seasonGuide.highlights.map((h, i) => (
              <span
                key={i}
                className="text-xs text-indigo-300 bg-indigo-500/10 px-2 py-1 rounded-md"
              >
                {h}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map((event, i) => (
          <EventCard key={`${event.title}-${i}`} event={event} />
        ))}
      </div>
    </section>
  );
}
