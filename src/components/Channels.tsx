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
