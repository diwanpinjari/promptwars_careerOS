import { useEffect, useState } from "react";
import { BookOpen, GraduationCap, Sparkles, X } from "lucide-react";
import { CustomProfileInput, PersonaProfile } from "../types/career";

interface CustomProfileModalProps {
  open: boolean;
  onClose: () => void;
  onCreateProfile: (input: CustomProfileInput) => void;
  initialProfile?: PersonaProfile | null;
}

const STAGE_OPTIONS = [
  "Class 10 / High School",
  "Class 11 (Science MPC / Commerce with Math)",
  "Class 12 (Board Exams & Entrances)",
  "1st Year College (Sem 1–2 / Foundations)",
  "2nd Year College (Sem 3–4 / Core CS & DSA)",
  "3rd Year College (Sem 5–6 / Systems & Internships)",
  "Final Year College (Sem 7–8 / Capstone & Placements)",
  "Recent Graduate / Early Career",
];

const SUBJECT_PRESETS = [
  "Data Structures & Algorithms",
  "Database Systems (SQL)",
  "Python & AI",
  "React & Web Apps",
  "Operating Systems",
  "System Design",
  "Mathematics & Logic",
];

function getDefaultTermForStage(stg: string): string {
  const s = stg.toLowerCase();
  if (s.includes("10")) return "Class 10 Board Session (Term 2)";
  if (s.includes("11")) return "Class 11 (Annual School Exams)";
  if (s.includes("12")) return "Class 12 Pre-Boards & National Entrances";
  if (s.includes("1st")) return "Semester 2 (Programming Foundations)";
  if (s.includes("2nd")) return "Semester 3 (DSA & DBMS Focus)";
  if (s.includes("3rd")) return "Semester 5 (Systems & Internship Drive)";
  if (s.includes("final")) return "Semester 7 (Capstone Project Phase 1)";
  return "Post-Graduate Production Apprenticeship";
}

function getDefaultGpaForStage(stg: string): string {
  const s = stg.toLowerCase();
  if (s.includes("10") || s.includes("11") || s.includes("12")) return ">= 90% Marks";
  return ">= 8.2 CGPA";
}

export function CustomProfileModal({
  open,
  onClose,
  onCreateProfile,
  initialProfile,
}: CustomProfileModalProps) {
  const [name, setName] = useState(initialProfile?.name ?? "");
  const [stage, setStage] = useState(initialProfile?.stage ?? STAGE_OPTIONS[4]);
  const [currentTerm, setCurrentTerm] = useState(
    initialProfile?.academicContext?.currentTerm ?? getDefaultTermForStage(STAGE_OPTIONS[4])
  );
  const [targetGpaOrMarks, setTargetGpaOrMarks] = useState(
    initialProfile?.academicContext?.targetGpaOrMarks ?? getDefaultGpaForStage(STAGE_OPTIONS[4])
  );
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Data Structures & Algorithms",
    "React & Web Apps",
  ]);
  const [customSubject, setCustomSubject] = useState("");
  const [weeklyHours, setWeeklyHours] = useState(
    initialProfile?.sliders.weeklyHours ?? 14
  );
  const [goal, setGoal] = useState(initialProfile?.goalSummary ?? "");

  useEffect(() => {
    if (initialProfile) {
      setName(initialProfile.name);
      setStage(initialProfile.stage);
      setCurrentTerm(
        initialProfile.academicContext?.currentTerm ??
          getDefaultTermForStage(initialProfile.stage)
      );
      setTargetGpaOrMarks(
        initialProfile.academicContext?.targetGpaOrMarks ??
          getDefaultGpaForStage(initialProfile.stage)
      );
      setWeeklyHours(initialProfile.sliders.weeklyHours);
      setGoal(initialProfile.goalSummary);
    }
  }, [initialProfile, open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function handleStageChange(newStage: string) {
    setStage(newStage);
    setCurrentTerm(getDefaultTermForStage(newStage));
    setTargetGpaOrMarks(getDefaultGpaForStage(newStage));
  }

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
      name: name.trim() || "Student Explorer",
      stage,
      currentTerm: currentTerm.trim() || getDefaultTermForStage(stage),
      targetGpaOrMarks: targetGpaOrMarks.trim() || getDefaultGpaForStage(stage),
      currentSubjects: mergedInterests.slice(0, 4),
      interests:
        mergedInterests.length > 0 ? mergedInterests : ["DSA", "Web Apps"],
      weeklyHours,
      goal:
        goal.trim() ||
        `Maintain strong academics in ${currentTerm} while building practical proof-of-work.`,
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
              {initialProfile ? "Edit My Profile & Academics" : "Create My Profile (30s Setup)"}
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Personalize your ongoing academic semester, career paths, projects, and weekly hours immediately.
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
                Current Academic Stage
              </label>
              <select
                id="custom-stage"
                value={stage}
                onChange={(e) => handleStageChange(e.target.value)}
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

          {/* Academic Semester & GPA Target */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3.5 rounded-lg border border-zinc-800 bg-zinc-950/60">
            <div className="space-y-1.5">
              <label
                htmlFor="custom-term"
                className="block text-xs font-medium text-zinc-300 inline-flex items-center gap-1.5"
              >
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                <span>Current Semester / Term</span>
              </label>
              <input
                id="custom-term"
                type="text"
                value={currentTerm}
                onChange={(e) => setCurrentTerm(e.target.value)}
                placeholder="e.g., Semester 3 (Fall) or Class 10 Term 2"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="custom-gpa"
                className="block text-xs font-medium text-zinc-300 inline-flex items-center gap-1.5"
              >
                <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                <span>Target CGPA / Marks Goal</span>
              </label>
              <input
                id="custom-gpa"
                type="text"
                value={targetGpaOrMarks}
                onChange={(e) => setTargetGpaOrMarks(e.target.value)}
                placeholder="e.g., >= 8.5 CGPA or >= 90% Boards"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
              />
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
              <span>{initialProfile ? "Save Profile Changes" : "Build My Personal Plan"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
