import { useState } from "react";
import { Bot, Send, Sparkles, Target } from "lucide-react";
import { PersonaProfile } from "../types/career";
import { sendCopilotMessage } from "../services/aiService";
import { computeNextBestMove } from "../state/careerLogic";

interface CopilotViewProps {
  persona: PersonaProfile;
  simpleMode: boolean;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
}

const STARTER_PROMPTS = [
  "Should I learn Rust or Go for backend in 2026?",
  "How do I ask a senior for a referral?",
  "What should I finish in the next 7 days to raise my readiness?",
  "Should I pick MPC or MEC after Class 10 if I like startups and AI?",
];

export function CopilotView({
  persona,
  simpleMode,
  onUpdatePersona,
}: CopilotViewProps) {
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const nextMove = computeNextBestMove(persona);

  async function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user" as const,
      text: trimmed,
      timestamp: "Now",
    };

    const priorHistory = persona.copilotMessages.map((m) => ({
      role: m.role,
      text: m.text,
    }));
    const nextHistory = [...persona.copilotMessages, userMsg];
    onUpdatePersona((prev) => ({
      ...prev,
      copilotMessages: nextHistory,
    }));
    setInput("");
    setIsSending(true);

    const res = await sendCopilotMessage(trimmed, persona, priorHistory);

    const botMsg = {
      id: `a-${Date.now()}`,
      role: "assistant" as const,
      text: res.data,
      timestamp: "Now",
      source: res.source,
    };

    onUpdatePersona((prev) => ({
      ...prev,
      copilotMessages: [...prev.copilotMessages, botMsg],
    }));
    setIsSending(false);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Context Panel */}
      <aside className="lg:col-span-4 space-y-4">
        <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Bot className="w-5 h-5 text-indigo-400" />
            <div>
              <h1 className="text-lg font-bold text-zinc-50">
                Nexus Career Agent
              </h1>
              <p className="text-xs text-zinc-400">
                Context-aware mentor for {persona.name}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-emerald-500/35 bg-emerald-950/15 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
              <Target className="w-3.5 h-3.5" />
              <span>Next Best Move</span>
            </div>
            <div className="text-xs font-medium text-zinc-100">
              {nextMove.title}
            </div>
            <p className="text-[11px] text-zinc-300 leading-relaxed">
              {nextMove.reason}
            </p>
            <button
              type="button"
              onClick={() =>
                handleSend(
                  `Explain step-by-step how I should tackle "${nextMove.title}" this week.`
                )
              }
              className="mt-1 text-[11px] font-medium text-emerald-300 hover:text-emerald-200 underline cursor-pointer"
            >
              Ask Nexus for a step-by-step plan
            </button>
          </div>

          <div className="pt-3 border-t border-zinc-800 space-y-2.5">
            <div className="text-xs font-medium text-zinc-400">
              {simpleMode ? "Your Weekly Plan" : "Weekly Action Plan"}
            </div>
            <ul className="space-y-2 text-xs text-zinc-200 leading-relaxed">
              {persona.weeklyBriefing.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono text-indigo-400">0{i + 1}</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-zinc-800 space-y-2">
            <div className="text-xs font-medium text-zinc-400">
              Try Asking Nexus
            </div>
            <div className="space-y-1.5">
              {STARTER_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="w-full text-left px-3 py-2 rounded-lg border border-zinc-800 hover:border-indigo-500/60 bg-zinc-950/60 text-xs text-zinc-300 hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </section>
      </aside>

      {/* Right Chat Stream */}
      <section className="lg:col-span-8 rounded-xl border border-zinc-800 bg-zinc-900/50 flex flex-col min-h-[540px]">
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
          <div className="text-sm font-medium text-zinc-100">
            Interactive Mentorship Thread
          </div>
          <span className="text-xs text-zinc-400">
            Stage: {persona.stage} · {persona.sliders.weeklyHours}h/wk
          </span>
        </div>

        <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-[540px]">
          {persona.copilotMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "border border-zinc-800 bg-zinc-950 text-zinc-200"
                }`}
              >
                {msg.text
                  .replace(/^#{1,4}\s+/gm, "")
                  .split(/(\*\*[^*]+\*\*)/g)
                  .map((part, idx) =>
                    part.startsWith("**") && part.endsWith("**") ? (
                      <strong key={idx} className="font-semibold text-zinc-50">
                        {part.slice(2, -2)}
                      </strong>
                    ) : (
                      <span key={idx}>{part}</span>
                    )
                  )}
                {msg.role === "assistant" && msg.source && (
                  <div className="mt-2 pt-1.5 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-400">
                    Source:{" "}
                    {msg.source === "gemini"
                      ? "Live Gemini"
                      : "Built-in Fallback"}
                  </div>
                )}
              </div>
            </div>
          ))}
          {isSending && (
            <div className="flex justify-start">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-xs text-zinc-400 inline-flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Nexus is thinking...</span>
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="p-4 border-t border-zinc-800 flex items-center gap-3"
        >
          <label htmlFor="copilot-input" className="sr-only">
            Ask Nexus a career question
          </label>
          <input
            id="copilot-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about streams, tech stacks, projects, hackathons, or referrals..."
            className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            disabled={isSending || !input.trim()}
            className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </form>
      </section>
    </div>
  );
}
