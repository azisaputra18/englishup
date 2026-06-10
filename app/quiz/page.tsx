"use client";

import { useState } from "react";
import QuizCard from "../components/QuizCard";
import {
  getRandomQuestions,
  getRandomQuestionsByCategory,
  getRandomQuestionsByCategoryAndDifficulty,
  getQuestionsByDifficulty,
} from "../data/questions";
import type { Question } from "../data/questions";

type Category = "all" | "grammar" | "vocabulary" | "writing" | "tenses";
type Difficulty =
  | "all"
  | "easy"
  | "medium"
  | "hard";

const categoryOptions: { value: Category; label: string; icon: string; color: string }[] = [
  { value: "all", label: "All Topics", icon: "🎯", color: "#6366f1" },
  { value: "grammar", label: "Grammar", icon: "📚", color: "#3b82f6" },
  { value: "vocabulary", label: "Vocabulary", icon: "💬", color: "#8b5cf6" },
  { value: "writing", label: "Writing", icon: "✍️", color: "#10b981" },
  { value: "tenses", label: "Tenses", icon: "⏰", color: "#f59e0b" },
];

const difficultyOptions = [
  {
    value: "all",
    label: "All Levels",
    icon: "🎯",
    color: "#6366f1",
  },
  {
    value: "easy",
    label: "Easy",
    icon: "🟢",
    color: "#22c55e",
  },
  {
    value: "medium",
    label: "Medium",
    icon: "🟡",
    color: "#f59e0b",
  },
  {
    value: "hard",
    label: "Hard",
    icon: "🔴",
    color: "#ef4444",
  },
] as const;

type Stage = "select" | "quiz" | "result";

export default function QuizPage() {
  const [stage, setStage] = useState<Stage>("select");
  const [category, setCategory] = useState<Category>("all");
  const [difficulty, setDifficulty] = useState<Difficulty>("all");
  const [quizCount, setQuizCount] = useState(10);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const startQuiz = () => {
    let pool;
    if (category !== "all" && difficulty === "all") {
      const cat = category as Exclude<Category, "all">;
      pool = getRandomQuestionsByCategory(cat, quizCount);
    } else if (category === "all" && difficulty !== "all") {
      const filtered = getQuestionsByDifficulty(difficulty as "easy" | "medium" | "hard");
      pool = [...filtered].sort(() => Math.random() - 0.5).slice(0, quizCount);
    } else {
      const cat = category as Exclude<Category, "all">;
      pool = getRandomQuestionsByCategoryAndDifficulty(
        cat,
        difficulty as "easy" | "medium" | "hard",
        quizCount
      );
    }

    setQuizQuestions(pool);
    console.log(pool.map((q) => q.id));
    setCurrentIndex(0);
    setScore(0);
    setAnswers([]);
    setStage("quiz");
  };

  const handleAnswer = (isCorrect: boolean) => {
    const newAnswers = [...answers, isCorrect];
    setAnswers(newAnswers);
    if (isCorrect) setScore((s) => s + 1);

    if (currentIndex + 1 >= quizQuestions.length) {
      setStage("result");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const restart = () => {
    setStage("select");
    setCategory("all");
    setDifficulty("all");
    setQuizCount(10);
    setQuizQuestions([]);
    setCurrentIndex(0);
    setScore(0);
    setAnswers([]);
  };

  const percentage = quizQuestions.length > 0 ? Math.round((score / quizQuestions.length) * 100) : 0;

  const getResultMessage = () => {
    if (percentage >= 90) return { emoji: "🏆", msg: "Outstanding! You're an English master!", color: "#fbbf24" };
    if (percentage >= 70) return { emoji: "🎉", msg: "Great job! You have solid English skills.", color: "#22c55e" };
    if (percentage >= 50) return { emoji: "📈", msg: "Good effort! Keep practicing to improve.", color: "#3b82f6" };
    return { emoji: "💪", msg: "Don't give up! Review the lessons and try again.", color: "#ef4444" };
  };

  return (
    <div
      className="min-h-screen pt-24 pb-20 px-4"
      style={{ background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b3e 50%, #0a0f1e 100%)" }}
    >
      <div className="max-w-2xl mx-auto">

        {/* SELECT STAGE */}
        {stage === "select" && (
          <>
            <div className="text-center mb-10">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
                style={{
                  background: "rgba(99,102,241,0.15)",
                  border: "1px solid rgba(99,102,241,0.3)",
                  color: "#a5b4fc",
                }}
              >
                <span>🎯</span>
                <span>Test Your Knowledge</span>
              </div>
              <h1 className="text-4xl font-bold text-white mb-3">Choose Your Quiz</h1>
              <p className="text-gray-400">Select a topic and number of questions to begin.</p>
            </div>

            {/* Category select */}
            <div
              className="rounded-2xl p-6 mb-5"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <p className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Topic</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {categoryOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setCategory(opt.value)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all hover:scale-105"
                    style={{
                      background: category === opt.value ? `${opt.color}22` : "rgba(255,255,255,0.03)",
                      border: `1px solid ${category === opt.value ? opt.color : "rgba(255,255,255,0.08)"}`,
                      color: category === opt.value ? "#e2e8f0" : "#94a3b8",
                    }}
                  >
                    <span>{opt.icon}</span>
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Select */}
            <div
            className="rounded-2xl p-6 mb-5"
            style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
            }}
            >
            <p className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">
                Difficulty
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {difficultyOptions.map((opt) => (
                <button
                    key={opt.value}
                    onClick={() =>
                    setDifficulty(opt.value)
                    }
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all hover:scale-105"
                    style={{
                    background:
                        difficulty === opt.value
                        ? `${opt.color}22`
                        : "rgba(255,255,255,0.03)",

                    border: `1px solid ${
                        difficulty === opt.value
                        ? opt.color
                        : "rgba(255,255,255,0.08)"
                    }`,

                    color:
                        difficulty === opt.value
                        ? "#e2e8f0"
                        : "#94a3b8",
                    }}
                >
                    <span>{opt.icon}</span>
                    <span>{opt.label}</span>
                </button>
                ))}
            </div>
            </div>

            {/* Question count */}
            <div
              className="rounded-2xl p-6 mb-8"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <p className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">
                Number of Questions
              </p>
              <div className="flex gap-3">
                {[5, 10, 15, 20].map((n) => (
                  <button
                    key={n}
                    onClick={() => setQuizCount(n)}
                    className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-105"
                    style={{
                      background: quizCount === n ? "rgba(59,130,246,0.2)" : "rgba(255,255,255,0.03)",
                      border: `1px solid ${quizCount === n ? "#3b82f6" : "rgba(255,255,255,0.08)"}`,
                      color: quizCount === n ? "#93c5fd" : "#94a3b8",
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={startQuiz}
              className="w-full py-4 rounded-xl font-bold text-white text-lg transition-all hover:opacity-90 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}
            >
              Start Quiz →
            </button>
          </>
        )}

        {/* QUIZ STAGE */}
        {stage === "quiz" && quizQuestions[currentIndex] && (
          <QuizCard
            question={quizQuestions[currentIndex]}
            questionNumber={currentIndex + 1}
            total={quizQuestions.length}
            onAnswer={handleAnswer}
          />
        )}

        {/* RESULT STAGE */}
        {stage === "result" && (
          <div className="text-center">
            <div
              className="rounded-2xl p-10 mb-6"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {/* Score circle */}
              <div className="text-6xl mb-4">{getResultMessage().emoji}</div>
              <div
                className="text-7xl font-black mb-2"
                style={{ color: getResultMessage().color }}
              >
                {percentage}%
              </div>
              <p className="text-gray-300 text-lg font-medium mb-1">
                {score} / {quizQuestions.length} correct
              </p>
              <p className="text-gray-400 text-sm mb-8">{getResultMessage().msg}</p>

              {/* Score breakdown */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { label: "Correct", value: score, color: "#22c55e" },
                  { label: "Wrong", value: quizQuestions.length - score, color: "#ef4444" },
                  { label: "Total", value: quizQuestions.length, color: "#3b82f6" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl py-4"
                    style={{
                      background: `${item.color}11`,
                      border: `1px solid ${item.color}33`,
                    }}
                  >
                    <p className="text-2xl font-bold" style={{ color: item.color }}>
                      {item.value}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{item.label}</p>
                  </div>
                ))}
              </div>

              {/* Answers recap */}
              <div className="flex justify-center gap-1.5 flex-wrap mb-2">
                {answers.map((correct, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background: correct ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)",
                      border: `1px solid ${correct ? "#22c55e" : "#ef4444"}`,
                      color: correct ? "#86efac" : "#fca5a5",
                    }}
                  >
                    {correct ? "✓" : "✗"}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={startQuiz}
                className="flex-1 py-3.5 rounded-xl font-semibold text-white transition-all hover:opacity-90 hover:scale-105"
                style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}
              >
                Try Again
              </button>
              <button
                onClick={restart}
                className="flex-1 py-3.5 rounded-xl font-semibold transition-all hover:bg-white/10"
                style={{
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#e2e8f0",
                }}
              >
                Change Topic
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}