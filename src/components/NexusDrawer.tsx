import { useEffect, useRef, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { AiSource, PersonaProfile } from "../types/career";
import { sendCopilotMessage } from "../services/aiService";
import { AiStatusBanner } from "./ui/AiStatusBanner";

interface NexusDrawerProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
}

export function NexusDrawer({ persona, onUpdatePersona }: NexusDrawerProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [lastSource, setLastSource] = useState<AiSource | null>(null);
  const [drawerErrorReason, setDrawerErrorReason] = useState<string | null>(
    null
  );
  const [lastRetryPayload, setLastRetryPayload] = useState<{
    prompt: string;
    priorHistory: Array<{ role: string; text: string }>;
  } | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && drawerMessagesRef.current) {
      drawerMessagesRef.current.scrollTop =
        drawerMessagesRef.current.scrollHeight;
    }
  }, [open, persona.copilotMessages.length, isSending]);

  useEffect(() => {
    if (!open) return;
    const triggerEl = triggerRef.current;
    const focusTimer = setTimeout(() => {
      const target = dialogRef.current?.querySelector<HTMLElement>(
        "#nexus-drawer-input"
      );
      target?.focus();
    }, 0);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      setTimeout(() => triggerEl?.focus?.(), 0);
    };
  }, [open]);

  async function dispatchDrawerMessage(
    trimmed: string,
    priorHistory: Array<{ role: string; text: string }>,
    replaceLastAssistant = false
  ) {
    setLastRetryPayload({ prompt: trimmed, priorHistory });
    setIsSending(true);
    setDrawerErrorReason(null);

    const res = await sendCopilotMessage(trimmed, persona, priorHistory);
    setLastSource(res.source);
    setDrawerErrorReason(
      res.source === "fallback"
        ? res.errorReason || "AI service unavailable."
        : null
    );

    onUpdatePersona((prev) => {
      const base =
        replaceLastAssistant &&
        prev.copilotMessages[prev.copilotMessages.length - 1]?.role ===
          "assistant"
          ? prev.copilotMessages.slice(0, -1)
          : prev.copilotMessages;
      return {
        ...prev,
        copilotMessages: [
          ...base,
          {
            id: `da-${Date.now()}`,
            role: "assistant",
            text: res.data,
            timestamp: "Now",
            source: res.source,
          },
        ],
      };
    });
    setIsSending(false);
  }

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
    onUpdatePersona((prev) => ({
      ...prev,
      copilotMessages: [...prev.copilotMessages, userMsg],
    }));
    setInput("");
    await dispatchDrawerMessage(trimmed, priorHistory, false);
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {!open ? (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ask Nexus AI Copilot"
          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium shadow-lg border border-indigo-400/30 inline-flex items-center gap-2 transition-transform hover:scale-[1.02] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          <Bot className="w-4 h-4" aria-hidden="true" />
          <span>Ask Nexus</span>
        </button>
      ) : (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Nexus Career Co-Pilot"
          className="w-[340px] sm:w-[390px] rounded-xl border border-zinc-700 bg-zinc-900 shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/60">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-indigo-400" aria-hidden="true" />
              <span className="text-sm font-semibold text-zinc-100">
                Nexus · {persona.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Nexus drawer"
              className="min-w-[44px] min-h-[44px] -mr-2 inline-flex items-center justify-center rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={drawerMessagesRef}
            aria-busy={isSending}
            aria-live="polite"
            className="p-4 space-y-3 max-h-72 overflow-y-auto"
          >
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
            {(isSending || lastSource === "fallback") && (
              <AiStatusBanner
                loading={isSending}
                source={lastSource}
                errorReason={drawerErrorReason}
                onRetry={
                  lastRetryPayload
                    ? () =>
                        dispatchDrawerMessage(
                          lastRetryPayload.prompt,
                          lastRetryPayload.priorHistory,
                          true
                        )
                    : undefined
                }
              />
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
              className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label="Send message to Nexus"
              className="min-w-[44px] min-h-[40px] p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white inline-flex items-center justify-center cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
