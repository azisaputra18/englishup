import Link from "next/link";

const features = [
  {
    icon: "📖",
    title: "Grammar Mastery",
    desc: "Learn tenses, sentence structure, and grammar rules with clear examples.",
  },
  {
    icon: "💬",
    title: "Vocabulary Builder",
    desc: "Expand your word bank with themed vocabulary lists and usage examples.",
  },
  {
    icon: "✍️",
    title: "Writing Guide",
    desc: "Master essays, emails, and formal writing with structured templates.",
  },
  {
    icon: "🎯",
    title: "Interactive Quiz",
    desc: "Test your knowledge with instant feedback and score tracking.",
  },
];

const stats = [
  { value: "4+", label: "Learning Topics" },
  { value: "50+", label: "Quiz Questions" },
  { value: "100%", label: "Free to Use" },
  { value: "24/7", label: "Always Available" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b3e 50%, #0a0f1e 100%)" }}>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pt-24 pb-32 max-w-6xl mx-auto">

        {/* Glow background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #3b82f6 0%, #1d4ed8 50%, transparent 70%)" }}
        />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8"
            style={{ background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)", color: "#93c5fd" }}>
            <span>🎓</span>
            <span>Interactive English Learning Platform</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-white">
            Master English{" "}
            <span style={{ background: "linear-gradient(90deg, #3b82f6, #818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              the Smart Way
            </span>
          </h1>

          <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
            Grammar, vocabulary, writing, and interactive quizzes everything you need to level up your English in one place.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/learn"
              className="px-8 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}>
              Start Learning →
            </Link>
            <Link href="/quiz"
              className="px-8 py-3 rounded-xl font-semibold transition-all hover:bg-white/10"
              style={{ border: "1px solid rgba(255,255,255,0.2)", color: "#e2e8f0" }}>
              Try a Quiz
            </Link>
          </div>
        </div>

        {/* Mock UI Card */}
        <div className="relative z-10 mt-16 max-w-3xl mx-auto rounded-2xl overflow-hidden"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(10px)" }}>
          <div className="px-6 py-4 flex items-center gap-2"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
            <span className="ml-3 text-xs text-gray-500">englishup.vercel.app/learn</span>
          </div>
          <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl p-4 text-center"
                style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-gray-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold mb-3" style={{ color: "#60a5fa" }}>WHAT YOU WILL LEARN</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Everything in one platform</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Structured lessons designed to help you learn English step by step, from basics to advanced.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl p-6 transition-all hover:scale-105 cursor-pointer"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-4 py-20 max-w-6xl mx-auto">
        <div className="rounded-2xl p-10 text-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1d3a6e, #1e1b4b)" }}>
          <div className="absolute inset-0 opacity-30"
            style={{ background: "radial-gradient(circle at 50% 0%, #3b82f6, transparent 60%)" }}
          />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-3">Ready to improve your English?</h2>
            <p className="text-gray-300 mb-8">Start with a free quiz and see how much you already know.</p>
            <Link href="/quiz"
              className="inline-block px-8 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}>
              Take the Quiz Now →
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}