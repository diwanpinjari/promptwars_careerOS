import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import axe from "axe-core";
import { BrowserRouter } from "react-router-dom";
import { LandingPage } from "../features/landing/LandingPage";
import { PrivacyPage } from "../features/privacy/PrivacyPage";
import { NotFoundPage } from "../features/notfound/NotFoundPage";

describe("Accessibility (axe-core) Audits", () => {
  it("LandingPage passes axe accessibility checks", async () => {
    const { container } = render(
      <BrowserRouter>
        <LandingPage
          onStartDiagnostic={() => {}}
          onViewDemoPersona={() => {}}
        />
      </BrowserRouter>
    );
    const results = await axe.run(container);
    const seriousViolations = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical"
    );
    expect(seriousViolations).toEqual([]);
  });

  it("PrivacyPage passes axe accessibility checks", async () => {
    const { container } = render(
      <BrowserRouter>
        <PrivacyPage onDeleteAllData={() => {}} />
      </BrowserRouter>
    );
    const results = await axe.run(container);
    const seriousViolations = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical"
    );
    expect(seriousViolations).toEqual([]);
  });

  it("NotFoundPage passes axe accessibility checks", async () => {
    const { container } = render(
      <BrowserRouter>
        <NotFoundPage />
      </BrowserRouter>
    );
    const results = await axe.run(container);
    const seriousViolations = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical"
    );
    expect(seriousViolations).toEqual([]);
  });
});
