import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PERSONA_SEED_DATA } from "../../state/personas";
import { ConfirmModal } from "../../components/ui/ConfirmModal";
import { IdentityResumeView } from "./IdentityResumeView";

function IdentityHarness() {
  const [persona, setPersona] = useState(() =>
    structuredClone(PERSONA_SEED_DATA.diwan)
  );
  const [notice, setNotice] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div>
      {notice && <div data-testid="identity-notice">{notice}</div>}
      <button type="button" onClick={() => setConfirmOpen(true)}>
        Trigger Reset Modal
      </button>
      <ConfirmModal
        open={confirmOpen}
        title="Reset Workspace"
        message="This will permanently delete all your progress, profile, checklist, and saved opportunities. Continue?"
        confirmLabel="Delete everything"
        cancelLabel="Cancel"
        danger
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => setConfirmOpen(false)}
      />
      <IdentityResumeView
        persona={persona}
        onUpdatePersona={(updater) => setPersona((prev) => updater(prev))}
        onNotify={setNotice}
      />
    </div>
  );
}

describe("IdentityResumeView & ConfirmModal integration", () => {
  it("scores a resume bullet with Gemini XYZ Coach and copies the rewrite", async () => {
    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);
    render(<IdentityHarness />);

    await user.click(
      screen.getByRole("button", { name: /Score & Rewrite Bullet/i })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Bullet Impact Score: 91\/100/i)
      ).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Copy Rewrite/i }));
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: /Copied/i })).toBeInTheDocument();
  });

  it("defaults focus to Cancel inside ConfirmModal and restores focus on close", async () => {
    const user = userEvent.setup();
    render(<IdentityHarness />);

    const trigger = screen.getByRole("button", {
      name: /Trigger Reset Modal/i,
    });
    await user.click(trigger);

    const cancelBtn = screen.getByRole("button", { name: "Cancel" });
    expect(cancelBtn).toHaveFocus();

    await user.click(cancelBtn);
    await waitFor(() => {
      expect(trigger).toHaveFocus();
    });
  });
});
