import { questions } from "./questions";

export function getNextQuestionId(currentId: string): string | null {
  const currentIndex = questions.findIndex((q) => q.id === currentId);
  if (currentIndex === -1 || currentIndex === questions.length - 1) {
    return null;
  }
  return questions[currentIndex + 1].id;
}

export function getPreviousQuestionId(currentId: string): string | null {
  const currentIndex = questions.findIndex((q) => q.id === currentId);
  if (currentIndex <= 0) {
    return null;
  }
  return questions[currentIndex - 1].id;
}

export function getQuestionIndex(id: string): number {
  return questions.findIndex((q) => q.id === id);
}
