import { createContext, useContext, useState } from "react";

const QuizContext = createContext(null);

export function QuizProvider({ children }) {
  const [answers, setAnswers] = useState({});
  const [isPaid, setIsPaid] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const setAnswer = (questionId, answer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const unlock = () => setIsPaid(true);

  const reset = () => {
    setAnswers({});
    setIsPaid(false);
    setCurrentQuestion(0);
  };

  return (
    <QuizContext.Provider
      value={{ answers, setAnswer, isPaid, unlock, currentQuestion, setCurrentQuestion, reset }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used inside QuizProvider");
  return ctx;
}
