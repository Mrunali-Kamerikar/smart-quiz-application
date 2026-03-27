import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { BookOpen, Sparkles, Zap, Target, Award } from "lucide-react";

export function LoginPage() {
  const [username, setUsername] = useState("");
  const [category, setCategory] = useState("general");
  const [difficulty, setDifficulty] = useState("medium");
  const navigate = useNavigate();

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      localStorage.setItem("quizUsername", username);
      localStorage.setItem("quizCategory", category);
      localStorage.setItem("quizDifficulty", difficulty);
      navigate("/quiz");
    }
  };

  const getDifficultyIcon = (level: string) => {
    switch (level) {
      case "easy":
        return <Target className="w-4 h-4" />;
      case "medium":
        return <Zap className="w-4 h-4" />;
      case "hard":
        return <Award className="w-4 h-4" />;
      default:
        return <Target className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-card rounded-[12px] shadow-lg border border-border p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4"
            >
              <BookOpen className="w-8 h-8 text-primary" />
            </motion.div>
            <h1 className="text-3xl font-semibold text-foreground mb-2">Smart Quiz App</h1>
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Sparkles className="w-4 h-4" />
              <p className="text-sm">Welcome! Ready to test your knowledge?</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleStartQuiz} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Enter Your Name</Label>
              <Input
                id="username"
                type="text"
                placeholder="John Doe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="bg-input-background border-border rounded-lg h-12 px-4 focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Select Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="bg-input-background border-border rounded-lg h-12 px-4">
                  <SelectValue placeholder="Choose a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Knowledge</SelectItem>
                  <SelectItem value="science">Science & Technology</SelectItem>
                  <SelectItem value="history">History</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                  <SelectItem value="geography">Geography</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="difficulty">Difficulty Level</Label>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger className="bg-input-background border-border rounded-lg h-12 px-4">
                  <SelectValue placeholder="Choose difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-secondary" />
                      <span>Easy</span>
                      <span className="text-xs text-muted-foreground">(10 mins)</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="medium">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-primary" />
                      <span>Medium</span>
                      <span className="text-xs text-muted-foreground">(8 mins)</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="hard">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-destructive" />
                      <span>Hard</span>
                      <span className="text-xs text-muted-foreground">(5 mins)</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Difficulty Info Card */}
            <div className="bg-accent/30 rounded-lg p-4 border border-border">
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {difficulty === "easy" && <Target className="w-5 h-5 text-secondary" />}
                  {difficulty === "medium" && <Zap className="w-5 h-5 text-primary" />}
                  {difficulty === "hard" && <Award className="w-5 h-5 text-destructive" />}
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">
                    {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Mode
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {difficulty === "easy" && "Perfect for beginners. 10 questions with 10 minutes."}
                    {difficulty === "medium" && "Balanced challenge. 10 questions with 8 minutes."}
                    {difficulty === "hard" && "Expert level. 10 questions with just 5 minutes!"}
                  </p>
                </div>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Start Quiz
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground">
              Test your knowledge with our interactive quiz platform
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
