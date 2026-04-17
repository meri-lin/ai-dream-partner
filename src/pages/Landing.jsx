import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import Navbar from "../components/Navbar";
import BgOrbs from "../components/BgOrbs";

const features = [
  { icon: "🧠", title: "Personality-Matched", desc: "AI analyzes your answers deeply" },
  { icon: "💫", title: "Unique to You", desc: "No two results are ever the same" },
  { icon: "🔒", title: "Private & Secure", desc: "Your data stays on your device" },
];

const testimonials = [
  { name: "Sofia K.", text: "Shockingly accurate. I actually cried a little 😭", stars: 5 },
  { name: "Marco T.", text: "This is the most fun I've had on the internet in years.", stars: 5 },
  { name: "Yui N.", text: "My result felt like someone truly understood me.", stars: 5 },
];

export default function Landing() {
  const navigate = useNavigate();
  const { reset } = useQuiz();

  const handleStart = () => {
    reset();
    navigate("/quiz");
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BgOrbs />
      <Navbar />

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6 pt-20 pb-12">
        {/* Badge */}
        <div className="animate-fade-in mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-violet-300 border border-violet-500/30">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse inline-block"></span>
            Powered by Advanced AI
          </span>
        </div>

        {/* Headline */}
        <h1 className="animate-fade-in-delay-1 text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-6 max-w-4xl">
          Create Your{" "}
          <span className="gradient-text">AI Dream</span>
          <br />
          Partner
        </h1>

        <p className="animate-fade-in-delay-2 text-lg sm:text-xl text-gray-400 max-w-xl mb-10 leading-relaxed">
          Answer 6 questions and watch AI craft your perfectly personalized dream
          partner — matched to your soul, not just your preferences.
        </p>

        {/* CTA */}
        <div className="animate-fade-in-delay-3 flex flex-col sm:flex-row gap-4 items-center mb-16">
          <button
            className="btn-primary text-lg px-10 py-4 w-full sm:w-auto"
            onClick={handleStart}
          >
            <span>✦</span> Start Now — It's Free
          </button>
          <p className="text-gray-500 text-sm">Takes only 2 minutes</p>
        </div>

        {/* Floating preview card */}
        <div className="animate-fade-in-delay-4 relative w-full max-w-sm mx-auto">
          <div
            className="card p-0 overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(219,39,119,0.2))",
              border: "1px solid rgba(124,58,237,0.4)",
            }}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&h=360&fit=crop&crop=face"
                alt="Preview"
                className="w-full h-52 object-cover"
                style={{ filter: "blur(8px) brightness(0.6)" }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="w-14 h-14 rounded-2xl glass-strong flex items-center justify-center text-2xl">
                  🔒
                </div>
                <p className="text-white font-semibold text-sm">Your result awaits</p>
                <p className="text-gray-300 text-xs">Complete the quiz to reveal</p>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="text-white font-semibold text-sm">??? Mystère</p>
                <p className="text-gray-400 text-xs">Age 25 · Your perfect match</p>
              </div>
              <div className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "rgba(124,58,237,0.3)", color: "#c4b5fd" }}>
                94% match
              </div>
            </div>
          </div>

          {/* Glow */}
          <div
            className="absolute inset-0 rounded-3xl -z-10"
            style={{
              background: "radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)",
              filter: "blur(30px)",
            }}
          />
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-6 py-16 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="card text-center hover:border-violet-500/30"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 px-6 py-12 max-w-4xl mx-auto">
        <h2 className="text-center text-2xl font-bold mb-8 gradient-text">
          What people say
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <div key={i} className="card">
              <div className="flex gap-0.5 mb-3">
                {Array(t.stars)
                  .fill(0)
                  .map((_, j) => (
                    <span key={j} className="text-amber-400 text-sm">★</span>
                  ))}
              </div>
              <p className="text-gray-300 text-sm mb-3 italic">"{t.text}"</p>
              <p className="text-gray-500 text-xs font-medium">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 text-center px-6 py-20">
        <p className="text-gray-400 mb-6 text-lg">Ready to meet your dream partner?</p>
        <button className="btn-primary text-lg px-12 py-4" onClick={handleStart}>
          ✦ Start Your Journey
        </button>
        <p className="text-gray-600 text-xs mt-4">Free to try • Unlock for €2.99 • Instant results</p>
      </section>
    </div>
  );
}
