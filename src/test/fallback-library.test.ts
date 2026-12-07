import { beforeEach, describe, expect, it, vi } from "vitest";
import { getPostLoginTarget } from "@/lib/management";
import {
  INITIAL_FALLBACK_BOOKS,
  isSchemaMissingError,
  resetFallbackLibraryStore,
} from "@/services/fallback-library-store";

const mocks = vi.hoisted(() => {
  const schemaTableError = {
    code: "PGRST205",
    message: "Could not find the table 'public.books' in the schema cache",
  };
  const schemaRpcError = {
    code: "PGRST202",
    message: "Could not find the function public.management_access in the schema cache",
  };
  const chain = {
    select: () => chain,
    insert: () => chain,
    update: () => chain,
    delete: () => chain,
    eq: () => chain,
    in: () => chain,
    order: () => chain,
    limit: () => Promise.resolve({ data: null, error: schemaTableError }),
    maybeSingle: () => Promise.resolve({ data: null, error: schemaTableError }),
    single: () => Promise.resolve({ data: null, error: schemaTableError }),
  };
  return {
    schemaTableError,
    schemaRpcError,
    from: vi.fn(() => chain),
    rpc: vi.fn(() => Promise.resolve({ data: null, error: schemaRpcError })),
    getUser: vi.fn(() =>
      Promise.resolve({
        data: { user: { id: "user-1", email: "admin@library.edu", user_metadata: {} } },
        error: null,
      }),
    ),
    getSession: vi.fn(() => Promise.resolve({ data: { session: null }, error: null })),
  };
});

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: mocks.from,
    rpc: mocks.rpc,
    auth: {
      getUser: mocks.getUser,
      getSession: mocks.getSession,
    },
  },
}));

vi.mock("@/integrations/supabase/config", () => ({
  hasSupabaseConfig: () => true,
}));

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    validator: () => ({ handler: (handler: (arg?: unknown) => unknown) => handler }),
    handler: (handler: (arg?: unknown) => unknown) => handler,
  }),
}));

describe("schema-missing fallback and login routing", () => {
  beforeEach(() => {
    resetFallbackLibraryStore();
    vi.clearAllMocks();
  });

  it("detects PostgREST schema-cache and missing-relation errors", () => {
    expect(
      isSchemaMissingError({
        code: "PGRST205",
        message: "Could not find the table 'public.notifications' in the schema cache",
      }),
    ).toBe(true);
    expect(isSchemaMissingError({ code: "PGRST202", message: "Function not found" })).toBe(true);
    expect(isSchemaMissingError({ code: "42P01", message: "relation does not exist" })).toBe(true);
    expect(isSchemaMissingError({ code: "23505", message: "duplicate key value" })).toBe(false);
  });

  it("provides 14 curated books across multiple categories", () => {
    expect(INITIAL_FALLBACK_BOOKS.length).toBeGreaterThanOrEqual(14);
    expect(INITIAL_FALLBACK_BOOKS.map((b) => b.title)).toContain("Clean Code");
    expect(INITIAL_FALLBACK_BOOKS.map((b) => b.title)).toContain("Gitanjali");
  });

  it("falls back cleanly across user and admin endpoints when Supabase tables are missing", async () => {
    const { cloudLibraryService } = await import("@/services/cloud-library-service");

    const books = await cloudLibraryService.listBooks();
    expect(books.length).toBe(INITIAL_FALLBACK_BOOKS.length);

    const profile = await cloudLibraryService.getProfile("user-1");
    expect(profile?.id).toBe("user-1");
    expect(profile?.email).toBe("admin@library.edu");

    const notifications = await cloudLibraryService.listNotifications("user-1");
    expect(notifications.length).toBeGreaterThan(0);

    const borrows = await cloudLibraryService.listBorrowRecords("user-1");
    expect(Array.isArray(borrows)).toBe(true);

    const access = await cloudLibraryService.managementAccess();
    expect(access).toEqual({ staff: true, admin: true, superAdmin: true });

    const metrics = await cloudLibraryService.adminMetrics();
    expect(metrics.total_books).toBe(INITIAL_FALLBACK_BOOKS.length);

    const newBookId = await cloudLibraryService.saveBook({
      title: "Structure and Interpretation of Computer Programs",
      isbn: "9780262510875",
      publisher: "MIT Press",
      department: "CSE",
      language: "en",
      publicationYear: "1996",
      description: "Foundational computer science text.",
      categoryId: "fallback-programming",
      authors: ["Harold Abelson"],
      featured: true,
    });
    expect(newBookId).toBeTruthy();

    const updatedBooks = await cloudLibraryService.listBooks();
    expect(updatedBooks.length).toBe(INITIAL_FALLBACK_BOOKS.length + 1);
  });

  it("routes staff/admin logins to /admin and regular readers to /dashboard", () => {
    expect(getPostLoginTarget({ staff: true, admin: true, superAdmin: false })).toBe("/admin");
    expect(getPostLoginTarget({ staff: true, admin: false, superAdmin: false })).toBe("/admin");
    expect(getPostLoginTarget({ staff: false, admin: false, superAdmin: false })).toBe(
      "/dashboard",
    );
    expect(getPostLoginTarget(null)).toBe("/dashboard");
  });
});
