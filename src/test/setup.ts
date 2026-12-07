import "@testing-library/jest-dom/vitest";

// Supply inert configuration so modules can load in Vitest. Tests that exercise
// the Supabase-backed services mock or replace network calls; no real request
// should be made without explicit test configuration.
process.env.SUPABASE_URL ||= "http://127.0.0.1:54321";
process.env.SUPABASE_PUBLISHABLE_KEY ||= "test-publishable-key";

Object.defineProperty(window, "scrollTo", {
  writable: true,
  value: () => {},
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});
