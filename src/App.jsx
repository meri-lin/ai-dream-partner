import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QuizProvider } from "./context/QuizContext";
import Landing from "./pages/Landing";
import Quiz from "./pages/Quiz";
import Generating from "./pages/Generating";
import ResultPreview from "./pages/ResultPreview";
import FullResult from "./pages/FullResult";

export default function App() {
  return (
    <QuizProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/generating" element={<Generating />} />
          <Route path="/preview" element={<ResultPreview />} />
          <Route path="/result" element={<FullResult />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QuizProvider>
  );
}
