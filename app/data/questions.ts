import { grammarQuestions } from "./grammarQuestions";
import { tensesQuestions } from "./tensesQuestions";
import { vocabularyQuestions } from "./vocabularyQuestions";
import { writingQuestions } from "./writingQuestions";

export const questions = [
  ...grammarQuestions,
  ...tensesQuestions,
  ...vocabularyQuestions,
  ...writingQuestions,
] as const;

export type Question = (typeof questions)[number];

export const getQuestionsByCategory = (
  category: Question["category"]
) =>
  questions.filter(
    (q) => q.category === category
  );

export const getQuestionsByDifficulty = (
  difficulty: Question["difficulty"]
) =>
  questions.filter(
    (q) => q.difficulty === difficulty
  );

export const getQuestionsByCategoryAndDifficulty = (
  category: Question["category"],
  difficulty: Question["difficulty"]
) =>
  questions.filter(
    (q) =>
      q.category === category &&
      q.difficulty === difficulty
  );

export const getRandomQuestions = (
  count: number
): Question[] => {
  const shuffled = [...questions].sort(
    () => Math.random() - 0.5
  );

  return shuffled.slice(0, count);
};

export const getRandomQuestionsByCategory = (
  category: Question["category"],
  count: number
): Question[] => {
  const filtered = questions.filter(
    (q) => q.category === category
  );

  const shuffled = [...filtered].sort(
    () => Math.random() - 0.5
  );

  return shuffled.slice(0, count);
};

export const getRandomQuestionsByDifficulty = (
  difficulty: Question["difficulty"],
  count: number
): Question[] => {
  const filtered = questions.filter(
    (q) => q.difficulty === difficulty
  );

  const shuffled = [...filtered].sort(
    () => Math.random() - 0.5
  );

  return shuffled.slice(0, count);
};

export const getRandomQuestionsByCategoryAndDifficulty = (
  category: Question["category"],
  difficulty: Question["difficulty"],
  count: number
) => {
  const filtered = questions.filter(
    (q) =>
      q.category === category &&
      q.difficulty === difficulty
  );

  const shuffled = [...filtered].sort(
    () => Math.random() - 0.5
  );

  return shuffled.slice(0, count);
};