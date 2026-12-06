import { afterEach, describe, expect, it, vi } from "vitest";
describe("VERSION", () => {
  const originalEnv = process.env.OCLI_VERSION;

  afterEach(() => {
    if (originalEnv === undefined) {
      delete process.env.OCLI_VERSION;
    } else {
      process.env.OCLI_VERSION = originalEnv;
    }
    vi.resetModules();
  });

  it("falls back to v<package.json version> when OCLI_VERSION is not set", async () => {
    delete process.env.OCLI_VERSION;
    vi.resetModules();

    const { VERSION } = await import("../src/version");
    const pkg = require("../package.json") as { version: string };

    expect(VERSION).toBe(`v${pkg.version}`);
  });

  it("uses OCLI_VERSION env var when set", async () => {
    process.env.OCLI_VERSION = "v9.9.9-test";
    vi.resetModules();

    const { VERSION } = await import("../src/version");

    expect(VERSION).toBe("v9.9.9-test");
  });
});
