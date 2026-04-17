import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BgOrbs from "../components/BgOrbs";

const steps = [
  { text: "Analyzing your personality…", icon: "🧠", delay: 0 },
  { text: "Mapping your emotional blueprint…", icon: "💫", delay: 900 },
  { text: "Crafting unique traits…", icon: "✨", delay: 1800 },
  { text: "Generating your dream partner…", icon: "💖", delay: 2700 },
  { text: "Adding the finishing touches…", icon: "🎨", delay: 3600 },
];

export default function Generating() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate steps
    const timers = steps.map((step, i) =>
      setTimeout(() => setActiveStep(i), step.delay)
    );

    // Animate progress bar
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 1.5;
      });
    }, 65);

    // Navigate after all steps
    const navTimer = setTimeout(() => {
      navigate("/preview");
    }, 4800);

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(interval);
      clearTimeout(navTimer);
    };
  }, [navigate]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6">
      <BgOrbs />

      <div className="relative z-10 w-full max-w-md text-center animate-fade-in">
        {/* Spinner rings */}
        <div className="relative w-40 h-40 mx-auto mb-12">
          {/* Outer ring */}
          <div
            className="absolute inset-0 rounded-full border-2 border-violet-500/20 spinner"
            style={{ borderTopColor: "#7c3aed" }}
          />
          {/* Middle ring */}
          <div
            className="absolute inset-4 rounded-full border-2 border-pink-500/20 spinner"
            style={{
              borderTopColor: "#db2777",
              animationDirection: "reverse",
              animationDuration: "1.8s",
            }}
          />
          {/* Inner circle */}
          <div className="absolute inset-8 rounded-full glass flex items-center justify-center">
            <span className="text-3xl" style={{ animation: "fadeIn 0.3s ease" }} key={activeStep}>
              {steps[activeStep]?.icon}
            </span>
          </div>

          {/* Pulse rings */}
          <div
            className="absolute inset-0 rounded-full border border-violet-500/30 ping-slow"
          />
        </div>

        {/* Status text */}
        <div className="mb-8 h-8">
          <p
            className="text-xl font-semibold text-white animate-fade-in"
            key={activeStep}
          >
            {steps[activeStep]?.text}
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-white/10 rounded-full h-2 mb-6 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, #7c3aed, #db2777)",
            }}
          />
        </div>
        <p className="text-gray-400 text-sm mb-12">{Math.min(Math.round(progress), 100)}% complete</p>

        {/* Steps list */}
        <div className="card text-left space-y-3">
          {steps.map((step, i) => (
            <div
              key={i}
              className="flex items-center gap-3 transition-all duration-300"
              style={{
                opacity: i <= activeStep ? 1 : 0.3,
                transform: i === activeStep ? "translateX(4px)" : "translateX(0)",
              }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 transition-all duration-300"
                style={{
                  background:
                    i < activeStep
                      ? "linear-gradient(135deg, #7c3aed, #db2777)"
                      : i === activeStep
                      ? "rgba(124,58,237,0.3)"
                      : "rgba(255,255,255,0.1)",
                  border:
                    i === activeStep
                      ? "1px solid rgba(167,139,250,0.6)"
                      : "1px solid transparent",
                }}
              >
                {i < activeStep ? "✓" : i === activeStep ? "●" : "○"}
              </div>
              <span
                className="text-sm"
                style={{ color: i <= activeStep ? "#e9d5ff" : "#6b7280" }}
              >
                {step.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
