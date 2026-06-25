"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/stores/app-store";
import { Avatar } from "@/components/ui/avatar";

import { cn } from "@/lib/utils";
import { mockQuizQuestions } from "@/lib/mock-data";
import { Trophy, Star, Brain, Medal, Zap, Crown } from "lucide-react";

export function GamificationView() {
  const { user, users } = useAppStore();
  const [activeTab, setActiveTab] = useState<"profile" | "quiz" | "leaderboard">("profile");
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = mockQuizQuestions[quizIndex];
  const xpForNextLevel = (user?.level || 1) * 500;
  const xpProgress = ((user?.xp || 0) % 500) / 5;

  const leaderboard = [...users].sort((a, b) => b.xp - a.xp);

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setShowResult(true);
    if (index === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
    setTimeout(() => {
      setShowResult(false);
      setSelectedAnswer(null);
      setQuizIndex((prev) => (prev + 1) % mockQuizQuestions.length);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border bg-card">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Gamepad className="h-5 w-5 text-accent" />
          Games & Challenges
        </h2>
        <div className="flex gap-2 mt-3">
          {(["profile", "quiz", "leaderboard"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer capitalize",
                activeTab === tab
                  ? "bg-primary text-white"
                  : "text-muted-foreground hover:bg-foreground/5"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "profile" && user && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6 text-center space-y-4">
              <Avatar name={user.displayName} size="xl" className="mx-auto" />
              <div>
                <h3 className="text-xl font-bold">{user.displayName}</h3>
                <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
                  <Star className="h-4 w-4 text-accent" />
                  Level {user.level}
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{user.xp} XP</span>
                  <span>{xpForNextLevel} XP</span>
                </div>
                <div className="h-3 bg-foreground/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${xpProgress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Medal className="h-4 w-4 text-secondary" />
                Badges
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {user.badges.map((badge) => (
                  <div
                    key={badge.id}
                    className="bg-card border border-border rounded-xl p-3 text-center space-y-1"
                  >
                    <span className="text-2xl">{badge.icon}</span>
                    <p className="text-xs font-medium">{badge.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "quiz" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-secondary" />
                <span className="font-semibold">Quiz Challenge</span>
              </div>
              <span className="text-sm bg-accent/10 text-accent px-2 py-1 rounded-lg font-medium">
                Score: {score}
              </span>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
              <div className="text-xs text-muted-foreground">
                Category: {currentQuestion.category}
              </div>
              <h3 className="text-lg font-semibold">{currentQuestion.question}</h3>
              <div className="space-y-2">
                {currentQuestion.options.map((option, i) => (
                  <motion.button
                    key={i}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => !showResult && handleAnswer(i)}
                    disabled={showResult}
                    className={cn(
                      "w-full p-3 rounded-xl text-left text-sm font-medium transition-all border cursor-pointer",
                      showResult && i === currentQuestion.correctAnswer
                        ? "bg-mint/20 border-mint text-mint"
                        : showResult && i === selectedAnswer
                        ? "bg-destructive/20 border-destructive text-destructive"
                        : "border-border hover:border-primary/50 hover:bg-primary/5"
                    )}
                  >
                    {option}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "leaderboard" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="h-5 w-5 text-accent" />
              <span className="font-semibold">Weekly Leaderboard</span>
            </div>
            {leaderboard.map((u, i) => (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl",
                  i === 0 ? "bg-accent/10 border border-accent/30" : "bg-card border border-border"
                )}
              >
                <div className="w-8 text-center">
                  {i === 0 ? (
                    <Crown className="h-5 w-5 text-accent mx-auto" />
                  ) : (
                    <span className="text-sm font-bold text-muted-foreground">#{i + 1}</span>
                  )}
                </div>
                <Avatar name={u.displayName} size="sm" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{u.displayName}</p>
                  <p className="text-xs text-muted-foreground">Level {u.level}</p>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold text-accent">
                  <Zap className="h-3 w-3" />
                  {u.xp}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

function Gamepad({ className }: { className?: string }) {
  return <Gamepad2Icon className={className} />;
}

import { Gamepad2 as Gamepad2Icon } from "lucide-react";
