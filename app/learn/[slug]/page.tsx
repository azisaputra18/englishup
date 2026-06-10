import { lessons } from "../../data/lessons";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const lesson = lessons.find((l) => l.slug === slug);

  if (!lesson) return notFound();

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(135deg, #0a0f1e 0%, #0d1b3e 50%, #0a0f1e 100%)",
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

          <h1 className="text-3xl font-bold text-white mb-3">
            {lesson.title}
          </h1>

          <p className="text-gray-400">
            {lesson.description}
          </p>
        </div>

        {/* Explanation */}
        <div
          className="rounded-2xl p-8 mb-8"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2 className="text-white font-semibold text-lg mb-4">
            📝 Explanation
          </h2>

          <p className="text-gray-300 leading-relaxed whitespace-pre-line">
            {lesson.explanation}
          </p>
        </div>

        {/* Formula */}
        {lesson.formula && (
          <div
            className="rounded-2xl p-8 mb-8"
            style={{
              background: "rgba(59,130,246,0.08)",
              border: "1px solid rgba(59,130,246,0.2)",
            }}
          >
            <h2 className="text-white font-semibold text-lg mb-4">
              📐 Formula
            </h2>

            <pre className="text-blue-300 whitespace-pre-wrap font-mono">
              {lesson.formula}
            </pre>
          </div>
        )}

        {/* Tips */}
        {lesson.tips && lesson.tips.length > 0 && (
          <div
            className="rounded-2xl p-8 mb-8"
            style={{
              background: "rgba(16,185,129,0.08)",
              border: "1px solid rgba(16,185,129,0.2)",
            }}
          >
            <h2 className="text-white font-semibold text-lg mb-6">
              💡 Tips
            </h2>

            <ul className="space-y-3">
              {lesson.tips.map((tip, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-gray-300"
                >
                  <span className="text-green-400">✓</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Common Mistakes */}
        {lesson.commonMistakes &&
          lesson.commonMistakes.length > 0 && (
            <div
              className="rounded-2xl p-8 mb-8"
              style={{
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.2)",
              }}
            >
              <h2 className="text-white font-semibold text-lg mb-6">
                ⚠️ Common Mistakes
              </h2>

              <div className="space-y-4">
                {lesson.commonMistakes.map(
                  (mistake, index) => (
                    <div
                      key={index}
                      className="rounded-xl p-4 bg-black/20"
                    >
                      <p className="text-red-400 mb-2">
                        ❌ {mistake.wrong}
                      </p>

                      <p className="text-green-400">
                        ✅ {mistake.correct}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

        {/* Examples */}
        <div
          className="rounded-2xl p-8 mb-10"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2 className="text-white font-semibold text-lg mb-6">
            📚 Examples
          </h2>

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
                <p className="text-white font-medium mb-1">
                  {ex.sentence}
                </p>

                <p className="text-gray-400 text-sm">
                  {ex.translation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/quiz"
            className="inline-block px-8 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90 hover:scale-105"
            style={{
              background:
                "linear-gradient(135deg, #3b82f6, #6366f1)",
            }}
          >
            Test Your Knowledge →
          </Link>
        </div>
      </div>
    </div>
  );
}