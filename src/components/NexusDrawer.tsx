import { useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { PersonaProfile } from "../types/career";
import { sendCopilotMessage } from "../services/aiService";

interface NexusDrawerProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
}

export function NexusDrawer({ persona, onUpdatePersona }: NexusDrawerProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    const userMsg = {
      id: `du-${Date.now()}`,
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

    onUpdatePersona((prev) => ({
      ...prev,
      copilotMessages: [
        ...prev.copilotMessages,
        {
          id: `da-${Date.now()}`,
          role: "assistant",
          text: res.data,
          timestamp: "Now",
        },
      ],
    }));
    setIsSending(false);
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Nexus AI Copilot"
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium shadow-lg border border-indigo-400/30 inline-flex items-center gap-2 transition-transform hover:scale-[1.02] cursor-pointer"
        >
          <Bot className="w-4 h-4" />
          <span>Ask Nexus</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="Nexus Career Co-Pilot"
          className="w-[340px] sm:w-[390px] rounded-xl border border-zinc-700 bg-zinc-900 shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/60">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-semibold text-zinc-100">
                Nexus · {persona.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Nexus drawer"
              className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 max-h-72 overflow-y-auto">
            {persona.copilotMessages.slice(-5).map((m) => (
              <div
                key={m.id}
                className={`rounded-lg px-3 py-2 text-xs leading-relaxed whitespace-pre-line ${
                  m.role === "user"
                    ? "bg-indigo-600 text-white ml-8"
                    : "bg-zinc-950 border border-zinc-800 text-zinc-200 mr-6"
                }`}
              >
                {m.text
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
              </div>
            ))}
            {isSending && (
              <div className="text-xs text-zinc-400">Nexus is typing...</div>
            )}
          </div>

          <form
            onSubmit={handleSend}
            className="p-3 border-t border-zinc-800 flex items-center gap-2 bg-zinc-950/40"
          >
            <label htmlFor="nexus-drawer-input" className="sr-only">
              Message Nexus
            </label>
            <input
              id="nexus-drawer-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a quick career question..."
              className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label="Send message to Nexus"
              className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
