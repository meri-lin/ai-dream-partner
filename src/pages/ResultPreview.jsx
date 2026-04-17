import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import { mockResult } from "../data/quiz";
import Navbar from "../components/Navbar";
import BgOrbs from "../components/BgOrbs";

export default function ResultPreview() {
  const navigate = useNavigate();
  const { unlock } = useQuiz();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleUnlock = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      unlock();
      navigate("/result");
    }, 1800);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BgOrbs />
      <Navbar />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-12">
        <div className="w-full max-w-md animate-fade-in">

          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-emerald-400 border border-emerald-500/30 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block"></span>
              Your match is ready!
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Meet Your{" "}
              <span className="gradient-text">Dream Partner</span>
            </h1>
            <p className="text-gray-400 text-sm">Unlock to see your full personalized result</p>
          </div>

          {/* Result card with blur */}
          <div
            className="card p-0 overflow-hidden mb-6"
            style={{
              border: "1px solid rgba(124,58,237,0.4)",
              boxShadow: "0 0 60px rgba(124,58,237,0.2)",
            }}
          >
            {/* Image area */}
            <div className="relative">
              <img
                src={mockResult.imageUrl}
                alt="Dream Partner"
                className="w-full h-72 object-cover"
                style={{ filter: "blur(14px) brightness(0.5)", transform: "scale(1.05)" }}
              />

              {/* Lock overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-3 glass-strong"
                  style={{ border: "1px solid rgba(167,139,250,0.4)" }}
                >
                  🔒
                </div>
                <p className="text-white font-semibold mb-1">Unlock to Reveal</p>
                <p className="text-gray-300 text-sm">Your perfect match is hiding here</p>
              </div>

              {/* Match badge */}
              <div
                className="absolute top-3 right-3 px-3 py-1.5 rounded-xl text-xs font-bold"
                style={{
                  background: "linear-gradient(135deg, rgba(124,58,237,0.8), rgba(219,39,119,0.8))",
                  backdropFilter: "blur(10px)",
                }}
              >
                ✦ {mockResult.compatibilityScore}% match
              </div>
            </div>

            {/* Info area */}
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div
                    className="w-28 h-5 rounded-lg shimmer mb-2"
                  />
                  <div className="w-20 h-3.5 rounded-lg shimmer" />
                </div>
                <div className="w-16 h-6 rounded-lg shimmer" />
              </div>

              {/* Preview text */}
              <div className="relative">
                <p className="text-gray-300 text-sm leading-relaxed">
                  {mockResult.previewText}
                </p>
                {/* Fade out effect */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-8"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent, rgba(10,10,20,0.95))",
                  }}
                />
              </div>

              {/* Locked traits */}
              <div className="flex gap-2 mt-4 flex-wrap">
                {mockResult.traits.map((trait, i) => (
                  <div
                    key={i}
                    className="px-3 py-1 rounded-full text-xs font-medium shimmer h-6 w-20"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      filter: "blur(3px)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Unlock CTA */}
          <div
            className="card text-center"
            style={{ border: "1px solid rgba(124,58,237,0.3)" }}
          >
            <div className="text-4xl mb-2">💎</div>
            <h3 className="text-white font-bold text-lg mb-1">
              Unlock Your Full Result
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Get your complete match — full image, detailed personality, and more.
            </p>

            <div className="flex items-center justify-center gap-4 mb-5">
              {["Full HD Image", "Full Profile", "Share & Download"].map((f, i) => (
                <div key={i} className="flex items-center gap-1 text-xs text-gray-300">
                  <span className="text-emerald-400">✓</span> {f}
                </div>
              ))}
            </div>

            <button
              className="btn-primary w-full text-lg py-4 mb-3"
              onClick={handleUnlock}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <span className="flex items-center justify-center gap-2">
                  <span
                    className="w-5 h-5 rounded-full border-2 border-white/30 spinner"
                    style={{ borderTopColor: "white" }}
                  />
                  Processing…
                </span>
              ) : (
                "🔓 Unlock Full Result — €2.99"
              )}
            </button>

            <p className="text-gray-600 text-xs">
              Secure payment · One-time only · Instant access
            </p>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <div className="flex -space-x-2">
              {["🧑", "👩", "🧔", "👱"].map((e, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full glass flex items-center justify-center text-xs border border-white/20"
                >
                  {e}
                </div>
              ))}
            </div>
            <p className="text-gray-500 text-xs">
              <span className="text-white font-medium">12,847</span> people unlocked today
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
