import { CalendarEvent, JobCategory, EventType } from "./types";

export function filterEvents(
  events: CalendarEvent[],
  selectedJobs: JobCategory[],
  selectedTypes: EventType[]
): CalendarEvent[] {
  return events.filter((event) => {
    const jobMatch =
      selectedJobs.length === 0 ||
      event.jobs.some((j) => selectedJobs.includes(j));
    const typeMatch =
      selectedTypes.length === 0 || selectedTypes.includes(event.type);
    return jobMatch && typeMatch;
  });
}

export function getEventsByMonth(events: CalendarEvent[]): Map<number, CalendarEvent[]> {
  const map = new Map<number, CalendarEvent[]>();
  for (let m = 1; m <= 12; m++) {
    map.set(m, events.filter((e) => e.month === m));
  }
  return map;
}

export function getDday(deadline: string): number | null {
  if (!deadline) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(deadline);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDdayLabel(deadline: string): string | null {
  const dday = getDday(deadline);
  if (dday === null) return null;
  if (dday < 0) return "마감";
  if (dday === 0) return "D-Day";
  return `D-${dday}`;
}

export function getDdayColor(deadline: string): string {
  const dday = getDday(deadline);
  if (dday === null) return "";
  if (dday < 0) return "text-gray-500";
  if (dday <= 7) return "text-red-400 bg-red-400/10";
  if (dday <= 14) return "text-orange-400 bg-orange-400/10";
  return "text-green-400 bg-green-400/10";
}
