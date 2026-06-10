import Link from "next/link";
import type { Lesson } from "../data/lessons";

export default function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <Link href={`/learn/${lesson.slug}`}>
      <div
        className="rounded-2xl p-6 transition-all hover:scale-105 hover:border-blue-500/50 cursor-pointer h-full"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="text-3xl mb-4">{lesson.icon}</div>
        <span
          className="text-xs font-semibold px-2 py-1 rounded-full mb-3 inline-block"
          style={{
            background: "rgba(59,130,246,0.15)",
            color: "#93c5fd",
            border: "1px solid rgba(59,130,246,0.3)",
          }}
        >
          {lesson.category}
        </span>
        <h3 className="text-white font-semibold text-lg mb-2">{lesson.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{lesson.description}</p>
        <div className="mt-4 text-blue-400 text-sm font-medium">
          Start Learning →
        </div>
      </div>
    </Link>
  );
}