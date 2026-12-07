import type {
  AccountStatus,
  AdminMetrics,
  AdminReport,
  AppNotification,
  AppRole,
  AuditEntry,
  Book,
  BookEdit,
  BookFilters,
  BookReview,
  BorrowRecord,
  Category,
  Copy,
  Fine,
  LibraryNotice,
  LibrarySettings,
  ManagementAccess,
  Member,
  Profile,
  ReadingList,
  ReadingStats,
  RenewLoanResult,
  Reservation,
  ReservationStatus,
  ShortageRequest,
  StaffFine,
  StaffReservation,
  WaitlistEntry,
} from "@/types/library";

export const FALLBACK_CATEGORIES: Category[] = [
  {
    id: "fallback-programming",
    name: "Programming",
    slug: "programming",
    description: "Software engineering, algorithms, and systems design",
    tone: "blue",
  },
  {
    id: "fallback-literature",
    name: "Literature",
    slug: "literature",
    description: "Classics, world fiction, and timeless stories",
    tone: "lime",
  },
  {
    id: "fallback-science",
    name: "Science & Math",
    slug: "science-math",
    description: "Physics, cosmology, and analytical thinking",
    tone: "blue",
  },
  {
    id: "fallback-history",
    name: "History & Ideas",
    slug: "history-ideas",
    description: "Human history, society, and philosophy",
    tone: "gray",
  },
  {
    id: "fallback-growth",
    name: "Personal Growth",
    slug: "personal-growth",
    description: "Habits, focus, and cognitive craft",
    tone: "lime",
  },
  {
    id: "fallback-bengali",
    name: "Bengali Classics",
    slug: "bengali-classics",
    description: "Renowned Bengali poetry and prose",
    tone: "gray",
  },
];

function catRef(slug: string): Book["category"] {
  const found = FALLBACK_CATEGORIES.find((c) => c.slug === slug);
  if (!found) return null;
  return { id: found.id, name: found.name, slug: found.slug, tone: found.tone };
}

export const INITIAL_FALLBACK_BOOKS: Book[] = [
  {
    id: "fallback-clean-code",
    title: "Clean Code",
    isbn: "9780132350884",
    publisher: "Prentice Hall",
    department: "CSE",
    language: "en",
    publicationYear: 2008,
    description: "A handbook of agile software craftsmanship.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
    rating: 4.8,
    popularity: 95,
    pages: 464,
    featured: true,
    createdAt: "2026-01-10T10:00:00Z",
    category: catRef("programming"),
    authors: ["Robert C. Martin"],
    totalCopies: 5,
    availableCopies: 4,
  },
  {
    id: "fallback-mockingbird",
    title: "To Kill a Mockingbird",
    isbn: "9780061120084",
    publisher: "Harper Perennial",
    department: "Literature",
    language: "en",
    publicationYear: 2006,
    description: "A classic story of justice and growing up.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg",
    rating: 4.8,
    popularity: 93,
    pages: 336,
    featured: true,
    createdAt: "2026-02-05T10:00:00Z",
    category: catRef("literature"),
    authors: ["Harper Lee"],
    totalCopies: 3,
    availableCopies: 2,
  },
  {
    id: "fallback-pragmatic-programmer",
    title: "The Pragmatic Programmer",
    isbn: "9780135957059",
    publisher: "Addison-Wesley",
    department: "CSE",
    language: "en",
    publicationYear: 2019,
    description: "Your journey to mastery in modern software development.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg",
    rating: 4.9,
    popularity: 96,
    pages: 352,
    featured: true,
    createdAt: "2026-01-14T10:00:00Z",
    category: catRef("programming"),
    authors: ["David Thomas", "Andrew Hunt"],
    totalCopies: 4,
    availableCopies: 3,
  },
  {
    id: "fallback-ddia",
    title: "Designing Data-Intensive Applications",
    isbn: "9781449373320",
    publisher: "O'Reilly Media",
    department: "CSE",
    language: "en",
    publicationYear: 2017,
    description: "The big ideas behind reliable, scalable, and maintainable systems.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9781449373320-L.jpg",
    rating: 4.9,
    popularity: 94,
    pages: 616,
    featured: true,
    createdAt: "2026-01-18T10:00:00Z",
    category: catRef("programming"),
    authors: ["Martin Kleppmann"],
    totalCopies: 4,
    availableCopies: 4,
  },
  {
    id: "fallback-clrs",
    title: "Introduction to Algorithms",
    isbn: "9780262046305",
    publisher: "MIT Press",
    department: "CSE",
    language: "en",
    publicationYear: 2022,
    description: "Comprehensive textbook covering foundational and modern algorithms.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780262046305-L.jpg",
    rating: 4.7,
    popularity: 90,
    pages: 1312,
    featured: false,
    createdAt: "2026-01-22T10:00:00Z",
    category: catRef("programming"),
    authors: ["Thomas H. Cormen", "Charles E. Leiserson"],
    totalCopies: 6,
    availableCopies: 5,
  },
  {
    id: "fallback-1984",
    title: "1984",
    isbn: "9780451524935",
    publisher: "Signet Classic",
    department: "Literature",
    language: "en",
    publicationYear: 1961,
    description: "George Orwell's dystopian masterpiece on truth, surveillance, and freedom.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
    rating: 4.8,
    popularity: 92,
    pages: 328,
    featured: true,
    createdAt: "2026-01-28T10:00:00Z",
    category: catRef("literature"),
    authors: ["George Orwell"],
    totalCopies: 4,
    availableCopies: 3,
  },
  {
    id: "fallback-great-gatsby",
    title: "The Great Gatsby",
    isbn: "9780743273565",
    publisher: "Scribner",
    department: "Literature",
    language: "en",
    publicationYear: 2004,
    description: "A portrait of the Jazz Age, ambition, and illusion.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
    rating: 4.5,
    popularity: 85,
    pages: 180,
    featured: false,
    createdAt: "2026-02-01T10:00:00Z",
    category: catRef("literature"),
    authors: ["F. Scott Fitzgerald"],
    totalCopies: 3,
    availableCopies: 3,
  },
  {
    id: "fallback-brief-history-time",
    title: "A Brief History of Time",
    isbn: "9780553380163",
    publisher: "Bantam",
    department: "Physics",
    language: "en",
    publicationYear: 1998,
    description: "From the Big Bang to black holes, explained for curious readers.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg",
    rating: 4.7,
    popularity: 89,
    pages: 212,
    featured: true,
    createdAt: "2026-02-04T10:00:00Z",
    category: catRef("science-math"),
    authors: ["Stephen Hawking"],
    totalCopies: 3,
    availableCopies: 2,
  },
  {
    id: "fallback-sapiens",
    title: "Sapiens: A Brief History of Humankind",
    isbn: "9780062316097",
    publisher: "Harper",
    department: "History",
    language: "en",
    publicationYear: 2015,
    description: "How Homo sapiens came to dominate the Earth through shared myths and science.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg",
    rating: 4.7,
    popularity: 91,
    pages: 464,
    featured: true,
    createdAt: "2026-02-08T10:00:00Z",
    category: catRef("history-ideas"),
    authors: ["Yuval Noah Harari"],
    totalCopies: 4,
    availableCopies: 4,
  },
  {
    id: "fallback-thinking-fast-slow",
    title: "Thinking, Fast and Slow",
    isbn: "9780374533557",
    publisher: "Farrar, Straus and Giroux",
    department: "Psychology",
    language: "en",
    publicationYear: 2013,
    description: "An exploration of the two systems that drive the way we think and decide.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg",
    rating: 4.6,
    popularity: 87,
    pages: 499,
    featured: false,
    createdAt: "2026-02-11T10:00:00Z",
    category: catRef("history-ideas"),
    authors: ["Daniel Kahneman"],
    totalCopies: 3,
    availableCopies: 3,
  },
  {
    id: "fallback-atomic-habits",
    title: "Atomic Habits",
    isbn: "9780735211292",
    publisher: "Avery",
    department: "General",
    language: "en",
    publicationYear: 2018,
    description: "An easy and proven way to build good habits and break bad ones.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    rating: 4.8,
    popularity: 94,
    pages: 320,
    featured: true,
    createdAt: "2026-02-14T10:00:00Z",
    category: catRef("personal-growth"),
    authors: ["James Clear"],
    totalCopies: 5,
    availableCopies: 4,
  },
  {
    id: "fallback-deep-work",
    title: "Deep Work",
    isbn: "9781455586691",
    publisher: "Grand Central Publishing",
    department: "General",
    language: "en",
    publicationYear: 2016,
    description: "Rules for focused success in a distracted world.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
    rating: 4.6,
    popularity: 86,
    pages: 304,
    featured: false,
    createdAt: "2026-02-18T10:00:00Z",
    category: catRef("personal-growth"),
    authors: ["Cal Newport"],
    totalCopies: 3,
    availableCopies: 3,
  },
  {
    id: "fallback-gitanjali",
    title: "Gitanjali",
    isbn: "9780486411224",
    publisher: "Dover Publications",
    department: "Literature",
    language: "bn",
    publicationYear: 2000,
    description: "Rabindranath Tagore's Nobel Prize-winning collection of lyrical song offerings.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780486411224-L.jpg",
    rating: 4.9,
    popularity: 90,
    pages: 112,
    featured: true,
    createdAt: "2026-02-20T10:00:00Z",
    category: catRef("bengali-classics"),
    authors: ["Rabindranath Tagore"],
    totalCopies: 4,
    availableCopies: 4,
  },
  {
    id: "fallback-pather-panchali",
    title: "Pather Panchali",
    isbn: "9780253212559",
    publisher: "Indiana University Press",
    department: "Literature",
    language: "bn",
    publicationYear: 1990,
    description: "Song of the Road: a luminous coming-of-age classic of rural Bengal.",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780253212559-L.jpg",
    rating: 4.9,
    popularity: 88,
    pages: 326,
    featured: false,
    createdAt: "2026-02-24T10:00:00Z",
    category: catRef("bengali-classics"),
    authors: ["Bibhutibhushan Bandyopadhyay"],
    totalCopies: 3,
    availableCopies: 2,
  },
];

interface FallbackState {
  categories: Category[];
  books: Book[];
  authors: string[];
  copiesByBook: Map<string, Copy[]>;
  settings: LibrarySettings;
  profiles: Map<string, Profile>;
  rolesByUser: Map<string, AppRole[]>;
  accountStatusByUser: Map<string, AccountStatus>;
  favoritesByUser: Map<string, string[]>;
  reservations: Array<Reservation & { userId: string }>;
  borrows: Array<BorrowRecord & { userId: string }>;
  fines: Array<Fine & { userId: string }>;
  notifications: Array<AppNotification & { userId: string }>;
  readingLists: ReadingList[];
  reviews: BookReview[];
  waitlists: Map<string, WaitlistEntry[]>;
  notices: LibraryNotice[];
  shortageRequests: ShortageRequest[];
  auditLogs: AuditEntry[];
}

function buildInitialCopies(books: Book[]): Map<string, Copy[]> {
  const map = new Map<string, Copy[]>();
  books.forEach((book, idx) => {
    const copies: Copy[] = [];
    for (let i = 1; i <= Math.max(1, book.totalCopies); i++) {
      const available = i <= book.availableCopies;
      copies.push({
        id: `${book.id}-copy-${i}`,
        barcode: `LIB-${String(idx + 1).padStart(3, "0")}-${i}`,
        shelf_location: `${book.department ?? "GEN"}-${String.fromCharCode(65 + (idx % 6))}${i}`,
        status: available ? "available" : "borrowed",
        book_id: book.id,
      });
    }
    map.set(book.id, copies);
  });
  return map;
}

function createInitialState(): FallbackState {
  const books = INITIAL_FALLBACK_BOOKS.map((b) => ({ ...b, authors: [...b.authors] }));
  const authors = Array.from(new Set(books.flatMap((b) => b.authors))).sort();
  return {
    categories: FALLBACK_CATEGORIES.map((c) => ({ ...c })),
    books,
    authors,
    copiesByBook: buildInitialCopies(books),
    settings: {
      loanDays: 14,
      finePerDay: 1.5,
      maxActiveReservations: 5,
      currency: "USD",
      maxRenewals: 2,
      renewDays: 7,
      reservationHoldHours: 48,
      fineCapPerLoan: 100,
    },
    profiles: new Map<string, Profile>([
      [
        "demo-student",
        {
          id: "demo-student",
          fullName: "Ayesha Rahman",
          email: "student@university.edu",
          universityId: null,
          studentId: "2026-1-60-001",
          department: "CSE",
          semester: "Spring 2026",
          avatarUrl: null,
          language: "en",
          notifyEmail: true,
          notifyDueDates: true,
          onboardingComplete: true,
          textSize: "normal",
        },
      ],
      [
        "demo-faculty",
        {
          id: "demo-faculty",
          fullName: "Dr. Tariq Hasan",
          email: "faculty@university.edu",
          universityId: "FAC-104",
          studentId: "FAC-104",
          department: "CSE",
          semester: null,
          avatarUrl: null,
          language: "en",
          notifyEmail: true,
          notifyDueDates: true,
          onboardingComplete: true,
          textSize: "normal",
        },
      ],
      [
        "demo-admin",
        {
          id: "demo-admin",
          fullName: "Nadia Karim",
          email: "admin@university.edu",
          universityId: "ADM-01",
          studentId: "ADM-01",
          department: "Library",
          semester: null,
          avatarUrl: null,
          language: "en",
          notifyEmail: true,
          notifyDueDates: true,
          onboardingComplete: true,
          textSize: "normal",
        },
      ],
    ]),
    rolesByUser: new Map<string, AppRole[]>([
      ["demo-student", ["student"]],
      ["demo-faculty", ["faculty"]],
      ["demo-admin", ["admin"]],
    ]),
    accountStatusByUser: new Map<string, AccountStatus>([
      ["demo-student", "active"],
      ["demo-faculty", "active"],
      ["demo-admin", "active"],
    ]),
    favoritesByUser: new Map(),
    reservations: [],
    borrows: [],
    fines: [],
    notifications: [
      {
        id: "fallback-notif-welcome",
        userId: "default",
        type: "announcement",
        title: "Welcome to গ্রন্থাগার",
        message: "Explore the curated library collection, reserve books, or track due dates.",
        link: "/explore",
        readAt: null,
        createdAt: new Date().toISOString(),
      },
    ],
    readingLists: [],
    reviews: [],
    waitlists: new Map(),
    notices: [
      {
        id: "fallback-notice-1",
        title: "Library Catalogue Ready",
        body: "Browse our curated collection of 14 classic and modern books across 6 categories.",
        eventAt: null,
        pinned: true,
        createdAt: new Date().toISOString(),
      },
    ],
    shortageRequests: [],
    auditLogs: [
      {
        id: "fallback-audit-1",
        actor_id: "system",
        action: "seed_catalogue",
        entity: "books",
        entity_id: null,
        created_at: new Date().toISOString(),
      },
    ],
  };
}

let state: FallbackState = createInitialState();

export function resetFallbackLibraryStore() {
  state = createInitialState();
}

export function isSchemaMissingError(
  error: { code?: string; message?: string } | null | undefined,
) {
  if (!error) return false;
  const code = error.code ?? "";
  const msg = (error.message ?? "").toLowerCase();
  return (
    code === "PGRST205" ||
    code === "PGRST202" ||
    code === "42P01" ||
    code === "42883" ||
    msg.includes("schema cache") ||
    msg.includes("does not exist")
  );
}

function ensureProfile(
  userId: string,
  hints?: { email?: string | null; fullName?: string | null },
): Profile {
  const existing = state.profiles.get(userId);
  if (existing) return existing;
  const created: Profile = {
    id: userId,
    fullName: hints?.fullName || hints?.email?.split("@")[0] || "Library Admin",
    email: hints?.email ?? null,
    universityId: null,
    studentId: null,
    department: "CSE",
    semester: null,
    avatarUrl: null,
    language: "en",
    notifyEmail: true,
    notifyDueDates: true,
    onboardingComplete: true,
    textSize: "normal",
  };
  state.profiles.set(userId, created);
  return created;
}

function ensureRoles(userId: string, roleHint?: AppRole | null): AppRole[] {
  const existing = state.rolesByUser.get(userId);
  if (existing) return existing;
  const defaults: AppRole[] =
    roleHint === "student" || roleHint === "faculty"
      ? [roleHint]
      : ["super_admin", "admin", "librarian"];
  state.rolesByUser.set(userId, defaults);
  return defaults;
}

function pushNotification(
  userId: string,
  type: AppNotification["type"],
  title: string,
  message: string,
  link = "/notifications",
): string {
  const id = `notif-${crypto.randomUUID()}`;
  state.notifications.unshift({
    id,
    userId,
    type,
    title,
    message,
    link,
    readAt: null,
    createdAt: new Date().toISOString(),
  });
  return id;
}

export const fallbackLibraryStore = {
  publicCatalogue(): { books: Book[]; categories: Category[] } {
    return {
      books: state.books,
      categories: state.categories,
    };
  },

  listCategories(): Category[] {
    return state.categories;
  },

  listBooks(f: BookFilters = {}): Book[] {
    let books = [...state.books];
    if (f.category) {
      books = books.filter((b) => b.category?.slug === f.category);
    }
    if (f.language) {
      books = books.filter((b) => b.language === f.language);
    }
    if (f.year) {
      books = books.filter((b) => b.publicationYear === f.year);
    }
    const term = f.q
      ? f.q
          .replace(/[%,()*]/g, " ")
          .trim()
          .toLowerCase()
      : "";
    if (term) {
      books = books.filter((b) =>
        [b.title, b.isbn, b.department ?? "", b.category?.name ?? "", ...b.authors]
          .join(" ")
          .toLowerCase()
          .includes(term),
      );
    }
    if (f.author) {
      books = books.filter((b) => b.authors.includes(f.author!));
    }
    if (f.availableOnly) {
      books = books.filter((b) => b.availableCopies > 0);
    }
    switch (f.sort) {
      case "recent":
        books.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
        break;
      case "title":
        books.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "rating":
        books.sort((a, b) => b.rating - a.rating);
        break;
      default:
        books.sort((a, b) => b.popularity - a.popularity);
    }
    return books;
  },

  getBook(id: string): Book | null {
    return state.books.find((b) => b.id === id) ?? null;
  },

  listAuthors(): string[] {
    return state.authors;
  },

  getSettings(): LibrarySettings {
    return { ...state.settings };
  },

  updateSettings(s: Partial<LibrarySettings>) {
    state.settings = { ...state.settings, ...s };
  },

  getProfile(userId: string, hints?: { email?: string | null; fullName?: string | null }): Profile {
    return ensureProfile(userId, hints);
  },

  updateProfile(userId: string, patch: Partial<Omit<Profile, "id" | "email">>) {
    const current = ensureProfile(userId);
    state.profiles.set(userId, { ...current, ...patch });
  },

  getRoles(userId: string, roleHint?: AppRole | null): AppRole[] {
    return ensureRoles(userId, roleHint);
  },

  managementAccess(userId?: string, roleHint?: AppRole | null): ManagementAccess {
    if (!userId) return { staff: true, admin: true, superAdmin: true };
    const roles = ensureRoles(userId, roleHint);
    const superAdmin = roles.includes("super_admin");
    const admin = superAdmin || roles.includes("admin");
    const staff = admin || roles.includes("librarian");
    return { staff, admin, superAdmin };
  },

  managementMembers(currentUser?: {
    id: string;
    email?: string | null;
    fullName?: string | null;
    roleHint?: AppRole | null;
  }): Member[] {
    if (currentUser) {
      ensureProfile(currentUser.id, currentUser);
      ensureRoles(currentUser.id, currentUser.roleHint);
    }
    const members: Member[] = [];
    for (const [id, profile] of state.profiles.entries()) {
      members.push({
        id,
        name: profile.fullName,
        email: profile.email,
        department: profile.department,
        roles: ensureRoles(id),
        accountStatus: state.accountStatusByUser.get(id) ?? "active",
      });
    }
    return members;
  },

  setMemberRole(userId: string, role: AppRole) {
    state.rolesByUser.set(userId, [role]);
  },

  listFavoriteIds(userId: string): string[] {
    return state.favoritesByUser.get(userId) ?? [];
  },

  listFavorites(userId: string): Book[] {
    const ids = new Set(state.favoritesByUser.get(userId) ?? []);
    return state.books.filter((b) => ids.has(b.id));
  },

  addFavorite(userId: string, bookId: string) {
    const ids = state.favoritesByUser.get(userId) ?? [];
    if (!ids.includes(bookId)) {
      state.favoritesByUser.set(userId, [bookId, ...ids]);
    }
  },

  removeFavorite(userId: string, bookId: string) {
    const ids = state.favoritesByUser.get(userId) ?? [];
    state.favoritesByUser.set(
      userId,
      ids.filter((id) => id !== bookId),
    );
  },

  listReservations(userId: string): Reservation[] {
    return state.reservations
      .filter((r) => r.userId === userId)
      .map(({ userId: _u, ...rest }) => rest);
  },

  reserveBook(userId: string, bookId: string, preferredDate?: string): string {
    if ((state.accountStatusByUser.get(userId) ?? "active") === "suspended") {
      throw new Error("Your account is suspended. Please contact a Super Admin.");
    }
    const book = state.books.find((b) => b.id === bookId);
    if (!book) throw new Error("Book not found");
    if (book.availableCopies <= 0) throw new Error("No copies are currently available.");
    const duplicate = state.reservations.find(
      (r) =>
        r.userId === userId &&
        r.book.id === bookId &&
        ["pending", "approved", "ready_for_pickup"].includes(r.status),
    );
    if (duplicate) throw new Error("You already have an active reservation for this book.");
    const id = `res-${crypto.randomUUID()}`;
    const now = new Date();
    const expires = new Date(now.getTime() + state.settings.reservationHoldHours * 3600 * 1000);
    state.reservations.unshift({
      id,
      userId,
      status: "pending",
      reservedAt: now.toISOString(),
      expiresAt: expires.toISOString(),
      preferredDate: preferredDate || null,
      book,
    });
    pushNotification(
      userId,
      "reservation",
      "Reservation submitted",
      `Your reservation for "${book.title}" is pending admin confirmation.`,
      "/my-library/reservations",
    );
    return id;
  },

  borrowBook(userId: string, bookId: string): string {
    if ((state.accountStatusByUser.get(userId) ?? "active") === "suspended") {
      throw new Error("Your account is suspended. Please contact a Super Admin.");
    }
    const book = state.books.find((b) => b.id === bookId);
    if (!book) throw new Error("Book not found");
    if (book.availableCopies <= 0) throw new Error("No copies are currently available.");
    const alreadyBorrowed = state.borrows.find(
      (b) => b.userId === userId && b.book.id === bookId && !b.returnedAt,
    );
    if (alreadyBorrowed) throw new Error("You already have this book borrowed.");
    const copy = (state.copiesByBook.get(bookId) ?? []).find((c) => c.status === "available");
    if (!copy) throw new Error("No available physical copy found.");
    copy.status = "borrowed";
    book.availableCopies = Math.max(0, book.availableCopies - 1);
    const now = new Date();
    const due = new Date(now.getTime() + state.settings.loanDays * 86400 * 1000);
    const id = `borrow-${crypto.randomUUID()}`;
    state.borrows.unshift({
      id,
      userId,
      borrowedAt: now.toISOString(),
      dueAt: due.toISOString(),
      returnedAt: null,
      status: "active",
      barcode: copy.barcode,
      book,
      renewalCount: 0,
    });
    pushNotification(
      userId,
      "availability",
      "Book borrowed",
      `You borrowed "${book.title}". Due back on ${due.toLocaleDateString()}.`,
      "/my-library/borrowed",
    );
    return id;
  },

  cancelReservation(id: string) {
    const found = state.reservations.find((r) => r.id === id);
    if (found) found.status = "cancelled";
  },

  listBorrowRecords(userId: string): BorrowRecord[] {
    return state.borrows.filter((b) => b.userId === userId).map(({ userId: _u, ...rest }) => rest);
  },

  listFines(userId: string): Fine[] {
    return state.fines.filter((f) => f.userId === userId).map(({ userId: _u, ...rest }) => rest);
  },

  listNotifications(userId: string): AppNotification[] {
    return state.notifications
      .filter((n) => n.userId === userId || n.userId === "default")
      .map(({ userId: _u, ...rest }) => rest);
  },

  markNotificationsRead(ids?: string[]) {
    const now = new Date().toISOString();
    for (const n of state.notifications) {
      if (!ids || ids.includes(n.id)) {
        n.readAt = now;
      }
    }
  },

  adminMetrics(): AdminMetrics {
    const totalCopies = state.books.reduce((sum, b) => sum + b.totalCopies, 0);
    const availableCopies = state.books.reduce((sum, b) => sum + b.availableCopies, 0);
    const activeBorrows = state.borrows.filter((b) => !b.returnedAt);
    const now = Date.now();
    return {
      total_books: state.books.length,
      available_copies: availableCopies,
      borrowed: Math.max(activeBorrows.length, totalCopies - availableCopies),
      overdue: activeBorrows.filter((b) => +new Date(b.dueAt) < now).length,
      users: Math.max(1, state.profiles.size),
      pending_reservations: state.reservations.filter((r) =>
        ["pending", "approved", "ready_for_pickup"].includes(r.status),
      ).length,
    };
  },

  staffPendingReservations(): StaffReservation[] {
    return state.reservations
      .filter((r) => ["pending", "approved", "ready_for_pickup"].includes(r.status))
      .map((r) => {
        const profile = state.profiles.get(r.userId);
        return {
          id: r.id,
          status: r.status,
          reservedAt: r.reservedAt,
          bookTitle: r.book.title,
          memberName: profile?.fullName ?? "Reader",
          memberEmail: profile?.email ?? null,
        };
      });
  },

  staffSetReservation(id: string, status: ReservationStatus) {
    const found = state.reservations.find((r) => r.id === id);
    if (found) found.status = status;
  },

  staffCheckout(email: string, barcode: string) {
    let foundBook: Book | undefined;
    let foundCopy: Copy | undefined;
    for (const book of state.books) {
      const copy = (state.copiesByBook.get(book.id) ?? []).find((c) => c.barcode === barcode);
      if (copy) {
        foundBook = book;
        foundCopy = copy;
        break;
      }
    }
    if (!foundBook || !foundCopy) throw new Error("Copy barcode not found.");
    if (foundCopy.status !== "available") throw new Error("This copy is not available.");
    foundCopy.status = "borrowed";
    foundBook.availableCopies = Math.max(0, foundBook.availableCopies - 1);
    const profileEntry = Array.from(state.profiles.values()).find((p) => p.email === email);
    const now = new Date();
    const due = new Date(now.getTime() + state.settings.loanDays * 86400 * 1000);
    state.borrows.unshift({
      id: `borrow-${crypto.randomUUID()}`,
      userId: profileEntry?.id ?? "default",
      borrowedAt: now.toISOString(),
      dueAt: due.toISOString(),
      returnedAt: null,
      status: "active",
      barcode,
      book: foundBook,
      renewalCount: 0,
    });
  },

  staffReturn(barcode: string): { overdue_days: number; fine: number } {
    for (const book of state.books) {
      const copy = (state.copiesByBook.get(book.id) ?? []).find((c) => c.barcode === barcode);
      if (copy) {
        copy.status = "available";
        book.availableCopies = Math.min(book.totalCopies, book.availableCopies + 1);
      }
    }
    const borrow = state.borrows.find((b) => b.barcode === barcode && !b.returnedAt);
    if (borrow) {
      borrow.returnedAt = new Date().toISOString();
      borrow.status = "returned";
    }
    return { overdue_days: 0, fine: 0 };
  },

  staffUnpaidFines(): StaffFine[] {
    return state.fines
      .filter((f) => f.status === "unpaid")
      .map((f) => ({
        id: f.id,
        amount: f.amount,
        overdueDays: f.overdueDays,
        memberEmail: state.profiles.get(f.userId)?.email ?? null,
      }));
  },

  staffMarkFinePaid(id: string) {
    const fine = state.fines.find((f) => f.id === id);
    if (fine) {
      fine.status = "paid";
      fine.paidAt = new Date().toISOString();
    }
  },

  waiveFine(id: string) {
    const fine = state.fines.find((f) => f.id === id);
    if (fine) fine.status = "waived";
  },

  saveBook(book: BookEdit): string {
    const category = state.categories.find((c) => c.id === book.categoryId) ?? null;
    const catSummary = category
      ? { id: category.id, name: category.name, slug: category.slug, tone: category.tone }
      : null;
    const year = book.publicationYear ? Number(book.publicationYear) || null : null;
    for (const author of book.authors) {
      if (author && !state.authors.includes(author)) {
        state.authors = [...state.authors, author].sort();
      }
    }
    if (book.id) {
      const existing = state.books.find((b) => b.id === book.id);
      if (existing) {
        Object.assign(existing, {
          title: book.title,
          isbn: book.isbn,
          publisher: book.publisher || null,
          department: book.department || null,
          language: book.language || "en",
          publicationYear: year,
          description: book.description || null,
          coverUrl: book.coverUrl ?? existing.coverUrl,
          category: catSummary,
          authors: [...book.authors],
          featured: book.featured,
        });
        return existing.id;
      }
    }
    const id = `book-${crypto.randomUUID()}`;
    const created: Book = {
      id,
      title: book.title,
      isbn: book.isbn,
      publisher: book.publisher || null,
      department: book.department || null,
      language: book.language || "en",
      publicationYear: year,
      description: book.description || null,
      coverUrl: book.coverUrl ?? null,
      rating: 4.5,
      popularity: 75,
      pages: null,
      featured: book.featured,
      createdAt: new Date().toISOString(),
      category: catSummary,
      authors: [...book.authors],
      totalCopies: 1,
      availableCopies: 1,
    };
    state.books.unshift(created);
    state.copiesByBook.set(id, [
      {
        id: `${id}-copy-1`,
        barcode: `LIB-${String(state.books.length).padStart(3, "0")}-1`,
        shelf_location: `${book.department || "GEN"}-A1`,
        status: "available",
        book_id: id,
      },
    ]);
    state.auditLogs.unshift({
      id: `audit-${crypto.randomUUID()}`,
      actor_id: "admin",
      action: "save_book",
      entity: "books",
      entity_id: id,
      created_at: new Date().toISOString(),
    });
    return id;
  },

  listCopies(bookId: string): Copy[] {
    return state.copiesByBook.get(bookId) ?? [];
  },

  addCopy(bookId: string, barcode: string, shelf: string) {
    const copies = state.copiesByBook.get(bookId) ?? [];
    copies.push({
      id: `${bookId}-copy-${copies.length + 1}`,
      barcode,
      shelf_location: shelf || null,
      status: "available",
      book_id: bookId,
    });
    state.copiesByBook.set(bookId, copies);
    const book = state.books.find((b) => b.id === bookId);
    if (book) {
      book.totalCopies += 1;
      book.availableCopies += 1;
    }
  },

  auditLog(): AuditEntry[] {
    return [...state.auditLogs];
  },

  saveCategory(name: string, slug: string) {
    const cleanSlug = slug.trim();
    if (!state.categories.some((c) => c.slug === cleanSlug)) {
      state.categories.push({
        id: `cat-${crypto.randomUUID()}`,
        name: name.trim(),
        slug: cleanSlug,
        description: null,
        tone: "blue",
      });
    }
  },

  saveAuthor(name: string) {
    const clean = name.trim();
    if (clean && !state.authors.includes(clean)) {
      state.authors = [...state.authors, clean].sort();
    }
  },

  renewLoan(borrowId: string): RenewLoanResult {
    const borrow = state.borrows.find((b) => b.id === borrowId);
    if (!borrow) throw new Error("Borrow record not found.");
    const nextDue = new Date(+new Date(borrow.dueAt) + state.settings.renewDays * 86400 * 1000);
    borrow.dueAt = nextDue.toISOString();
    borrow.renewalCount += 1;
    return { dueAt: borrow.dueAt, renewalCount: borrow.renewalCount };
  },

  joinWaitlist(bookId: string): WaitlistEntry {
    const list = state.waitlists.get(bookId) ?? [];
    const entry: WaitlistEntry = {
      id: `wl-${crypto.randomUUID()}`,
      position: list.length + 1,
      status: "waiting",
      holdExpiresAt: null,
    };
    list.push(entry);
    state.waitlists.set(bookId, list);
    return entry;
  },

  leaveWaitlist(bookId: string) {
    state.waitlists.set(bookId, []);
  },

  listWaitlist(bookId: string): WaitlistEntry[] {
    return state.waitlists.get(bookId) ?? [];
  },

  saveReview(bookId: string, rating: number, body: string): string {
    const id = `rev-${crypto.randomUUID()}`;
    const now = new Date().toISOString();
    state.reviews.unshift({
      id,
      bookId,
      userId: "current-user",
      rating,
      body,
      hidden: false,
      createdAt: now,
      updatedAt: now,
    });
    return id;
  },

  deleteReview(bookId: string) {
    state.reviews = state.reviews.filter((r) => r.bookId !== bookId);
  },

  listReviews(bookId: string): BookReview[] {
    return state.reviews.filter((r) => r.bookId === bookId && !r.hidden);
  },

  hideReview(reviewId: string, hidden: boolean) {
    const review = state.reviews.find((r) => r.id === reviewId);
    if (review) review.hidden = hidden;
  },

  recommendBooks(limit = 10): Book[] {
    return this.listBooks({ sort: "popular" }).slice(0, limit);
  },

  readingStats(userId: string): ReadingStats {
    const userBorrows = state.borrows.filter((b) => b.userId === userId);
    const booksRead = userBorrows.filter((b) => b.returnedAt).length;
    return {
      booksRead,
      readingStreak: userBorrows.length > 0 ? 1 : 0,
      badges: [
        { key: "first_borrow", earned: userBorrows.length >= 1 },
        { key: "five_books", earned: booksRead >= 5 },
        { key: "on_time", earned: booksRead >= 1 },
      ],
    };
  },

  listReadingLists(): ReadingList[] {
    return state.readingLists;
  },

  createReadingList(name: string, publicSlug?: string): string {
    const id = `rl-${crypto.randomUUID()}`;
    state.readingLists.unshift({
      id,
      name: name.trim(),
      publicSlug: publicSlug?.trim() || null,
      createdAt: new Date().toISOString(),
      books: [],
    });
    return id;
  },

  deleteReadingList(id: string) {
    state.readingLists = state.readingLists.filter((l) => l.id !== id);
  },

  addBookToReadingList(listId: string, bookId: string) {
    const list = state.readingLists.find((l) => l.id === listId);
    const book = state.books.find((b) => b.id === bookId);
    if (list && book && !list.books.some((b) => b.id === bookId)) {
      list.books.push(book);
    }
  },

  removeBookFromReadingList(listId: string, bookId: string) {
    const list = state.readingLists.find((l) => l.id === listId);
    if (list) {
      list.books = list.books.filter((b) => b.id !== bookId);
    }
  },

  listNotices(): LibraryNotice[] {
    return state.notices;
  },

  saveNotice(notice: Omit<LibraryNotice, "id" | "createdAt"> & { id?: string }): string {
    if (notice.id) {
      const existing = state.notices.find((n) => n.id === notice.id);
      if (existing) {
        existing.title = notice.title.trim();
        existing.body = notice.body.trim();
        existing.eventAt = notice.eventAt;
        existing.pinned = notice.pinned;
        return existing.id;
      }
    }
    const id = `notice-${crypto.randomUUID()}`;
    state.notices.unshift({
      id,
      title: notice.title.trim(),
      body: notice.body.trim(),
      eventAt: notice.eventAt,
      pinned: notice.pinned,
      createdAt: new Date().toISOString(),
    });
    return id;
  },

  deleteNotice(id: string) {
    state.notices = state.notices.filter((n) => n.id !== id);
  },

  adminReports(): AdminReport {
    return {
      mostBorrowed: state.books.slice(0, 5).map((b) => ({
        title: b.title,
        borrowCount: Math.max(0, b.totalCopies - b.availableCopies),
      })),
      byDepartment: [
        { department: "CSE", borrowCount: 2 },
        { department: "Literature", borrowCount: 2 },
        { department: "Physics", borrowCount: 1 },
      ],
      overdue: [],
      finesCollected: state.fines
        .filter((f) => f.status === "paid")
        .reduce((sum, f) => sum + f.amount, 0),
    };
  },

  deleteBook(bookId: string) {
    state.books = state.books.filter((b) => b.id !== bookId);
    state.copiesByBook.delete(bookId);
    state.auditLogs.unshift({
      id: `audit-${crypto.randomUUID()}`,
      actor_id: "super_admin",
      action: "delete_book",
      entity: "books",
      entity_id: bookId,
      created_at: new Date().toISOString(),
    });
  },

  setAccountStatus(userId: string, status: AccountStatus) {
    state.accountStatusByUser.set(userId, status);
    state.auditLogs.unshift({
      id: `audit-${crypto.randomUUID()}`,
      actor_id: "super_admin",
      action: `set_account_status_${status}`,
      entity: "profiles",
      entity_id: userId,
      created_at: new Date().toISOString(),
    });
  },

  listShortageRequests(): ShortageRequest[] {
    return [...state.shortageRequests];
  },

  reportShortage(bookId: string | null, title: string, reason: string): string {
    const id = `shortage-${crypto.randomUUID()}`;
    state.shortageRequests.unshift({
      id,
      bookId,
      title: title.trim(),
      reason: reason.trim(),
      status: "open",
      createdAt: new Date().toISOString(),
    });
    return id;
  },

  resolveShortage(id: string, status: "open" | "resolved") {
    const req = state.shortageRequests.find((s) => s.id === id);
    if (req) req.status = status;
  },

  sendNotification(
    userId: string,
    title: string,
    message: string,
    type: AppNotification["type"] = "announcement",
  ): string {
    return pushNotification(userId, type, title.trim(), message.trim());
  },
};
