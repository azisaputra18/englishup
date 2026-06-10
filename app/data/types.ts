export type Difficulty = "easy" | "medium" | "hard";

export type Question = {
  id: number;
  category: "grammar" | "vocabulary" | "writing" | "tenses";
  difficulty: Difficulty;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};