export type AppRole = "student" | "faculty" | "librarian" | "admin" | "super_admin";
export type AccountStatus = "active" | "suspended";

export interface ManagementAccess {
  staff: boolean;
  admin: boolean;
  superAdmin: boolean;
}
export interface Member {
  id: string;
  name: string;
  email: string | null;
  department: string | null;
  roles: AppRole[];
  accountStatus?: AccountStatus;
}
export interface BookEdit {
  id?: string;
  coverUrl?: string | null;
  title: string;
  isbn: string;
  publisher: string;
  department: string;
  language: string;
  publicationYear: string;
  description: string;
  categoryId: string;
  authors: string[];
  featured: boolean;
}
export interface Copy {
  id: string;
  barcode: string;
  shelf_location: string | null;
  status: string;
  book_id: string;
}
export interface AuditEntry {
  id: string;
  actor_id: string;
  action: string;
  entity: string;
  entity_id: string | null;
  created_at: string;
}
export type ReservationStatus =
  "pending" | "approved" | "ready_for_pickup" | "cancelled" | "completed" | "expired";
export type BorrowStatus = "active" | "returned" | "lost";
export type DueState = "active" | "due_soon" | "overdue" | "returned";
export type FineStatus = "unpaid" | "paid" | "waived";
export type CategoryTone = "blue" | "lime" | "gray";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  tone: CategoryTone;
}

export interface Book {
  id: string;
  title: string;
  isbn: string;
  publisher: string | null;
  department: string | null;
  language: string;
  publicationYear: number | null;
  description: string | null;
  coverUrl: string | null;
  rating: number;
  popularity: number;
  pages: number | null;
  featured: boolean;
  createdAt: string;
  category: Pick<Category, "id" | "name" | "slug" | "tone"> | null;
  authors: string[];
  totalCopies: number;
  availableCopies: number;
}

export type SortKey = "popular" | "recent" | "title" | "author" | "rating";

export interface BookFilters {
  q?: string;
  category?: string; // slug
  author?: string;
  language?: string;
  year?: number;
  availableOnly?: boolean;
  sort?: SortKey;
}

export interface Profile {
  id: string;
  fullName: string;
  email: string | null;
  universityId: string | null;
  studentId: string | null;
  department: string | null;
  semester: string | null;
  avatarUrl: string | null;
  language: string;
  notifyEmail: boolean;
  notifyDueDates: boolean;
  onboardingComplete: boolean;
  textSize: "small" | "normal" | "large";
  accountStatus?: AccountStatus;
}

export interface Reservation {
  id: string;
  status: ReservationStatus;
  reservedAt: string;
  expiresAt: string | null;
  preferredDate?: string | null;
  book: Book;
}

export interface BorrowRecord {
  id: string;
  borrowedAt: string;
  dueAt: string;
  returnedAt: string | null;
  status: BorrowStatus;
  barcode: string;
  book: Book;
  renewalCount: number;
}

export interface Fine {
  id: string;
  amount: number;
  overdueDays: number;
  status: FineStatus;
  paidAt: string | null;
  borrow: Pick<BorrowRecord, "id" | "dueAt" | "returnedAt"> & { bookTitle: string };
}

export interface AppNotification {
  id: string;
  type: "reservation" | "availability" | "due_soon" | "overdue" | "announcement";
  title: string;
  message: string;
  link: string | null;
  readAt: string | null;
  createdAt: string;
}

export interface LibrarySettings {
  loanDays: number;
  finePerDay: number;
  maxActiveReservations: number;
  currency: string;
  maxRenewals: number;
  renewDays: number;
  reservationHoldHours: number;
  fineCapPerLoan: number;
}

export interface AdminMetrics {
  total_books: number;
  available_copies: number;
  borrowed: number;
  overdue: number;
  users: number;
  pending_reservations: number;
}

export interface StaffReservation {
  id: string;
  status: ReservationStatus;
  reservedAt: string;
  bookTitle: string;
  memberName: string;
  memberEmail: string | null;
}

export interface StaffFine {
  id: string;
  amount: number;
  overdueDays: number;
  memberEmail: string | null;
}

export interface RenewLoanResult {
  dueAt: string;
  renewalCount: number;
}

export interface WaitlistEntry {
  id: string;
  position: number;
  status: "waiting" | "notified" | "expired" | "cancelled";
  holdExpiresAt: string | null;
}

export interface BookReview {
  id: string;
  bookId: string;
  userId: string;
  rating: number;
  body: string;
  hidden: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ReadingList {
  id: string;
  name: string;
  publicSlug: string | null;
  createdAt: string;
  books: Book[];
}

export interface ReadingStats {
  booksRead: number;
  readingStreak: number;
  badges: Array<{ key: "first_borrow" | "five_books" | "on_time"; earned: boolean }>;
}

export interface LibraryNotice {
  id: string;
  title: string;
  body: string;
  eventAt: string | null;
  pinned: boolean;
  createdAt: string;
}

export interface AdminReport {
  mostBorrowed: Array<{ title: string; borrowCount: number }>;
  byDepartment: Array<{ department: string; borrowCount: number }>;
  overdue: Array<{ id: string; title: string; fullName: string; email: string; dueAt: string }>;
  finesCollected: number;
}

export interface ShortageRequest {
  id: string;
  bookId: string | null;
  title: string;
  reason: string;
  status: "open" | "resolved";
  createdAt: string;
}
