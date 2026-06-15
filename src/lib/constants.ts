import { EventType, JobCategory } from "./types";

export const JOB_CATEGORIES: { key: JobCategory; label: string; color: string }[] = [
  { key: "백엔드", label: "백엔드", color: "#6366f1" },
  { key: "앱개발", label: "앱개발", color: "#06b6d4" },
  { key: "게임개발", label: "게임개발", color: "#ec4899" },
  { key: "데이터", label: "데이터", color: "#10b981" },
  { key: "디자인", label: "디자인", color: "#a855f7" },
  { key: "PM", label: "PM", color: "#f59e0b" },
  { key: "마케팅", label: "마케팅", color: "#ef4444" },
  { key: "QA", label: "QA", color: "#64748b" },
];

export const EVENT_TYPES: { key: EventType; label: string; emoji: string }[] = [
  { key: "채용박람회", label: "채용박람회/잡페어", emoji: "🏢" },
  { key: "공채시즌", label: "공채/수시 시즌", emoji: "📋" },
  { key: "IT채용행사", label: "IT/스타트업 채용행사", emoji: "💻" },
  { key: "트렌드리포트", label: "트렌드 리포트", emoji: "📊" },
  { key: "해커톤", label: "해커톤/대회", emoji: "🏆" },
];

export const MONTHS = [
  "1월", "2월", "3월", "4월", "5월", "6월",
  "7월", "8월", "9월", "10월", "11월", "12월",
];
