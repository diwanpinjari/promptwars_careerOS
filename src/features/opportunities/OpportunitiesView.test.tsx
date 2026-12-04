import { useState } from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PERSONA_SEED_DATA } from "../../state/personas";
import { OpportunitiesView } from "./OpportunitiesView";

function OpportunitiesHarness() {
  const [persona, setPersona] = useState(() =>
    structuredClone(PERSONA_SEED_DATA.diwan)
  );
  const [notice, setNotice] = useState("");

  return (
    <div>
      {notice && <div data-testid="opp-notice">{notice}</div>}
      <OpportunitiesView
        persona={persona}
        onUpdatePersona={(updater) => setPersona((prev) => updater(prev))}
        onNotify={setNotice}
      />
    </div>
  );
}

describe("OpportunitiesView integration", () => {
  it("filters opportunities by category chips and search query", async () => {
    const user = userEvent.setup();
    render(<OpportunitiesHarness />);

    await user.click(screen.getByRole("button", { name: "Internship" }));
    expect(screen.queryByText(/PromptWars/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "All" }));
    const search = screen.getByLabelText(/Search hackathons/i);
    await user.type(search, "PromptWars");

    expect(screen.getByText(/PromptWars/i)).toBeInTheDocument();
  });

  it("toggles Bookmark and adds an opportunity to My Action Plan", async () => {
    const user = userEvent.setup();
    render(<OpportunitiesHarness />);

    const bookmarkButtons = screen.getAllByRole("button", {
      name: /Bookmark|Saved/i,
    });
    const initialPressed = bookmarkButtons[0].getAttribute("aria-pressed");
    await user.click(bookmarkButtons[0]);
    expect(bookmarkButtons[0].getAttribute("aria-pressed")).not.toBe(
      initialPressed
    );

    const addButtons = screen.getAllByRole("button", {
      name: /Add to My Action Plan/i,
    });
    await user.click(addButtons[0]);

    expect(screen.getByTestId("opp-notice")).toHaveTextContent(
      /Action Plan & Placement Tracker/i
    );
  });
});
