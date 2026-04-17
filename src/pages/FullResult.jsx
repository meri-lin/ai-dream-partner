import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import { mockResult } from "../data/quiz";
import Navbar from "../components/Navbar";
import BgOrbs from "../components/BgOrbs";

export default function FullResult() {
  const navigate = useNavigate();
  const { isPaid, reset } = useQuiz();
  const [copied, setCopied] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    if (!isPaid) navigate("/preview");
  }, [isPaid, navigate]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "My AI Dream Partner",
        text: `I just met my AI Dream Partner — ${mockResult.name}! Try it yourself 💫`,
        url: window.location.origin,
      });
    } else {
      navigator.clipboard.writeText(
        `I just met my AI Dream Partner — ${mockResult.name}! Try it yourself: ${window.location.origin}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = mockResult.fullImageUrl;
    link.download = "dream-partner.jpg";
    link.target = "_blank";
    link.click();
  };

  const handleRestart = () => {
    reset();
    navigate("/");
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BgOrbs />
      <Navbar />

      <div className="relative z-10 min-h-screen px-6 pt-24 pb-16 flex flex-col items-center">
        <div className="w-full max-w-lg animate-fade-in">

          {/* Celebration header */}
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">🎉</div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
              Say hello to{" "}
              <span className="gradient-text">{mockResult.name}</span>
            </h1>
            <p className="text-gray-400">{mockResult.tagline}</p>
          </div>

          {/* Main result card */}
          <div
            ref={cardRef}
            className="card p-0 overflow-hidden mb-6"
            style={{
              border: "1px solid rgba(124,58,237,0.5)",
              boxShadow: "0 0 80px rgba(124,58,237,0.25), 0 0 40px rgba(219,39,119,0.15)",
            }}
          >
            {/* Full image */}
            <div className="relative">
              {!imageLoaded && (
                <div className="w-full h-80 shimmer rounded-t-3xl" />
              )}
              <img
                src={mockResult.fullImageUrl}
                alt={mockResult.name}
                className="w-full object-cover transition-all duration-700"
                style={{
                  height: "320px",
                  opacity: imageLoaded ? 1 : 0,
                  filter: "none",
                }}
                onLoad={() => setImageLoaded(true)}
              />

              {/* Gradient overlay at bottom of image */}
              <div
                className="absolute bottom-0 left-0 right-0 h-24"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,5,20,0.95), transparent)",
                }}
              />

              {/* Name on image */}
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                <div>
                  <h2 className="text-white font-bold text-xl leading-tight">
                    {mockResult.name}
                  </h2>
                  <p className="text-gray-300 text-sm">Age {mockResult.age}</p>
                </div>
                <div
                  className="px-3 py-1.5 rounded-xl text-sm font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(124,58,237,0.9), rgba(219,39,119,0.9))",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  ✦ {mockResult.compatibilityScore}% Match
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 space-y-5">
              {/* Traits */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                  Core Traits
                </p>
                <div className="flex flex-wrap gap-2">
                  {mockResult.traits.map((trait, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl text-sm font-medium"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(219,39,119,0.2))",
                        border: "1px solid rgba(167,139,250,0.3)",
                        color: "#c4b5fd",
                      }}
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                  Interests
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {mockResult.interests.map((interest, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-gray-300"
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-400 flex-shrink-0 inline-block" />
                      {interest}
                    </div>
                  ))}
                </div>
              </div>

              {/* Full description */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
                  About {mockResult.name}
                </p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {mockResult.fullDescription}
                </p>
              </div>

              {/* Compatibility bar */}
              <div
                className="rounded-2xl p-4"
                style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.25)" }}
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-violet-300">
                    Compatibility Score
                  </p>
                  <p className="text-2xl font-extrabold gradient-text">
                    {mockResult.compatibilityScore}%
                  </p>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${mockResult.compatibilityScore}%`,
                      background: "linear-gradient(90deg, #7c3aed, #db2777)",
                      transition: "width 1.5s ease",
                    }}
                  />
                </div>
                <p className="text-gray-400 text-xs mt-2">
                  Based on your personality answers • Top 6% match
                </p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <button
              className="btn-primary py-3.5 text-sm"
              onClick={handleDownload}
            >
              ⬇ Download Image
            </button>
            <button
              className="btn-secondary py-3.5 text-sm"
              onClick={handleShare}
            >
              {copied ? "✓ Copied!" : "↗ Share Result"}
            </button>
          </div>

          {/* Try again */}
          <div className="text-center">
            <button
              onClick={handleRestart}
              className="text-gray-500 hover:text-gray-300 text-sm transition-colors underline underline-offset-4"
            >
              ✦ Try again with new answers
            </button>
          </div>

          {/* Disclaimer */}
          <p className="text-center text-gray-700 text-xs mt-8">
            This is an AI-generated fictional character for entertainment purposes only.
          </p>
        </div>
      </div>
    </div>
  );
}
