import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="mt-auto border-t"
      style={{
        background: "rgba(255,255,255,0.03)",
        borderColor: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">

          {/* Brand */}
          <div>
            <p className="text-xl font-bold">
              <span style={{ color: "#60a5fa" }}>English</span>
              <span className="text-white">Up</span>
            </p>

            <p
              className="text-sm mt-2 max-w-xs"
              style={{ color: "#94a3b8" }}
            >
              Your interactive platform to master English grammar,
              vocabulary, writing, and tenses through lessons and quizzes.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-12">

            <div>
              <p
                className="text-sm font-semibold mb-3"
                style={{ color: "#e2e8f0" }}
              >
                Learn
              </p>

              <div className="flex flex-col gap-2">
                <Link
                  href="/learn"
                  className="text-sm transition-colors hover:text-blue-400"
                  style={{ color: "#94a3b8" }}
                >
                  Grammar
                </Link>

                <Link
                  href="/learn"
                  className="text-sm transition-colors hover:text-blue-400"
                  style={{ color: "#94a3b8" }}
                >
                  Vocabulary
                </Link>

                <Link
                  href="/learn"
                  className="text-sm transition-colors hover:text-blue-400"
                  style={{ color: "#94a3b8" }}
                >
                  Writing
                </Link>

                <Link
                  href="/learn"
                  className="text-sm transition-colors hover:text-blue-400"
                  style={{ color: "#94a3b8" }}
                >
                  Tenses
                </Link>
              </div>
            </div>

            <div>
              <p
                className="text-sm font-semibold mb-3"
                style={{ color: "#e2e8f0" }}
              >
                More
              </p>

              <div className="flex flex-col gap-2">
                <Link
                  href="/quiz"
                  className="text-sm transition-colors hover:text-blue-400"
                  style={{ color: "#94a3b8" }}
                >
                  Quiz
                </Link>

                <Link
                  href="/about"
                  className="text-sm transition-colors hover:text-blue-400"
                  style={{ color: "#94a3b8" }}
                >
                  About
                </Link>
              </div>
            </div>

          </div>
        </div>

        <div
          className="mt-8 pt-6 text-center text-xs border-t"
          style={{
            borderColor: "rgba(255,255,255,0.08)",
            color: "#64748b",
          }}
        >
          © {new Date().getFullYear()} Azi Saputra. Built for English Learning.
        </div>
      </div>
    </footer>
  );
}