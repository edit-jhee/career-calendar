"use client";

import { useState, useEffect, useCallback } from "react";
import Hero from "@/components/Hero";
import FilterBar from "@/components/FilterBar";
import MonthNav from "@/components/MonthNav";
import MonthSection from "@/components/MonthSection";
import TrendSnapshot from "@/components/TrendSnapshot";
import Channels from "@/components/Channels";
import {
  CalendarEvent,
  SeasonGuideEntry,
  TrendSnapshot as TrendType,
  MonitoringChannel,
  JobCategory,
  EventType,
} from "@/lib/types";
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
        {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
          <MonthSection
            key={month}
            month={month}
            events={byMonth.get(month) || []}
            seasonGuide={seasonGuide.find((s) => s.month === month)}
          />
        ))}

        <TrendSnapshot trends={trends} />
        <Channels channels={channels} />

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
