export type EventType =
  | "채용박람회"
  | "공채시즌"
  | "IT채용행사"
  | "트렌드리포트"
  | "해커톤";

export type JobCategory =
  | "백엔드"
  | "앱개발"
  | "게임개발"
  | "데이터"
  | "디자인"
  | "PM"
  | "마케팅"
  | "QA";

export interface CalendarEvent {
  month: number;
  period: string;
  title: string;
  type: EventType;
  jobs: JobCategory[];
  importance: "high" | "medium" | "low";
  location: string;
  desc: string;
  url: string;
  deadline: string; // YYYY-MM-DD
}

export interface SeasonGuideEntry {
  month: number;
  summary: string;
  highlights: string[];
}

export interface TrendSnapshot {
  quarter: string;
  title: string;
  jobTrends: {
    job: JobCategory;
    direction: "up" | "down" | "stable";
    change: string;
    topSkills: string[];
  }[];
  keywords: string[];
}

export interface MonitoringChannel {
  name: string;
  url: string;
  category: string;
  desc: string;
}
