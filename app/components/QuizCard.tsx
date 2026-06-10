"use client";

import { useState } from "react";
import type { Question } from "../data/questions";


type Props = {
  question: Question;
  questionNumber: number;
  total: number;
  onAnswer: (isCorrect: boolean) => void;
};

export default function QuizCard({ question, questionNumber, total, onAnswer }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (option: string) => {
    if (revealed) return;
    setSelected(option);
  };

  const handleConfirm = () => {
    if (!selected) return;
    setRevealed(true);
  };

  const handleNext = () => {
    onAnswer(selected === question.answer);
    setSelected(null);
    setRevealed(false);
  };

  const categoryColors: Record<string, string> = {
    grammar: "#3b82f6",
    vocabulary: "#8b5cf6",
    writing: "#10b981",
    tenses: "#f59e0b",
  };
  const catColor = categoryColors[question.category] ?? "#3b82f6";

  return (
    <div
      className="w-full rounded-2xl p-8"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider"
          style={{
            background: `${catColor}22`,
            color: catColor,
            border: `1px solid ${catColor}44`,
          }}
        >
          {question.category}
        </span>
        <span className="text-sm text-gray-500">
          {questionNumber} / {total}
        </span>
      </div>

      {/* Progress bar */}
      <div
        className="w-full h-1.5 rounded-full mb-8"
        style={{ background: "rgba(255,255,255,0.08)" }}
      >
        <div
          className="h-1.5 rounded-full transition-all duration-500"
          style={{
            width: `${(questionNumber / total) * 100}%`,
            background: `linear-gradient(90deg, ${catColor}, #818cf8)`,
          }}
        />
      </div>

      {/* Question */}
      <p className="text-white text-lg font-semibold mb-6 leading-relaxed">
        {question.question}
      </p>

      {/* Options */}
      <div className="grid grid-cols-1 gap-3 mb-6">
        {question.options.map((option) => {
          let borderColor = "rgba(255,255,255,0.1)";
          let bgColor = "rgba(255,255,255,0.03)";
          let textColor = "#cbd5e1";

          if (revealed) {
            if (option === question.answer) {
              borderColor = "#22c55e";
              bgColor = "rgba(34,197,94,0.1)";
              textColor = "#86efac";
            } else if (option === selected && option !== question.answer) {
              borderColor = "#ef4444";
              bgColor = "rgba(239,68,68,0.1)";
              textColor = "#fca5a5";
            }
          } else if (option === selected) {
            borderColor = catColor;
            bgColor = `${catColor}18`;
            textColor = "#e2e8f0";
          }

          return (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              disabled={revealed}
              className="w-full text-left px-5 py-3.5 rounded-xl text-sm font-medium transition-all"
              style={{
                background: bgColor,
                border: `1px solid ${borderColor}`,
                color: textColor,
                cursor: revealed ? "default" : "pointer",
              }}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* Explanation box */}
      {revealed && (
        <div
          className="rounded-xl px-5 py-4 mb-6 text-sm"
          style={{
            background: "rgba(59,130,246,0.08)",
            border: "1px solid rgba(59,130,246,0.2)",
            color: "#93c5fd",
          }}
        >
          <span className="font-semibold text-blue-400">💡 Explanation: </span>
          {question.explanation}
        </div>
      )}

      {/* Action button */}
      <div className="flex justify-end">
        {!revealed ? (
          <button
            onClick={handleConfirm}
            disabled={!selected}
            className="px-6 py-2.5 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90 hover:scale-105 disabled:opacity-30 disabled:cursor-not-allowed disabled:scale-100"
            style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}
          >
            Confirm Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-2.5 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}
          >
            {questionNumber === total ? "See Results →" : "Next Question →"}
          </button>
        )}
      </div>
    </div>
  );
}