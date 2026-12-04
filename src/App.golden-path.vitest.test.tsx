import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { DIAGNOSTIC_QUESTIONS } from "./state/careerLogic";

describe("App Golden Path Integration", () => {
  it("walks from Landing CTA through Diagnostic, Roadmap, Opportunities, Identity, and Workspace Reset", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    // 1. Landing -> Start free diagnostic
    const startBtn = await screen.findByRole("button", {
      name: /Start free diagnostic/i,
    });
    await user.click(startBtn);

    // 2. Dashboard Diagnostic -> submit all 6 questions
    for (const q of DIAGNOSTIC_QUESTIONS) {
      await user.click(
        await screen.findByRole("button", { name: q.options[0] })
      );
    }
    await user.click(
      screen.getByRole("button", { name: /Generate My 3 Career Matches/i })
    );
    await waitFor(() => {
      expect(
        screen.getAllByText(/Full-Stack Cloud & AI Engineer/i).length
      ).toBeGreaterThan(0);
    });

    // 3. Navigate to Roadmap & cycle a milestone
    await user.click(screen.getByRole("link", { name: /Roadmap & Skills/i }));
    const roadmapHeading = await screen.findByRole("heading", {
      name: /Roadmap, Study Planner/i,
    });
    expect(roadmapHeading).toBeInTheDocument();

    // 4. Navigate to Opportunities & filter
    await user.click(screen.getByRole("link", { name: /^Opportunities$/i }));
    const oppHeading = await screen.findByRole("heading", {
      name: /Opportunity Matcher/i,
    });
    expect(oppHeading).toBeInTheDocument();

    // 5. Navigate to Identity & run Single-Bullet Google XYZ Coach
    await user.click(screen.getByRole("link", { name: /Identity & Resume/i }));
    const coachBtn = await screen.findByRole("button", {
      name: /Score & Rewrite Bullet/i,
    });
    await user.click(coachBtn);
    await waitFor(() => {
      expect(
        screen.getByText(/Bullet Impact Score:\s*91\/100/i)
      ).toBeInTheDocument();
    });

    // 6. Reset Workspace safely via Cancel then Confirm
    await user.click(screen.getByRole("button", { name: /Reset Workspace/i }));
    await user.click(await screen.findByRole("button", { name: /^Cancel$/i }));
    expect(screen.queryByText(/Fresh CareerOS Workspace/i)).toBeNull();

    await user.click(screen.getByRole("button", { name: /Reset Workspace/i }));
    await user.click(
      await screen.findByRole("button", { name: /Delete everything/i })
    );
    await waitFor(() => {
      expect(screen.getByText(/Fresh CareerOS Workspace/i)).toBeInTheDocument();
    });
  }, 20000);
});
