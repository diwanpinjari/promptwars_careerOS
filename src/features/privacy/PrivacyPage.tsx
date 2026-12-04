import { useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Trash2 } from "lucide-react";
import { ConfirmModal } from "../../components/ui/ConfirmModal";

interface PrivacyPageProps {
  onDeleteAllData: () => void;
}

export function PrivacyPage({ onDeleteAllData }: PrivacyPageProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="max-w-3xl space-y-6">
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>Privacy &amp; Data Notice</span>
        </div>

        <h1 className="text-2xl font-bold text-zinc-50">
          Privacy Policy &amp; Local-First Storage
        </h1>

        <p className="text-sm text-zinc-300 leading-relaxed">
          CareerOS keeps your student profile, academic tasks, skill progress,
          resume drafts, and saved opportunities stored locally in your
          browser&apos;s{" "}
          <code className="font-mono text-indigo-300">localStorage</code>. We do
          not maintain a remote user database, ad trackers, or third-party
          analytics cookies.
        </p>

        <div className="space-y-3 pt-2 border-t border-zinc-800 text-sm text-zinc-300 leading-relaxed">
          <h2 className="text-base font-semibold text-zinc-100">
            How AI Requests Are Processed
          </h2>
          <p>
            When you click an AI action (Diagnostic, Branch Roadmap, Project
            Blueprint, Resume Scan, Bullet Coach, Mock Interviewer, Eligibility
            Check, Live Resource Search, or Nexus Copilot), only the context
            required for that request is sent to our Express backend proxy and
            forwarded to Google Gemini API. Your API keys remain strictly on the
            server and are never exposed in client code.
          </p>
          <p>
            Avoid pasting sensitive personal identifiers (such as Aadhaar/PAN
            numbers, passwords, or private phone numbers) into resume drafts or
            copilot prompts.
          </p>
        </div>

        <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="min-h-[44px] px-4 py-2 rounded-lg bg-rose-700 hover:bg-rose-600 text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Delete my data</span>
          </button>

          <Link
            to="/dashboard"
            className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-xs font-medium text-zinc-200"
          >
            Return to Dashboard
          </Link>
        </div>
      </section>

      <ConfirmModal
        open={confirmOpen}
        title="Delete all local data"
        message="This will permanently delete all your progress, profile, checklist, and saved opportunities. Continue?"
        cancelLabel="Cancel"
        confirmLabel="Delete everything"
        danger
        onConfirm={() => {
          setConfirmOpen(false);
          onDeleteAllData();
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
