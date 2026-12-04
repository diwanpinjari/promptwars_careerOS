import { useEffect, useState } from "react";
import { Award, CheckCircle2, Clock, RotateCcw, Zap } from "lucide-react";
import { PersonaProfile, PracticeTopic } from "../../types/career";
import {
  applySkillDeltasToMatrix,
  filterPracticeQuestions,
  PRACTICE_ARENA_BANK,
  scorePracticeSession,
} from "../../state/careerDatasets";

interface PracticeArenaPanelProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNotify: (message: string) => void;
}

const TOPICS: PracticeTopic[] = [
  "All Topics",
  "DSA & Logic",
  "Web & APIs",
  "System Design",
  "AI & Data",
  "Product & SQL",
];

export function PracticeArenaPanel({
  persona,
  onUpdatePersona,
  onNotify,
}: PracticeArenaPanelProps) {
  const [topic, setTopic] = useState<PracticeTopic>("All Topics");
  const [timedMode, setTimedMode] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [sessionSubmitted, setSessionSubmitted] = useState(false);

  const questions = filterPracticeQuestions(PRACTICE_ARENA_BANK, topic, 5);
  const currentQ = questions[currentIndex];
  const selectedOption = currentQ ? answers[currentQ.id] : undefined;

  useEffect(() => {
    if (
      !timedMode ||
      sessionSubmitted ||
      !currentQ ||
      selectedOption !== undefined
    ) {
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [timedMode, sessionSubmitted, currentQ, selectedOption]);

  function handleSelectTopic(nextTopic: PracticeTopic) {
    setTopic(nextTopic);
    setCurrentIndex(0);
    setAnswers({});
    setSessionSubmitted(false);
    setSecondsLeft(45);
  }

  function handlePickOption(optionIdx: number) {
    if (!currentQ || selectedOption !== undefined) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionIdx,
    }));
  }

  function handleNextOrFinish() {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSecondsLeft(45);
      return;
    }

    const result = scorePracticeSession(questions, answers);
    setSessionSubmitted(true);
    onUpdatePersona((prev) => ({
      ...prev,
      skills: applySkillDeltasToMatrix(prev.skills, result.skillDeltas),
      practiceHistory: {
        sessionsCompleted: (prev.practiceHistory?.sessionsCompleted ?? 0) + 1,
        totalCorrect:
          (prev.practiceHistory?.totalCorrect ?? 0) + result.correctCount,
        totalAnswered:
          (prev.practiceHistory?.totalAnswered ?? 0) + result.total,
      },
    }));
    onNotify(
      `Practice Drill complete: ${result.correctCount}/${result.total} (${result.accuracyPercent}%) — Skill Gap Matrix updated!`
    );
  }

  function handleRestart() {
    setCurrentIndex(0);
    setAnswers({});
    setSessionSubmitted(false);
    setSecondsLeft(45);
  }

  const sessionScore = scorePracticeSession(questions, answers);
  const completedStats = persona.practiceHistory;

  return (
    <div className="space-y-6">
      {/* Arena Controls & Topic Filter */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-indigo-300 font-medium">
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Coding, System Design &amp; Role-Specific Drills</span>
            </div>
            <h2 className="text-xl font-bold text-zinc-50 mt-0.5">
              Practice Arena (Auto-Updates Your Skill Matrix)
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Complete multi-question scenario drills across DSA, Web APIs,
              System Design, AI &amp; SQL. Every completed set automatically
              boosts matching skills.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {completedStats && (
              <span className="text-xs font-mono tabular-nums text-emerald-400">
                {completedStats.sessionsCompleted}{" "}
                {completedStats.sessionsCompleted === 1 ? "Drill" : "Drills"} ·{" "}
                {completedStats.totalCorrect}/{completedStats.totalAnswered}{" "}
                Correct
              </span>
            )}
            <button
              type="button"
              aria-pressed={timedMode}
              onClick={() => {
                setTimedMode((t) => !t);
                setSecondsLeft(45);
              }}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                timedMode
                  ? "border-amber-500/60 bg-amber-500/15 text-amber-300"
                  : "border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600"
              }`}
            >
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{timedMode ? "45s Timer: On" : "Timer: Off"}</span>
            </button>
          </div>
        </div>

        <div className="pt-3 border-t border-zinc-800 flex flex-wrap items-center gap-1 p-1 bg-zinc-950 rounded-lg border border-zinc-800/80">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => handleSelectTopic(t)}
              className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                topic === t
                  ? "bg-indigo-600 text-white"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* Active Drill Card or Completion Summary */}
      {sessionSubmitted ? (
        <section className="rounded-xl border border-emerald-500/40 bg-zinc-900/60 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <Award
                className="w-6 h-6 text-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <div>
                <div className="text-xs font-mono text-emerald-400">
                  Drill Session Complete · {topic}
                </div>
                <h3 className="text-xl font-bold text-zinc-50 font-mono tabular-nums">
                  {sessionScore.correctCount}/{sessionScore.total} Correct (
                  {sessionScore.accuracyPercent}%)
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRestart}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium inline-flex items-center gap-1.5 self-start sm:self-center cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Practice Again</span>
            </button>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-300">
              Skill Matrix Gains Applied
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-emerald-300">
              {Object.entries(sessionScore.skillDeltas).map(([skill, pts]) => (
                <span key={skill}>
                  {skill} +{pts}%
                </span>
              ))}
            </div>
          </div>

          <div className="divide-y divide-zinc-800/80 border border-zinc-800 rounded-lg bg-zinc-950/60">
            {questions.map((q, i) => {
              const ok = answers[q.id] === q.correctIndex;
              return (
                <div key={q.id} className="p-4 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-zinc-400">
                      Q{i + 1} · {q.topic}
                    </span>
                    <span
                      className={`font-mono font-semibold ${
                        ok ? "text-emerald-400" : "text-amber-400"
                      }`}
                    >
                      {ok ? "Correct" : "Review"}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-zinc-100">
                    {q.prompt}
                  </div>
                  <div className="text-xs text-zinc-400">{q.explanation}</div>
                </div>
              );
            })}
          </div>
        </section>
      ) : currentQ ? (
        <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-zinc-400">
              <span className="font-mono text-indigo-300 font-semibold">
                Question {currentIndex + 1} of {questions.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentQ.topic}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQ.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-400 font-mono">
                Boosts: {currentQ.skillBoostTarget}
              </span>
            </div>

            {timedMode && (
              <span
                className={`font-mono tabular-nums font-semibold ${
                  secondsLeft <= 10 ? "text-amber-400" : "text-zinc-300"
                }`}
              >
                {secondsLeft}s remaining
              </span>
            )}
          </div>

          <h3 className="text-base font-semibold text-zinc-100 leading-relaxed">
            {currentQ.prompt}
          </h3>

          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const answered = selectedOption !== undefined;
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;

              let style =
                "border-zinc-800 bg-zinc-950/60 text-zinc-200 hover:border-indigo-500/60";
              if (answered) {
                if (isCorrect) {
                  style =
                    "border-emerald-500/70 bg-emerald-500/15 text-emerald-200";
                } else if (isSelected) {
                  style = "border-rose-500/70 bg-rose-500/15 text-rose-200";
                } else {
                  style = "border-zinc-800/60 bg-zinc-950/30 text-zinc-400";
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => handlePickOption(idx)}
                  className={`w-full text-left px-4 py-3 rounded-lg border text-sm leading-relaxed transition-colors cursor-pointer ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selectedOption !== undefined && (
            <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-zinc-300 leading-relaxed">
                <span className="font-semibold text-zinc-100">
                  Explanation:{" "}
                </span>
                {currentQ.explanation}
              </div>

              <button
                type="button"
                onClick={handleNextOrFinish}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {currentIndex < questions.length - 1
                    ? "Next Question"
                    : "Finish & Boost Skills"}
                </span>
              </button>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
