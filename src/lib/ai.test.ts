import { describe, expect, it, vi } from "vitest";
import { http, HttpResponse } from "msw";
import { z } from "zod";
import { server } from "../test/setup";
import { coachSingleBullet, DEFAULT_AI_TIMEOUT_MS, postJson } from "./ai";
import { getFallbackCopilotReply } from "./aiFallbacks";
import { PERSONA_SEED_DATA } from "../state/personas";

const EchoSchema = z.object({ ok: z.boolean(), value: z.string() });

describe("shared AI client (timeout, retry, Zod validation)", () => {
  it("uses 30,000ms default timeout", () => {
    expect(DEFAULT_AI_TIMEOUT_MS).toBe(30_000);
  });

  it("retries once on 5xx / transient error and succeeds when second attempt works", async () => {
    let calls = 0;
    server.use(
      http.post("/api/test-retry", () => {
        calls += 1;
        if (calls === 1) {
          return HttpResponse.json(
            { error: "Upstream unavailable" },
            { status: 503 }
          );
        }
        return HttpResponse.json({ ok: true, value: "recovered" });
      })
    );

    vi.useFakeTimers();
    const promise = postJson("/api/test-retry", { ping: true }, EchoSchema, {
      maxRetries: 1,
    });
    await vi.advanceTimersByTimeAsync(1500);
    const result = await promise;
    vi.useRealTimers();

    expect(calls).toBe(2);
    expect(result).toEqual({ ok: true, value: "recovered" });
  });

  it("never retries 4xx validation or rate-limit responses", async () => {
    let calls = 0;
    server.use(
      http.post("/api/test-4xx", () => {
        calls += 1;
        return HttpResponse.json(
          { error: "Invalid request payload" },
          { status: 400 }
        );
      })
    );

    await expect(
      postJson("/api/test-4xx", { bad: true }, EchoSchema, { maxRetries: 1 })
    ).rejects.toThrow("Invalid request payload");

    expect(calls).toBe(1);
  });

  it("rejects and falls back with clear errorReason when response violates Zod schema", async () => {
    server.use(
      http.post("/api/gemini/bullet-coach", () =>
        HttpResponse.json({ invalidField: "oops" })
      )
    );

    vi.useFakeTimers();
    const promise = coachSingleBullet("Built an app", "Full-Stack Engineer");
    await vi.advanceTimersByTimeAsync(2500);
    const res = await promise;
    vi.useRealTimers();

    expect(res.source).toBe("fallback");
    expect(res.errorReason).toContain("unexpected response format");
    expect(res.data.score).toBeGreaterThan(0);
  });

  it("aborts cleanly when external AbortSignal triggers", async () => {
    const controller = new AbortController();
    controller.abort();

    await expect(
      postJson("/api/test-abort", {}, EchoSchema, {
        signal: controller.signal,
      })
    ).rejects.toThrow(/Aborted/i);
  });

  it("returns conversational greeting replies in fallback copilot for hi/thanks", () => {
    const hiReply = getFallbackCopilotReply("hi", PERSONA_SEED_DATA.diwan);
    expect(hiReply).toContain("Hey Diwan");
    expect(hiReply).toContain(PERSONA_SEED_DATA.diwan.stage);

    const thanksReply = getFallbackCopilotReply(
      "thanks",
      PERSONA_SEED_DATA.diwan
    );
    expect(thanksReply).toContain("Anytime, Diwan");
  });
});
