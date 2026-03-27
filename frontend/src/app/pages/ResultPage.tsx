import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Trophy, RotateCcw, Award, Target, TrendingUp } from "lucide-react";
import confetti from "canvas-confetti";

export function ResultPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    const storedUsername = localStorage.getItem("quizUsername");
    const storedScore = localStorage.getItem("quizScore");
    const storedTotal = localStorage.getItem("quizTotal");

    if (!storedUsername || !storedScore || !storedTotal) {
      navigate("/");
      return;
    }

    const scoreNum = parseInt(storedScore);
    const totalNum = parseInt(storedTotal);
    const percentageNum = Math.round((scoreNum / totalNum) * 100);

    setUsername(storedUsername);
    setScore(scoreNum);
    setTotal(totalNum);
    setPercentage(percentageNum);

    // Trigger confetti for good scores
    if (percentageNum >= 70) {
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      }, 500);
    }
  }, [navigate]);

  const handleRetry = () => {
    localStorage.removeItem("quizScore");
    localStorage.removeItem("quizTotal");
    localStorage.removeItem("quizAnswers");
    navigate("/quiz");
  };

  const handleNewQuiz = () => {
    localStorage.clear();
    navigate("/");
  };

  const getPerformanceLevel = () => {
    if (percentage >= 90) return { text: "Outstanding!", color: "text-secondary", icon: Trophy };
    if (percentage >= 70) return { text: "Excellent!", color: "text-secondary", icon: Award };
    if (percentage >= 50) return { text: "Good Job!", color: "text-primary", icon: Target };
    return { text: "Keep Trying!", color: "text-muted-foreground", icon: TrendingUp };
  };

  const performance = getPerformanceLevel();
  const PerformanceIcon = performance.icon;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-card rounded-[12px] shadow-lg border border-border p-8">
          {/* Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-center mb-6"
          >
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${
              percentage >= 70 ? "bg-secondary/10" : "bg-primary/10"
            } mb-4`}>
              <PerformanceIcon className={`w-10 h-10 ${
                percentage >= 70 ? "text-secondary" : "text-primary"
              }`} />
            </div>
            <h1 className="text-3xl font-semibold text-foreground mb-2">Quiz Completed!</h1>
            <p className="text-muted-foreground">Great work, {username}!</p>
          </motion.div>

          {/* Score Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-accent/50 rounded-lg p-6 mb-6"
          >
            <div className="text-center mb-4">
              <div className="text-6xl font-bold text-foreground mb-2">
                {score}<span className="text-3xl text-muted-foreground">/{total}</span>
              </div>
              <p className="text-sm text-muted-foreground">Your Score</p>
            </div>

            {/* Percentage */}
            <div className="relative h-3 bg-muted rounded-full overflow-hidden mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
                className={`h-full ${
                  percentage >= 70 ? "bg-secondary" : percentage >= 50 ? "bg-primary" : "bg-destructive"
                }`}
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Performance</span>
              <span className={`font-semibold ${performance.color}`}>
                {percentage}% - {performance.text}
              </span>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 gap-4 mb-6"
          >
            <div className="bg-secondary/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-secondary mb-1">{score}</div>
              <div className="text-xs text-muted-foreground">Correct</div>
            </div>
            <div className="bg-destructive/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-destructive mb-1">{total - score}</div>
              <div className="text-xs text-muted-foreground">Incorrect</div>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="space-y-3"
          >
            <Button
              onClick={handleRetry}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Retry Quiz
            </Button>
            <Button
              onClick={handleNewQuiz}
              variant="outline"
              className="w-full h-12 border-border rounded-lg hover:bg-accent"
            >
              Take New Quiz
            </Button>
          </motion.div>

          {/* Footer Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 text-center"
          >
            <p className="text-xs text-muted-foreground">
              {percentage >= 70
                ? "🎉 Amazing performance! Keep up the great work!"
                : percentage >= 50
                ? "💪 Good effort! Practice makes perfect!"
                : "📚 Don't give up! Every attempt makes you better!"}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
