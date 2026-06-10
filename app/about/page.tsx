import Link from "next/link";

const team = [
  {
    name: "EnglishUp Team",
    role: "Educators & Developers",
    avatar: "👨‍💻",
    desc: "Built by students who wanted a better way to learn English interactive, modern, and free.",
  },
];

const faqs = [
  {
    q: "Is EnglishUp completely free?",
    a: "Yes! EnglishUp is 100% free. No subscription, no hidden fees just great English learning.",
  },
  {
    q: "Who is this platform for?",
    a: "Anyone looking to improve their English from beginners to advanced learners who want to sharpen their grammar and vocabulary.",
  },
  {
    q: "How many quiz questions are there?",
    a: "Currently 50+ questions covering grammar, vocabulary, writing, and tenses with more being added regularly.",
  },
  {
    q: "Can I use this on mobile?",
    a: "Absolutely. EnglishUp is fully responsive and works great on any device phone, tablet, or desktop.",
  },
];

const techStack = [
  { name: "Next.js 16", icon: "▲", desc: "App Router + Server Components" },
  { name: "Tailwind CSS", icon: "🎨", desc: "Utility-first styling" },
  { name: "TypeScript", icon: "TS", desc: "Type-safe development" },
  { name: "Vercel", icon: "⚡", desc: "Instant global deployment" },
];

export default function AboutPage() {
  return (
    <div
      className="min-h-screen pt-24 pb-20"
      style={{ background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b3e 50%, #0a0f1e 100%)" }}
    >
      <div className="max-w-4xl mx-auto px-4">

        {/* Hero */}
        <div className="text-center mb-20">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
            style={{
              background: "rgba(59,130,246,0.15)",
              border: "1px solid rgba(59,130,246,0.3)",
              color: "#93c5fd",
            }}
          >
            <span>ℹ️</span>
            <span>About This Project</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Built for{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #3b82f6, #818cf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Real Learners
            </span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-lg leading-relaxed">
            EnglishUp is an interactive English learning platform designed to make grammar, vocabulary, and writing practice engaging and effective.
          </p>
        </div>

        {/* Mission */}
        <div
          className="rounded-2xl p-8 mb-8 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1d3a6e, #1e1b4b)",
          }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{ background: "radial-gradient(circle at 30% 50%, #3b82f6, transparent 60%)" }}
          />
          <div className="relative z-10">
            <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">Our Mission</p>
            <h2 className="text-2xl font-bold text-white mb-3">
              Make English learning accessible to everyone
            </h2>
            <p className="text-gray-300 leading-relaxed">
              We believe quality English education shouldn't be locked behind paywalls. EnglishUp provides structured lessons, real-world examples, and interactive quizzes all in one place, completely free.
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-12">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
            Built With
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="rounded-xl p-5 text-center transition-all hover:scale-105"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div className="text-2xl font-black text-white mb-2">{tech.icon}</div>
                <p className="text-white font-semibold text-sm mb-1">{tech.name}</p>
                <p className="text-gray-500 text-xs">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
            Frequently Asked Questions
          </p>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl p-6"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <p className="text-white font-semibold mb-2">{faq.q}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-400 mb-6">Ready to start your English journey?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/learn"
              className="px-8 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}
            >
              Start Learning →
            </Link>
            <Link
              href="/quiz"
              className="px-8 py-3 rounded-xl font-semibold transition-all hover:bg-white/10"
              style={{ border: "1px solid rgba(255,255,255,0.2)", color: "#e2e8f0" }}
            >
              Take a Quiz
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}