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
