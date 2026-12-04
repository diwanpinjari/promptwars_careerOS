import { useState } from "react";
import { MessageSquare } from "lucide-react";
import { AiSource, InterviewTurn, PersonaProfile } from "../../types/career";
import { runMockInterviewTurn } from "../../services/aiService";
import { AiStatusBanner } from "../../components/ui/AiStatusBanner";

interface MockInterviewTabProps {
  persona: PersonaProfile;
  targetCareerTitle: string;
}

export function MockInterviewTab({
  persona,
  targetCareerTitle,
}: MockInterviewTabProps) {
  const [interviewTurns, setInterviewTurns] = useState<InterviewTurn[]>([
    {
      role: "interviewer",
      text: `Turn 1/3 (Project Deep Dive): Walk me through a recent project or technical challenge you built for ${targetCareerTitle}. What choice mattered most?`,
    },
  ]);
  const [interviewTurnNum, setInterviewTurnNum] = useState(1);
  const [interviewAnswer, setInterviewAnswer] = useState("");
  const [isInterviewLoading, setIsInterviewLoading] = useState(false);
  const [interviewSummary, setInterviewSummary] = useState("");
  const [interviewSource, setInterviewSource] = useState<AiSource | null>(null);
  const [interviewErrorReason, setInterviewErrorReason] = useState<
    string | null
  >(null);
  const [lastInterviewRetry, setLastInterviewRetry] = useState<{
    priorTurns: InterviewTurn[];
    answer: string;
    turnNum: number;
  } | null>(null);

  async function executeInterviewTurn(
    priorTurns: InterviewTurn[],
    answer: string,
    turnNum: number
  ) {
    setLastInterviewRetry({ priorTurns, answer, turnNum });
    setIsInterviewLoading(true);
    setInterviewErrorReason(null);

    const res = await runMockInterviewTurn(
      targetCareerTitle,
      persona.stage,
      priorTurns,
      answer,
      turnNum
    );

    setInterviewSource(res.source);
    setInterviewErrorReason(
      res.source === "fallback"
        ? res.errorReason || "AI service unavailable."
        : null
    );

    const updatedTurns: InterviewTurn[] = [
      ...priorTurns,
      {
        role: "candidate",
        text: answer,
        score: res.data.score,
        rubric: res.data.rubric,
        feedback: res.data.feedback,
        nextTip: res.data.nextTip,
        source: res.source,
      },
    ];

    if (res.data.nextQuestion && turnNum < 3) {
      updatedTurns.push({
        role: "interviewer",
        text: res.data.nextQuestion,
      });
      setInterviewTurnNum(turnNum + 1);
      setInterviewSummary("");
    } else {
      setInterviewSummary(res.data.finalSummary);
    }

    setInterviewTurns(updatedTurns);
    setIsInterviewLoading(false);
  }

  async function handleSubmitInterviewTurn(e: React.FormEvent) {
    e.preventDefault();
    if (!interviewAnswer.trim() || interviewSummary) return;

    const currentAnswer = interviewAnswer.trim();
    setInterviewAnswer("");
    await executeInterviewTurn(interviewTurns, currentAnswer, interviewTurnNum);
  }

  function handleResetInterview() {
    setInterviewTurns([
      {
        role: "interviewer",
        text: `Turn 1/3 (Project Deep Dive): Walk me through a recent project or technical challenge you built for ${targetCareerTitle}. What choice mattered most?`,
      },
    ]);
    setInterviewTurnNum(1);
    setInterviewSummary("");
    setInterviewAnswer("");
    setInterviewSource(null);
    setInterviewErrorReason(null);
    setLastInterviewRetry(null);
  }

  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
        <div className="flex items-center gap-2.5">
          <MessageSquare
            className="w-5 h-5 text-indigo-400"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-lg font-semibold text-zinc-100">
              3-Turn Technical &amp; Behavioral Mock Interview
            </h2>
            <p className="text-xs text-zinc-400">
              Calibrated for {persona.stage} · {targetCareerTitle}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleResetInterview}
          className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-zinc-700 hover:border-zinc-500 text-xs text-zinc-200 self-start sm:self-center cursor-pointer"
        >
          Restart Session
        </button>
      </div>

      <AiStatusBanner
        loading={isInterviewLoading}
        source={interviewSource}
        errorReason={interviewErrorReason}
        onRetry={
          lastInterviewRetry
            ? () =>
                executeInterviewTurn(
                  lastInterviewRetry.priorTurns,
                  lastInterviewRetry.answer,
                  lastInterviewRetry.turnNum
                )
            : undefined
        }
      />

      <div aria-busy={isInterviewLoading} className="space-y-4">
        {interviewTurns.map((turn, idx) => (
          <div
            key={idx}
            className={`rounded-lg border p-4 space-y-2.5 ${
              turn.role === "interviewer"
                ? "border-zinc-800 bg-zinc-950/70"
                : "border-indigo-500/30 bg-indigo-950/20"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
              <span className="font-medium text-zinc-200">
                {turn.role === "interviewer"
                  ? "Interviewer"
                  : `${persona.name} (Your Answer)`}
              </span>
              <div className="flex items-center gap-3">
                {turn.source && (
                  <span className="font-mono text-zinc-400">
                    {turn.source === "gemini"
                      ? "Live Gemini"
                      : "Built-in Fallback"}
                  </span>
                )}
                {typeof turn.score === "number" && (
                  <span className="font-mono tabular-nums text-emerald-400 font-semibold">
                    Overall: {turn.score}/100
                  </span>
                )}
              </div>
            </div>
            <p className="text-sm text-zinc-100 leading-relaxed">{turn.text}</p>

            {turn.rubric && (
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-800/80 text-xs font-mono tabular-nums">
                <div>
                  <span className="text-zinc-400">Clarity: </span>
                  <span className="text-zinc-100 font-semibold">
                    {turn.rubric.clarity}/100
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400">Depth: </span>
                  <span className="text-zinc-100 font-semibold">
                    {turn.rubric.depth}/100
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400">Practicality: </span>
                  <span className="text-zinc-100 font-semibold">
                    {turn.rubric.practicality}/100
                  </span>
                </div>
              </div>
            )}

            {turn.feedback && (
              <p className="text-xs text-zinc-300 pt-1">
                <span className="font-semibold text-indigo-300">
                  Feedback:{" "}
                </span>
                {turn.feedback}
              </p>
            )}

            {turn.nextTip && (
              <p className="text-xs text-amber-200/90">
                <span className="font-semibold text-amber-300">
                  Next-Time Tip:{" "}
                </span>
                {turn.nextTip}
              </p>
            )}
          </div>
        ))}
      </div>

      {interviewSummary ? (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 space-y-1.5">
          <div className="text-xs font-semibold text-emerald-300">
            Final Interview Debrief
          </div>
          <p className="text-sm text-zinc-100 leading-relaxed">
            {interviewSummary}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmitInterviewTurn} className="space-y-3 pt-2">
          <label htmlFor="interview-answer" className="sr-only">
            Your interview answer
          </label>
          <textarea
            id="interview-answer"
            rows={3}
            value={interviewAnswer}
            onChange={(e) => setInterviewAnswer(e.target.value)}
            placeholder="Type your answer (include what you built, one number/result, and why you chose that approach)..."
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 text-sm text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isInterviewLoading || !interviewAnswer.trim()}
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              {isInterviewLoading
                ? "Scoring Clarity, Depth & Practicality..."
                : `Submit Turn ${interviewTurnNum}/3`}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
