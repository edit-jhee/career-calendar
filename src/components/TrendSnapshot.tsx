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
