import { useState } from "react";
import { PersonaProfile } from "../../types/career";
import { Tabs } from "../../components/ui/Tabs";
import { ResumeCoachTab } from "./ResumeCoachTab";
import { MockInterviewTab } from "./MockInterviewTab";
import { ApplicationsEligibilityTab } from "./ApplicationsEligibilityTab";

interface IdentityResumeViewProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNotify: (message: string) => void;
}

export function IdentityResumeView({
  persona,
  onUpdatePersona,
  onNotify,
}: IdentityResumeViewProps) {
  const [subTab, setSubTab] = useState<"resume" | "interview" | "tracker">(
    "resume"
  );

  const activeCareer =
    persona.recommendations.find((r) => r.id === persona.selectedCareerId) ??
    persona.recommendations[0];
  const targetCareerTitle = activeCareer?.title ?? "Software Engineer";

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs text-zinc-400">
            Professional Identity &amp; Placement Readiness
          </div>
          <h1 className="text-2xl font-bold text-zinc-50 mt-0.5">
            Resume, Interviews &amp; Application Tracker
          </h1>
        </div>

        <Tabs<"resume" | "interview" | "tracker">
          ariaLabel="Identity and resume tools"
          items={[
            { id: "resume", label: "Resume & XYZ Coach" },
            { id: "interview", label: "Mock Interviewer" },
            { id: "tracker", label: "Kanban & JD Eligibility" },
          ]}
          activeId={subTab}
          onChange={setSubTab}
        />
      </section>

      {subTab === "resume" && (
        <ResumeCoachTab
          persona={persona}
          targetCareerTitle={targetCareerTitle}
          onUpdatePersona={onUpdatePersona}
          onNotify={onNotify}
        />
      )}

      {subTab === "interview" && (
        <MockInterviewTab
          persona={persona}
          targetCareerTitle={targetCareerTitle}
        />
      )}

      {subTab === "tracker" && (
        <ApplicationsEligibilityTab
          persona={persona}
          targetCareerTitle={targetCareerTitle}
          onUpdatePersona={onUpdatePersona}
          onNotify={onNotify}
        />
      )}
    </div>
  );
}
