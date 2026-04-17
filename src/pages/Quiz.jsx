import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import { questions } from "../data/quiz";
import Navbar from "../components/Navbar";
import BgOrbs from "../components/BgOrbs";
import ProgressBar from "../components/ProgressBar";

export default function Quiz() {
  const navigate = useNavigate();
  const { answers, setAnswer, currentQuestion, setCurrentQuestion } = useQuiz();
  const [selected, setSelected] = useState(answers[questions[currentQuestion]?.id] || null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const q = questions[currentQuestion];
  const isLast = currentQuestion === questions.length - 1;

  const handleSelect = (optionId) => {
    if (isTransitioning) return;
    setSelected(optionId);
  };

  const handleNext = () => {
    if (!selected || isTransitioning) return;
    setAnswer(q.id, selected);
    setIsTransitioning(true);

    setTimeout(() => {
      if (isLast) {
        navigate("/generating");
      } else {
        setCurrentQuestion(currentQuestion + 1);
        setSelected(answers[questions[currentQuestion + 1]?.id] || null);
        setIsTransitioning(false);
      }
    }, 300);
  };

  const handleBack = () => {
    if (currentQuestion === 0) {
      navigate("/");
      return;
    }
    setCurrentQuestion(currentQuestion - 1);
    setSelected(answers[questions[currentQuestion - 1]?.id] || null);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BgOrbs />
      <Navbar />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-12">
        <div
          className="w-full max-w-lg"
          style={{
            opacity: isTransitioning ? 0 : 1,
            transform: isTransitioning ? "translateY(-10px)" : "translateY(0)",
            transition: "opacity 0.3s ease, transform 0.3s ease",
          }}
        >
          {/* Progress */}
          <div className="mb-8 animate-fade-in">
            <ProgressBar current={currentQuestion + 1} total={questions.length} />
          </div>

          {/* Question card */}
          <div className="card mb-6 animate-fade-in">
            <div className="text-4xl mb-4">{q.emoji}</div>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {q.question}
            </h2>
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {q.options.map((opt, i) => {
              const isActive = selected === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelect(opt.id)}
                  className="relative text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer group"
                  style={{
                    background: isActive
                      ? "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(219,39,119,0.3))"
                      : "rgba(255,255,255,0.05)",
                    borderColor: isActive
                      ? "rgba(167,139,250,0.6)"
                      : "rgba(255,255,255,0.1)",
                    transform: isActive ? "scale(1.02)" : "scale(1)",
                    animationDelay: `${i * 80}ms`,
                  }}
                >
                  {isActive && (
                    <div
                      className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                      style={{ background: "linear-gradient(135deg, #7c3aed, #db2777)" }}
                    >
                      ✓
                    </div>
                  )}
                  <span className="block text-2xl mb-2">{opt.icon}</span>
                  <span
                    className="text-sm font-medium leading-tight"
                    style={{ color: isActive ? "#e9d5ff" : "#d1d5db" }}
                  >
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              className="btn-secondary flex-shrink-0 px-5 py-3 text-sm"
            >
              ← Back
            </button>
            <button
              className="btn-primary flex-1 py-4"
              disabled={!selected}
              onClick={handleNext}
            >
              {isLast ? "✦ Generate My Partner" : "Next →"}
            </button>
          </div>

          {/* Question dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {questions.map((_, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === currentQuestion ? "20px" : "6px",
                  height: "6px",
                  background:
                    i < currentQuestion
                      ? "#7c3aed"
                      : i === currentQuestion
                      ? "linear-gradient(90deg, #7c3aed, #db2777)"
                      : "rgba(255,255,255,0.2)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
