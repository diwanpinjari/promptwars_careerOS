import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";
import { CustomProfileInput } from "../types/career";

interface CustomProfileModalProps {
  open: boolean;
  onClose: () => void;
  onCreateProfile: (input: CustomProfileInput) => void;
}

const STAGE_OPTIONS = [
  "Class 10 / High School",
  "1st–2nd Year College",
  "3rd–Final Year College",
  "Recent Graduate",
];

const SUBJECT_PRESETS = [
  "Python",
  "Web Apps",
  "AI / Data",
  "UI Design",
  "APIs & Backend",
  "Math & Logic",
  "Product & Business",
];

export function CustomProfileModal({
  open,
  onClose,
  onCreateProfile,
}: CustomProfileModalProps) {
  const [name, setName] = useState("");
  const [stage, setStage] = useState(STAGE_OPTIONS[1]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Python",
    "Web Apps",
  ]);
  const [customSubject, setCustomSubject] = useState("");
  const [weeklyHours, setWeeklyHours] = useState(12);
  const [goal, setGoal] = useState("");

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function toggleInterest(tag: string) {
    setSelectedInterests((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const extra = customSubject
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const mergedInterests = Array.from(
      new Set([...selectedInterests, ...extra])
    );

    onCreateProfile({
      name: name.trim() || "Explorer",
      stage,
      interests:
        mergedInterests.length > 0 ? mergedInterests : ["Python", "Web Apps"],
      weeklyHours,
      goal:
        goal.trim() ||
        `Build clarity, portfolio projects, and readiness for ${stage}`,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-profile-title"
        className="w-full max-w-lg rounded-xl border border-zinc-700 bg-zinc-900 p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-zinc-800">
          <div>
            <h2
              id="custom-profile-title"
              className="text-lg font-bold text-zinc-50"
            >
              Create My Own Profile (30s Setup)
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Personalize your career paths, roadmap, projects, and weekly hours immediately—no sign-up needed.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile setup"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="custom-name"
                className="block text-xs font-medium text-zinc-300"
              >
                Your Name
              </label>
              <input
                id="custom-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Riya"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="custom-stage"
                className="block text-xs font-medium text-zinc-300"
              >
                Current Stage
              </label>
              <select
                id="custom-stage"
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-indigo-500"
              >
                {STAGE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-zinc-300">
              Favorite Subjects or Skills (Pick any)
            </span>
            <div className="flex flex-wrap gap-2">
              {SUBJECT_PRESETS.map((tag) => {
                const active = selectedInterests.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleInterest(tag)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "border-indigo-500 bg-indigo-600/20 text-indigo-200"
                        : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={customSubject}
              onChange={(e) => setCustomSubject(e.target.value)}
              placeholder="Or add more (e.g., Django, Robotics, Finance)..."
              aria-label="Additional subjects or skills"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="custom-hours"
                className="font-medium text-zinc-300"
              >
                Weekly Study Hours Available
              </label>
              <span className="font-mono tabular-nums text-indigo-300 font-semibold">
                {weeklyHours} hrs/week
              </span>
            </div>
            <input
              id="custom-hours"
              type="range"
              min={4}
              max={30}
              step={1}
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="custom-goal"
              className="block text-xs font-medium text-zinc-300"
            >
              Your Main Goal Right Now
            </label>
            <input
              id="custom-goal"
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., Pick my Class 11 stream or land my first internship"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-zinc-700 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Build My Custom Plan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
