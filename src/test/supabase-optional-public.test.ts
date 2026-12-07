import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ createClient: vi.fn() }));
vi.mock("@supabase/supabase-js", () => ({ createClient: mocks.createClient }));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    validator: () => ({ handler: (handler: (arg?: unknown) => unknown) => handler }),
    handler: (handler: (arg?: unknown) => unknown) => handler,
  }),
}));

import { hasSupabaseConfig } from "@/integrations/supabase/config";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
  vi.clearAllMocks();
});

describe("optional Supabase configuration for public browsing", () => {
  it("reports configuration only when both public credentials are available", () => {
    vi.stubEnv("VITE_SUPABASE_URL", undefined);
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", undefined);
    vi.stubEnv("SUPABASE_URL", undefined);
    vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", undefined);

    expect(hasSupabaseConfig()).toBe(false);

    vi.stubEnv("VITE_SUPABASE_URL", "https://library.example");
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "sb_publishable_test");
    expect(hasSupabaseConfig()).toBe(true);
  });

  it("loads the public fallback catalogue without initializing Supabase", async () => {
    vi.stubEnv("VITE_SUPABASE_URL", undefined);
    vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", undefined);
    vi.stubEnv("SUPABASE_URL", undefined);
    vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", undefined);

    const { cloudLibraryService } = await import("@/services/cloud-library-service");
    const catalogue = await cloudLibraryService.publicCatalogue();

    expect(catalogue.books.map((book) => book.title)).toContain("Clean Code");
    expect(mocks.createClient).not.toHaveBeenCalled();
  });
});
