import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createApp } from "../../server";
import { server as mswServer } from "../test/setup";
import { Server } from "http";

describe("Express Server API Integration", () => {
  let app: Awaited<ReturnType<typeof createApp>>;
  let server: Server;
  let baseUrl: string;

  beforeAll(async () => {
    process.env.NODE_ENV = "test";
    mswServer.close();
    app = await createApp();
    server = app.listen(0);
    const address = server.address();
    const port =
      typeof address === "object" && address !== null ? address.port : 3000;
    baseUrl = `http://localhost:${port}`;
  });

  afterAll(() => {
    if (server) {
      server.close();
    }
    mswServer.listen({ onUnhandledFrame: "bypass" });
  });

  it("responds to health check /api/health", async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.ok).toBe(true);
  });

  it("rejects invalid request payload with 400 Zod error", async () => {
    const res = await fetch(`${baseUrl}/api/gemini/roadmap`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ careerTitle: "" }),
    });
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toBe("Invalid request payload");
  });

  it("rejects unauthorized origin with 403", async () => {
    const res = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: "https://malicious-origin.com" },
    });
    expect(res.status).toBe(403);
  });
});
