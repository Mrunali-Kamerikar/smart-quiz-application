import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Clock, Loader2, LayoutGrid } from "lucide-react";
import { BASE_URL } from "../../api";
import he from "he";
import { useProctoring } from "../hooks/useProctoring";

interface Question {
  question: string;
  options: string[];
}

export function QuizPage() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(600);
  const [isLoading, setIsLoading] = useState(true);
  const [difficulty, setDifficulty] = useState("medium");
  const [quizStarted, setQuizStarted] = useState(false);

  const enterFullscreen = async () => {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      await elem.requestFullscreen();
    }
  };

  const startCamera = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true });
    } catch {
      alert("Camera permission denied");
    }
  };

  const handleViolation = () => {
    if (!quizStarted) return;
    alert("⚠️ Suspicious activity detected!");
  };

  const { violations } = useProctoring(handleViolation);

  useEffect(() => {
    if (!quizStarted) return;
    if (violations >= 3) {
      alert("🚫 Too many violations. Submitting test.");
      handleSubmit();
    }
  }, [violations, quizStarted]);

  const getQuizDuration = (difficulty: string) => {
    if (difficulty === "easy") return 600;
    if (difficulty === "medium") return 480;
    return 300;
  };

  const loadQuestions = async () => {
    const storedDifficulty = localStorage.getItem("quizDifficulty") || "medium";

    setDifficulty(storedDifficulty);
    setIsLoading(true);

    const res = await fetch(
      `${BASE_URL}/questions?difficulty=${storedDifficulty}`
    );

    const data = await res.json();

    setQuestions(data);
    setAnswers(Array(data.length).fill(null));
    setTimeLeft(getQuizDuration(storedDifficulty));

    setIsLoading(false);
  };

  const startQuiz = async () => {
    await enterFullscreen();
    await startCamera();
    setQuizStarted(true);
    loadQuestions();
  };

  useEffect(() => {
    if (!quizStarted || isLoading || questions.length === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === 60) alert("⚠️ Only 1 minute left!");
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizStarted, isLoading, questions]);

  useEffect(() => {
    if (!quizStarted) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (["1", "2", "3", "4"].includes(e.key)) {
        handleAnswer(parseInt(e.key) - 1);
      }

      if (e.key === "ArrowRight" && answers[currentQuestion]) {
        setCurrentQuestion((p) => p + 1);
      }

      if (e.key === "ArrowLeft") {
        setCurrentQuestion((p) => Math.max(p - 1, 0));
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [quizStarted, currentQuestion, answers]);

  const handleAnswer = (index: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = questions[currentQuestion].options[index];
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    const res = await fetch(`${BASE_URL}/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers })
    });

    const data = await res.json();

    localStorage.setItem("quizScore", data.score.toString());
    localStorage.setItem("quizTotal", questions.length.toString());

    navigate("/result");
  };

  const progress =
    questions.length > 0
      ? ((currentQuestion + 1) / questions.length) * 100
      : 0;

  const answeredCount = answers.filter((a) => a !== null).length;

  if (!quizStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <h1 className="text-xl font-semibold mb-4">
            Start Proctored Quiz
          </h1>
          <Button onClick={startQuiz}>Start Quiz</Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin w-10 h-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* HEADER */}
      <div className="bg-white border-b px-6 py-4 flex justify-between">
        <h1 className="font-semibold">
          Smart Quiz ({difficulty})
        </h1>

        <div className="flex gap-4 items-center">
          <span className="text-red-500">
            Violations: {violations}
          </span>

          <div className="flex items-center gap-2 bg-indigo-100 px-3 py-1 rounded">
            <Clock />
            <span>
              {Math.floor(timeLeft / 60)}:
              {String(timeLeft % 60).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      {/* PROGRESS */}
      <div className="px-6 py-4">
        <div className="flex justify-between text-sm mb-2">
          <span>
            Question {currentQuestion + 1} / {questions.length}
          </span>
          <span>{answeredCount} answered</span>
        </div>
        <Progress value={progress} />
      </div>

      <div className="flex flex-1">
        {/* MAIN */}
        <div className="flex-1 p-6">
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-4">
              {he.decode(questions[currentQuestion].question)}
            </h2>

            <div className="space-y-3">
              {questions[currentQuestion].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className={`w-full flex justify-between items-center p-3 border rounded ${
                    answers[currentQuestion] === opt
                      ? "bg-indigo-100 border-indigo-500"
                      : "hover:border-indigo-300"
                  }`}
                >
                  <span className="text-gray-900 font-medium">
                    {he.decode(opt)}
                  </span>

                  <span className="text-gray-400 text-sm">
                    Press {i + 1}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex justify-between mt-6">
              <Button
                disabled={currentQuestion === 0}
                onClick={() =>
                  setCurrentQuestion((p) => p - 1)
                }
              >
                Previous
              </Button>

              <Button
                onClick={
                  currentQuestion === questions.length - 1
                    ? handleSubmit
                    : () =>
                        setCurrentQuestion((p) => p + 1)
                }
              >
                {currentQuestion === questions.length - 1
                  ? "Submit"
                  : "Next"}
              </Button>
            </div>
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="w-72 bg-white border-l p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <LayoutGrid /> Question Palette
          </h3>

          {/* LEGEND */}
          <div className="space-y-2 text-sm mb-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              Answered
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-300 rounded"></div>
              Not Answered
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-indigo-500 rounded"></div>
              Current
            </div>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-4 gap-3">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentQuestion(i)}
                className={`h-10 rounded font-semibold ${
                  i === currentQuestion
                    ? "bg-indigo-500 text-white"
                    : answers[i]
                    ? "bg-green-500 text-white"
                    : "bg-gray-200"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          {/* STATS */}
          <div className="mt-6">
            <p className="font-bold">{answeredCount}</p>
            <p className="text-sm text-gray-500">
              Questions Answered
            </p>

            <p className="font-bold mt-4">
              {questions.length - answeredCount}
            </p>
            <p className="text-sm text-gray-500">
              Questions Remaining
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}