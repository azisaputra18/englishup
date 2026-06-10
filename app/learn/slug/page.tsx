import { lessons } from "../../data/lessons";
import { notFound } from "next/navigation";
import Link from "next/link";

export default function LessonDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const lesson = lessons.find((l) => l.slug === params.slug);
  if (!lesson) return notFound();

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b3e 50%, #0a0f1e 100%)",
      }}
    >
      <div className="max-w-3xl mx-auto px-4 py-24">
        {/* Back */}
        <Link
          href="/learn"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-10 transition-colors"
        >
          ← Back to Lessons
        </Link>

        {/* Header */}
        <div
          className="rounded-2xl p-8 mb-8"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="text-5xl mb-4">{lesson.icon}</div>
          <span
            className="text-xs font-semibold px-2 py-1 rounded-full inline-block mb-4"
            style={{
              background: "rgba(59,130,246,0.15)",
              color: "#93c5fd",
              border: "1px solid rgba(59,130,246,0.3)",
            }}
          >
            {lesson.category}
          </span>
          <h1 className="text-3xl font-bold text-white mb-3">{lesson.title}</h1>
          <p className="text-gray-400">{lesson.description}</p>
        </div>

        {/* Content */}
        <div
          className="rounded-2xl p-8 mb-8"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2 className="text-white font-semibold text-lg mb-4">📝 Explanation</h2>
          <p className="text-gray-300 leading-relaxed whitespace-pre-line">
            {lesson.explanation}
          </p>
        </div>

        {/* Examples */}
        <div
          className="rounded-2xl p-8 mb-10"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2 className="text-white font-semibold text-lg mb-6">💡 Examples</h2>
          <div className="flex flex-col gap-4">
            {lesson.examples.map((ex, i) => (
              <div
                key={i}
                className="rounded-xl p-4"
                style={{
                  background: "rgba(59,130,246,0.08)",
                  border: "1px solid rgba(59,130,246,0.2)",
                }}
              >
                <p className="text-white font-medium mb-1">{ex.sentence}</p>
                <p className="text-gray-400 text-sm">{ex.translation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/quiz"
            className="inline-block px-8 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}
          >
            Test Your Knowledge →
          </Link>
        </div>
      </div>
    </div>
  );
}