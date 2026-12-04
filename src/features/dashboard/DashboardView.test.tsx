import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server } from "../../test/setup";
import { PERSONA_SEED_DATA } from "../../state/personas";
import {
  buildCustomPersona,
  DIAGNOSTIC_QUESTIONS,
} from "../../state/careerLogic";
import { DashboardView } from "./DashboardView";

function Harness({ initialBlank = false }: { initialBlank?: boolean }) {
  const [persona, setPersona] = useState(() =>
    initialBlank
      ? {
          ...buildCustomPersona({
            name: "Aria",
            stage: "1st–2nd Year College",
            weeklyHours: 10,
            interests: ["TypeScript", "AI"],
            goal: "Build AI apps",
          }),
          diagnosticCompleted: false,
          diagnosticAnswers: {},
        }
      : structuredClone(PERSONA_SEED_DATA.diwan)
  );
  const [notice, setNotice] = useState("");

  return (
    <div>
      {notice && <div data-testid="toast-notice">{notice}</div>}
      <DashboardView
        persona={persona}
        onUpdatePersona={(updater) => setPersona((prev) => updater(prev))}
        onNavigate={vi.fn()}
        onNotify={setNotice}
        openDiagnosticInitially={initialBlank}
      />
    </div>
  );
}

describe("DashboardView integration", () => {
  it("submits all 6 diagnostic questions to Gemini and unlocks top recommendations", async () => {
    const user = userEvent.setup();
    render(<Harness initialBlank />);

    for (const q of DIAGNOSTIC_QUESTIONS) {
      await user.click(screen.getByRole("button", { name: q.options[0] }));
    }

    await user.click(
      screen.getByRole("button", { name: /Generate My 3 Career Matches/i })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Live Gemini updated your 3 career paths/i)
      ).toBeInTheDocument();
    });
    expect(
      screen.getAllByText(/Full-Stack Cloud & AI Engineer/i).length
    ).toBeGreaterThan(0);
  });

  it("shows visible Built-in Fallback banner with Retry button and reason when AI fails", async () => {
    server.use(
      http.post("/api/gemini/diagnose", () =>
        HttpResponse.json(
          { error: "Rate limit exceeded (429)" },
          { status: 429 }
        )
      )
    );

    const user = userEvent.setup();
    render(<Harness initialBlank />);

    for (const q of DIAGNOSTIC_QUESTIONS) {
      await user.click(screen.getByRole("button", { name: q.options[0] }));
    }

    await user.click(
      screen.getByRole("button", { name: /Generate My 3 Career Matches/i })
    );

    await waitFor(() => {
      expect(
        screen.getAllByText(/Source:\s*Built-in Fallback/i).length
      ).toBeGreaterThan(0);
    });
    expect(screen.getByText(/Rate limit exceeded/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Retry/i })).toBeInTheDocument();
  });

  it("toggles a weekly action checklist item and updates Readiness % dynamically", async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const ring = screen.getByRole("progressbar", { name: /Readiness Score/i });
    const before = Number(ring.getAttribute("aria-valuenow"));

    const firstTaskText = PERSONA_SEED_DATA.diwan.weeklyTasks[0].text;
    const taskBtn = screen.getByRole("button", { name: firstTaskText });
    await user.click(taskBtn);

    const after = Number(ring.getAttribute("aria-valuenow"));
    expect(after).not.toBe(before);
    expect(taskBtn).toHaveAttribute("aria-pressed", "true");
  });
});
