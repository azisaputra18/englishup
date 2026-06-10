"use client";

import { useState } from "react";
import LessonCard from "../components/LessonCard";
import { lessons } from "../data/lessons";

const categories = [
  "All",
  "Grammar",
  "Vocabulary",
  "Writing",
  "Tenses",

] as const;

export default function LearnPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All");

  const filteredLessons =
    selectedCategory === "All"
      ? lessons
      : lessons.filter(
          (lesson) =>
            lesson.category === selectedCategory
        );

  const getCount = (category: string) => {
    if (category === "All") return lessons.length;

    return lessons.filter(
      (lesson) => lesson.category === category
    ).length;
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(135deg, #0a0f1e 0%, #0d1b3e 50%, #0a0f1e 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-24">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-sm font-semibold mb-3"
            style={{ color: "#60a5fa" }}
          >
            BROWSE LESSONS
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Choose a Topic
          </h1>

          <p className="text-gray-400 max-w-xl mx-auto">
            Pick any lesson below to start learning.
            Each topic includes explanations,
            examples, and translations.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((cat) => {
            const active =
              selectedCategory === cat;

            return (
              <button
                key={cat}
                onClick={() =>
                  setSelectedCategory(cat)
                }
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
                style={{
                  background: active
                    ? "linear-gradient(135deg, #3b82f6, #6366f1)"
                    : "rgba(255,255,255,0.06)",

                  color: active
                    ? "#ffffff"
                    : "#94a3b8",

                  border: active
                    ? "1px solid rgba(99,102,241,0.5)"
                    : "1px solid rgba(255,255,255,0.08)",

                  boxShadow: active
                    ? "0 0 20px rgba(99,102,241,0.35)"
                    : "none",
                }}
              >
                {cat}
                <span className="ml-2 opacity-80">
                  ({getCount(cat)})
                </span>
              </button>
            );
          })}
        </div>

        {/* Filter Info */}
        <div className="text-center mb-10">
          <p className="text-gray-400 text-sm">
            Showing{" "}
            <span className="text-blue-400 font-semibold">
              {filteredLessons.length}
            </span>{" "}
            lesson
            {filteredLessons.length !== 1 && "s"}
            {selectedCategory !== "All" && (
              <>
                {" "}
                in{" "}
                <span className="text-white font-medium">
                  {selectedCategory}
                </span>
              </>
            )}
          </p>
        </div>

        {/* Lesson Grid */}
        {filteredLessons.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLessons.map((lesson) => (
              <div
                key={lesson.slug}
                className="transition-all duration-300 hover:-translate-y-1"
              >
                <LessonCard lesson={lesson} />
              </div>
            ))}
          </div>
        ) : (
          <div
            className="rounded-2xl p-10 text-center"
            style={{
              background:
                "rgba(255,255,255,0.04)",
              border:
                "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="text-5xl mb-4">
              📚
            </div>

            <h3 className="text-white text-xl font-semibold mb-2">
              No Lessons Found
            </h3>

            <p className="text-gray-400">
              There are no lessons available
              in this category yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}