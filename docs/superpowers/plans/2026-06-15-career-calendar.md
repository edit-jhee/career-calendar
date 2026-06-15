# Career Calendar Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 커리어개발팀 내부용 채용 연간 캘린더 웹앱을 Next.js로 구현하고 Vercel에 배포한다.

**Architecture:** Next.js App Router + Tailwind CSS 다크 테마. 모든 데이터는 JSON 파일로 분리하여 정적 임포트. 클라이언트 사이드 필터링(직무 x 유형 이중 필터)으로 월별 타임라인을 렌더링한다.

**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Vercel

---

## File Structure

```
career-calendar/
├── data/
│   ├── events.json          # 월별 채용 이벤트 전체 목록
│   ├── seasonGuide.json     # 월별 채용시장 시즌 가이드
│   ├── trends.json          # 분기별 트렌드 스냅샷
│   └── channels.json        # 주요 모니터링 채널 목록
├── src/
│   ├── app/
│   │   ├── layout.tsx        # 루트 레이아웃 (다크 테마, 폰트)
│   │   ├── page.tsx          # 메인 페이지 (모든 섹션 조합)
│   │   └── globals.css       # 전역 스타일 + 커스텀 유틸리티
│   ├── components/
│   │   ├── Hero.tsx          # 히어로 섹션 (제목, 설명)
│   │   ├── FilterBar.tsx     # 스티키 필터 바 (직무 x 유형)
│   │   ├── MonthNav.tsx      # 월별 스크롤 네비게이션
│   │   ├── MonthSection.tsx  # 월별 타임라인 섹션
│   │   ├── EventCard.tsx     # 개별 이벤트 카드
│   │   ├── SeasonGuide.tsx   # 채용시장 시즌 가이드
│   │   ├── TrendSnapshot.tsx # 분기별 트렌드 스냅샷
│   │   └── Channels.tsx      # 주요 모니터링 채널
│   └── lib/
│       ├── types.ts          # TypeScript 타입 정의
│       ├── constants.ts      # 직무/유형 카테고리, 색상 매핑
│       └── utils.ts          # 필터링, 날짜 계산 유틸리티
├── public/
│   └── favicon.ico
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

### Task 1: 프로젝트 스캐폴딩

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`
- Create: `src/app/layout.tsx`, `src/app/globals.css`

- [ ] **Step 1: Next.js 프로젝트 초기화**

```bash
cd ~/Developer/career-calendar
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

Accept all defaults. This creates the full project scaffold.

- [ ] **Step 2: globals.css를 다크 테마 기본값으로 교체**

Replace `src/app/globals.css` with:

```css
@import "tailwindcss";

:root {
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121a;
  --bg-card: #1a1a2e;
  --border: #2a2a3e;
  --text-primary: #e8e8f0;
  --text-secondary: #8888a0;
  --accent-blue: #6366f1;
  --accent-pink: #ec4899;
  --accent-green: #10b981;
  --accent-orange: #f59e0b;
  --accent-purple: #a855f7;
}

body {
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-geist-sans), system-ui, sans-serif;
}

/* 스크롤바 스타일 */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: var(--bg-secondary);
}
::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 3px;
}
```

- [ ] **Step 3: layout.tsx를 다크 테마 + 메타데이터로 교체**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "2026 채용 연간 캘린더 | 커리어개발팀",
  description: "커리어개발팀 내부용 채용시장 전략 캘린더",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="dark">
      <body className={`${geist.className} antialiased`}>{children}</body>
    </html>
  );
}
```

- [ ] **Step 4: 개발 서버 실행 확인**

```bash
cd ~/Developer/career-calendar && npm run dev
```

Expected: http://localhost:3000 에서 빈 다크 페이지 로드.

- [ ] **Step 5: 커밋**

```bash
git add -A
git commit -m "chore: Next.js 프로젝트 초기화 + 다크 테마 기본 설정"
```

---

### Task 2: 타입 정의 & 상수

**Files:**
- Create: `src/lib/types.ts`
- Create: `src/lib/constants.ts`
- Create: `src/lib/utils.ts`

- [ ] **Step 1: 타입 정의**

Create `src/lib/types.ts`:

```ts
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
```

- [ ] **Step 2: 상수 (카테고리, 색상 매핑)**

Create `src/lib/constants.ts`:

```ts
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
```

- [ ] **Step 3: 유틸리티 함수**

Create `src/lib/utils.ts`:

```ts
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
```

- [ ] **Step 4: 커밋**

```bash
git add src/lib/
git commit -m "feat: 타입 정의, 상수, 유틸리티 함수 추가"
```

---

### Task 3: 데이터 파일 (2026년 채용 일정)

**Files:**
- Create: `data/events.json`
- Create: `data/seasonGuide.json`
- Create: `data/trends.json`
- Create: `data/channels.json`

- [ ] **Step 1: events.json — 2026년 채용 이벤트 데이터**

Create `data/events.json`. 실제 2026년 채용시장을 기반으로 한 데이터. 웹 리서치를 통해 실제 행사를 조사하여 채워넣는다. 최소 30개 이상의 이벤트를 포함해야 한다. 각 월에 최소 2개 이상 분포.

데이터 포맷은 `CalendarEvent[]` 타입을 따른다.

- [ ] **Step 2: seasonGuide.json — 월별 채용시장 시즌 가이드**

Create `data/seasonGuide.json`. 12개월 각각에 대해 채용시장 요약과 하이라이트 포인트를 작성.

```json
[
  {
    "month": 1,
    "summary": "신년 이직 시즌 시작. 스타트업/중소 IT기업 수시채용 활발, 연초 조직개편에 따른 충원 수요 증가.",
    "highlights": [
      "IT 스타트업 수시채용 피크",
      "이직 시즌 — 경력직 공고 급증",
      "상반기 공채 사전공고 시작"
    ]
  },
  {
    "month": 2,
    "summary": "상반기 채용 본격 준비기. 대기업 채용설명회 시작, 공기업/공공기관 상반기 채용 공고 발표.",
    "highlights": [
      "대기업 채용설명회 시즌",
      "공기업 상반기 채용 공고",
      "개발자 컨퍼런스 시즌 시작"
    ]
  },
  {
    "month": 3,
    "summary": "상반기 공채 시즌 본격 개막. 삼성/LG/SK 등 주요 그룹사 공채 접수 시작.",
    "highlights": [
      "대기업 상반기 공채 접수 시작",
      "IT 대기업 수시채용 활발",
      "상반기 채용박람회 시즌"
    ]
  },
  {
    "month": 4,
    "summary": "상반기 공채 서류/필기 진행. 중견기업 채용 활발, 인턴십 프로그램 모집 시작.",
    "highlights": [
      "대기업 공채 서류/필기 전형",
      "여름 인턴십 모집 시작",
      "IT 기업 코딩테스트 시즌"
    ]
  },
  {
    "month": 5,
    "summary": "상반기 채용 마무리 단계. 대기업 면접 진행, IT 채용 행사 피크.",
    "highlights": [
      "대기업 면접 전형",
      "원티드 하이파이브 등 IT 채용 행사",
      "여름 인턴 최종 선발"
    ]
  },
  {
    "month": 6,
    "summary": "상반기 채용 종료, 하반기 준비 시작. 여름 인턴 운영 본격화.",
    "highlights": [
      "상반기 공채 최종 합격 발표",
      "여름 인턴십 운영",
      "하반기 채용 사전공고"
    ]
  },
  {
    "month": 7,
    "summary": "하반기 채용 준비기. 스타트업 수시채용 활발, 해커톤/대회 시즌.",
    "highlights": [
      "하반기 공채 일정 공개",
      "해커톤/개발 대회 시즌",
      "스타트업 여름 채용 활발"
    ]
  },
  {
    "month": 8,
    "summary": "하반기 공채 접수 준비. 대기업 채용설명회, 채용 트렌드 리포트 발행.",
    "highlights": [
      "대기업 하반기 채용설명회",
      "하반기 공채 사전 접수",
      "채용 트렌드 반기 리포트"
    ]
  },
  {
    "month": 9,
    "summary": "하반기 공채 시즌 본격 개막. 연중 최대 채용 물량.",
    "highlights": [
      "대기업 하반기 공채 접수 (연중 최대)",
      "공기업 하반기 채용",
      "IT 기업 대규모 채용 행사"
    ]
  },
  {
    "month": 10,
    "summary": "하반기 채용 전형 진행. 서류/필기/코딩테스트 집중 기간.",
    "highlights": [
      "대기업 필기/코테 시즌",
      "채용박람회 시즌",
      "스타트업 하반기 수시채용 피크"
    ]
  },
  {
    "month": 11,
    "summary": "하반기 채용 마무리. 면접 진행, 차년도 채용 계획 발표 시작.",
    "highlights": [
      "대기업 면접 전형",
      "차년도 채용 트렌드 전망",
      "연말 수시채용 시작"
    ]
  },
  {
    "month": 12,
    "summary": "연말 수시채용, 차년도 준비. 채용시장 연간 회고 및 전망 리포트.",
    "highlights": [
      "하반기 공채 최종 합격 발표",
      "차년도 채용 계획 발표",
      "연간 채용 트렌드 리포트"
    ]
  }
]
```

- [ ] **Step 3: trends.json — 분기별 트렌드 스냅샷**

Create `data/trends.json`. 4개 분기 각각에 대해 직무별 공고 증감, TOP 스킬, 키워드를 작성. 웹 리서치를 통해 2026년 실제 트렌드를 반영하여 채워넣는다.

- [ ] **Step 4: channels.json — 주요 모니터링 채널**

Create `data/channels.json`:

```json
[
  {
    "name": "원티드",
    "url": "https://www.wanted.co.kr",
    "category": "종합 채용",
    "desc": "IT/스타트업 중심 채용 플랫폼. 직무별 공고 수 추이 확인에 유용."
  },
  {
    "name": "사람인",
    "url": "https://www.saramin.co.kr",
    "category": "종합 채용",
    "desc": "국내 최대 채용 사이트. 대기업/중견기업 공채 일정, 채용 트렌드 리포트 제공."
  },
  {
    "name": "점핏",
    "url": "https://www.jumpit.co.kr",
    "category": "IT 특화",
    "desc": "개발자 특화 채용 플랫폼. 기술 스택별 공고 필터링, 연봉 정보."
  },
  {
    "name": "프로그래머스",
    "url": "https://programmers.co.kr",
    "category": "IT 특화",
    "desc": "코딩테스트 + 채용 연계. 기업별 코딩테스트 일정, 개발자 채용 행사."
  },
  {
    "name": "LinkedIn",
    "url": "https://www.linkedin.com",
    "category": "글로벌",
    "desc": "글로벌 네트워킹 + 채용. 외국계 기업, 해외 취업 트렌드 파악."
  },
  {
    "name": "잡코리아",
    "url": "https://www.jobkorea.co.kr",
    "category": "종합 채용",
    "desc": "공채 달력, 기업 리뷰, 연봉 정보. 대기업/공기업 일정 추적에 유용."
  },
  {
    "name": "로켓펀치",
    "url": "https://www.rocketpunch.com",
    "category": "스타트업",
    "desc": "스타트업 전문 채용 플랫폼. 초기 스타트업 채용 동향 파악."
  },
  {
    "name": "블라인드",
    "url": "https://www.teamblind.com",
    "category": "커뮤니티",
    "desc": "직장인 커뮤니티. 채용 후기, 기업 내부 분위기, 연봉 정보 등 현장감 있는 정보."
  },
  {
    "name": "Dev-Event",
    "url": "https://github.com/brave-people/Dev-Event",
    "category": "개발자 행사",
    "desc": "개발자 컨퍼런스, 해커톤, 세미나 등 개발자 행사 총정리."
  },
  {
    "name": "이벤터스",
    "url": "https://event-us.kr",
    "category": "행사/컨퍼런스",
    "desc": "테크 컨퍼런스, 네트워킹, 채용 행사 등 이벤트 통합 플랫폼."
  }
]
```

- [ ] **Step 5: 커밋**

```bash
git add data/
git commit -m "feat: 2026년 채용 데이터 파일 추가 (이벤트, 시즌가이드, 트렌드, 채널)"
```

---

### Task 4: Hero + 메인 레이아웃

**Files:**
- Create: `src/components/Hero.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Hero 컴포넌트**

Create `src/components/Hero.tsx`:

```tsx
export default function Hero() {
  return (
    <section className="relative py-16 px-6 text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/40 to-transparent" />
      <div className="relative z-10 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            2026 채용 연간 캘린더
          </span>
        </h1>
        <p className="text-lg text-gray-400 mb-2">
          커리어개발팀 내부용 채용시장 전략 캘린더
        </p>
        <p className="text-sm text-gray-500">
          채용박람회 · 공채시즌 · IT채용행사 · 트렌드리포트 · 해커톤/대회
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 메인 page.tsx 스켈레톤**

Replace `src/app/page.tsx` with:

```tsx
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <div className="max-w-6xl mx-auto px-4 pb-20">
        {/* FilterBar, MonthNav, MonthSections, SeasonGuide, TrendSnapshot, Channels 추가 예정 */}
      </div>
    </main>
  );
}
```

- [ ] **Step 3: 개발 서버에서 확인**

```bash
npm run dev
```

Expected: 다크 배경에 그래디언트 제목 "2026 채용 연간 캘린더" 표시.

- [ ] **Step 4: 커밋**

```bash
git add src/components/Hero.tsx src/app/page.tsx
git commit -m "feat: Hero 섹션 및 메인 레이아웃 추가"
```

---

### Task 5: FilterBar 컴포넌트

**Files:**
- Create: `src/components/FilterBar.tsx`

- [ ] **Step 1: FilterBar 구현**

Create `src/components/FilterBar.tsx`:

```tsx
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

        {/* 직무 필터 */}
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

        {/* 유형 필터 */}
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
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/FilterBar.tsx
git commit -m "feat: 스티키 FilterBar 컴포넌트 (직무 x 유형 이중 필터)"
```

---

### Task 6: MonthNav + EventCard + MonthSection 컴포넌트

**Files:**
- Create: `src/components/MonthNav.tsx`
- Create: `src/components/EventCard.tsx`
- Create: `src/components/MonthSection.tsx`

- [ ] **Step 1: MonthNav 구현**

Create `src/components/MonthNav.tsx`:

```tsx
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
```

- [ ] **Step 2: EventCard 구현**

Create `src/components/EventCard.tsx`:

```tsx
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
      {/* 상단: 유형 + D-day */}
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

      {/* 제목 */}
      <h4 className="text-base font-semibold text-white mb-2 group-hover:text-indigo-300 transition-colors">
        {event.url ? (
          <a href={event.url} target="_blank" rel="noopener noreferrer">
            {event.title}
          </a>
        ) : (
          event.title
        )}
      </h4>

      {/* 설명 */}
      <p className="text-sm text-gray-400 mb-3">{event.desc}</p>

      {/* 메타 정보 */}
      <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
        {event.period && <span>📅 {event.period}</span>}
        {event.location && <span>📍 {event.location}</span>}
        {event.deadline && <span>⏰ ~{event.deadline}</span>}
      </div>

      {/* 직무 태그 */}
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
```

- [ ] **Step 3: MonthSection 구현**

Create `src/components/MonthSection.tsx`:

```tsx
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
      {/* 월 헤더 */}
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-2xl font-bold text-white">{MONTHS[month - 1]}</h2>
        <span className="text-sm text-gray-500">{events.length}개 일정</span>
        <div className="flex-1 h-px bg-white/5" />
      </div>

      {/* 시즌 가이드 */}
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

      {/* 이벤트 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map((event, i) => (
          <EventCard key={`${event.title}-${i}`} event={event} />
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: 커밋**

```bash
git add src/components/MonthNav.tsx src/components/EventCard.tsx src/components/MonthSection.tsx
git commit -m "feat: MonthNav, EventCard, MonthSection 컴포넌트 추가"
```

---

### Task 7: TrendSnapshot + Channels 보조 섹션

**Files:**
- Create: `src/components/TrendSnapshot.tsx`
- Create: `src/components/Channels.tsx`

- [ ] **Step 1: TrendSnapshot 구현**

Create `src/components/TrendSnapshot.tsx`:

```tsx
import { TrendSnapshot as TrendSnapshotType } from "@/lib/types";
import { JOB_CATEGORIES } from "@/lib/constants";

interface TrendSnapshotProps {
  trends: TrendSnapshotType[];
}

export default function TrendSnapshot({ trends }: TrendSnapshotProps) {
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold text-white mb-6">
        📊 분기별 트렌드 스냅샷
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trends.map((trend) => (
          <div
            key={trend.quarter}
            className="bg-[#1a1a2e] rounded-xl p-6 border border-white/5"
          >
            <h3 className="text-lg font-semibold text-white mb-1">
              {trend.quarter}
            </h3>
            <p className="text-sm text-gray-400 mb-4">{trend.title}</p>

            {/* 직무별 트렌드 */}
            <div className="space-y-2 mb-4">
              {trend.jobTrends.map((jt) => {
                const jobInfo = JOB_CATEGORIES.find((j) => j.key === jt.job);
                const arrow =
                  jt.direction === "up"
                    ? "↑"
                    : jt.direction === "down"
                    ? "↓"
                    : "→";
                const arrowColor =
                  jt.direction === "up"
                    ? "text-green-400"
                    : jt.direction === "down"
                    ? "text-red-400"
                    : "text-gray-400";
                return (
                  <div key={jt.job} className="flex items-center gap-3">
                    <span
                      className="text-xs font-medium w-16"
                      style={{ color: jobInfo?.color }}
                    >
                      {jt.job}
                    </span>
                    <span className={`text-sm font-bold ${arrowColor}`}>
                      {arrow} {jt.change}
                    </span>
                    <div className="flex gap-1 ml-auto">
                      {jt.topSkills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-gray-400"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 키워드 */}
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
              {trend.keywords.map((kw) => (
                <span
                  key={kw}
                  className="text-xs text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded-full"
                >
                  #{kw}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Channels 구현**

Create `src/components/Channels.tsx`:

```tsx
import { MonitoringChannel } from "@/lib/types";

interface ChannelsProps {
  channels: MonitoringChannel[];
}

export default function Channels({ channels }: ChannelsProps) {
  const grouped = channels.reduce(
    (acc, ch) => {
      if (!acc[ch.category]) acc[ch.category] = [];
      acc[ch.category].push(ch);
      return acc;
    },
    {} as Record<string, MonitoringChannel[]>
  );

  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold text-white mb-6">
        🔗 주요 모니터링 채널
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(grouped).map(([category, chs]) => (
          <div key={category}>
            <h3 className="text-sm font-medium text-gray-400 mb-3">
              {category}
            </h3>
            <div className="space-y-2">
              {chs.map((ch) => (
                <a
                  key={ch.name}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-[#1a1a2e] rounded-lg p-4 border border-white/5 hover:border-indigo-500/30 transition-all"
                >
                  <h4 className="text-sm font-semibold text-white mb-1">
                    {ch.name}
                  </h4>
                  <p className="text-xs text-gray-400">{ch.desc}</p>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: 커밋**

```bash
git add src/components/TrendSnapshot.tsx src/components/Channels.tsx
git commit -m "feat: TrendSnapshot, Channels 보조 섹션 컴포넌트 추가"
```

---

### Task 8: 메인 페이지 조립 (page.tsx)

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: page.tsx에서 모든 컴포넌트 조합**

Replace `src/app/page.tsx` with:

```tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import Hero from "@/components/Hero";
import FilterBar from "@/components/FilterBar";
import MonthNav from "@/components/MonthNav";
import MonthSection from "@/components/MonthSection";
import TrendSnapshot from "@/components/TrendSnapshot";
import Channels from "@/components/Channels";
import { CalendarEvent, SeasonGuideEntry, TrendSnapshot as TrendType, MonitoringChannel, JobCategory, EventType } from "@/lib/types";
import { filterEvents, getEventsByMonth } from "@/lib/utils";

import eventsData from "../../data/events.json";
import seasonGuideData from "../../data/seasonGuide.json";
import trendsData from "../../data/trends.json";
import channelsData from "../../data/channels.json";

const events = eventsData as CalendarEvent[];
const seasonGuide = seasonGuideData as SeasonGuideEntry[];
const trends = trendsData as TrendType[];
const channels = channelsData as MonitoringChannel[];

export default function Home() {
  const [selectedJobs, setSelectedJobs] = useState<JobCategory[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<EventType[]>([]);
  const [activeMonth, setActiveMonth] = useState(1);

  const filtered = filterEvents(events, selectedJobs, selectedTypes);
  const byMonth = getEventsByMonth(filtered);

  const eventCounts = new Map<number, number>();
  byMonth.forEach((evts, month) => eventCounts.set(month, evts.length));

  const handleJobToggle = (job: JobCategory) => {
    setSelectedJobs((prev) =>
      prev.includes(job) ? prev.filter((j) => j !== job) : [...prev, job]
    );
  };

  const handleTypeToggle = (type: EventType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleClearAll = () => {
    setSelectedJobs([]);
    setSelectedTypes([]);
  };

  // 스크롤 위치에 따라 activeMonth 업데이트
  const handleScroll = useCallback(() => {
    for (let m = 12; m >= 1; m--) {
      const el = document.getElementById(`month-${m}`);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 200) {
          setActiveMonth(m);
          return;
        }
      }
    }
    setActiveMonth(1);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <main className="min-h-screen">
      <Hero />
      <FilterBar
        selectedJobs={selectedJobs}
        selectedTypes={selectedTypes}
        onJobToggle={handleJobToggle}
        onTypeToggle={handleTypeToggle}
        onClearAll={handleClearAll}
      />
      <MonthNav activeMonth={activeMonth} eventCounts={eventCounts} />

      <div className="max-w-6xl mx-auto px-4 pt-8 pb-20">
        {/* 월별 타임라인 */}
        {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
          <MonthSection
            key={month}
            month={month}
            events={byMonth.get(month) || []}
            seasonGuide={seasonGuide.find((s) => s.month === month)}
          />
        ))}

        {/* 보조 섹션 */}
        <TrendSnapshot trends={trends} />
        <Channels channels={channels} />

        {/* 푸터 */}
        <footer className="text-center text-xs text-gray-600 pt-8 border-t border-white/5">
          <p>커리어개발팀 내부용 · 매월 업데이트</p>
          <p className="mt-1">
            Inspired by{" "}
            <a
              href="https://2026-industry-calendar.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-300"
            >
              기획실 산업별 캘린더 (송현영)
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
```

- [ ] **Step 2: next.config.ts에 JSON 임포트 허용 확인**

기본 Next.js는 JSON 임포트를 지원하므로 별도 설정 불필요. `tsconfig.json`에 `resolveJsonModule: true`가 있는지만 확인.

```bash
grep resolveJsonModule tsconfig.json
```

Expected: `"resolveJsonModule": true` 확인 (create-next-app 기본값).

- [ ] **Step 3: 개발 서버에서 전체 확인**

```bash
npm run dev
```

Expected: 히어로 → 필터바 → 월 네비 → 월별 이벤트 카드 → 트렌드 → 채널 순서로 모든 섹션 렌더링.

- [ ] **Step 4: 커밋**

```bash
git add src/app/page.tsx
git commit -m "feat: 메인 페이지 전체 조립 — 필터링, 월별 타임라인, 보조 섹션"
```

---

### Task 9: 빌드 확인 & Vercel 배포

**Files:**
- None (배포 설정)

- [ ] **Step 1: 프로덕션 빌드 확인**

```bash
cd ~/Developer/career-calendar && npm run build
```

Expected: 빌드 성공, 에러 없음.

- [ ] **Step 2: Git 리포지토리 최종 확인**

```bash
git status
git log --oneline
```

- [ ] **Step 3: GitHub 리포 생성 & 푸시**

```bash
gh repo create career-calendar --public --source=. --push
```

- [ ] **Step 4: Vercel 배포**

```bash
npx vercel --yes
```

또는 Vercel 대시보드에서 GitHub 리포 연결.

- [ ] **Step 5: 배포 URL 확인 및 공유**

배포 완료 후 URL을 사용자에게 전달.
