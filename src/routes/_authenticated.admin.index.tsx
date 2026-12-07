import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { library } from "@/services";
import { managementHead } from "@/lib/management";
import { ManagementTitle } from "@/components/admin/ManagementViews";
import { ErrorState } from "@/components/shared/states";
import { Button } from "@/components/ui/button";
import { inputCls } from "@/components/forms/AuthShell";
import { ArrowUpRight, AlertTriangle } from "lucide-react";
export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => managementHead("Administration", "Live library management overview."),
  component: Overview,
});
function Overview() {
  const qc = useQueryClient();
  const metrics = useQuery({ queryKey: ["admin-metrics"], queryFn: () => library.adminMetrics() });
  const [shortageTitle, setShortageTitle] = useState("");
  const [shortageReason, setShortageReason] = useState("");
  const reportShortage = useMutation({
    mutationFn: () => library.reportShortage(null, shortageTitle, shortageReason),
    onSuccess: () => {
      toast.success("Shortage alert sent to Super Admin");
      setShortageTitle("");
      setShortageReason("");
      qc.invalidateQueries({ queryKey: ["shortage-requests"] });
    },
    onError: (e) => toast.error(e.message),
  });
  const m = metrics.data;
  return (
    <>
      <ManagementTitle
        title="Library overview"
        action={
          <Button asChild>
            <Link to="/admin/circulation">
              Open circulation
              <ArrowUpRight />
            </Link>
          </Button>
        }
      />
      {metrics.error ? (
        <ErrorState message={metrics.error.message} />
      ) : !m ? (
        <p>Loading overview…</p>
      ) : (
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-y py-8 md:grid-cols-3">
          {[
            ["Total books", m.total_books],
            ["Available copies", m.available_copies],
            ["Borrowed", m.borrowed],
            ["Overdue", m.overdue],
            ["Members", m.users],
            ["Pending reservations", m.pending_reservations],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-sm text-muted-foreground">{k}</p>
              <p className="mt-3 text-4xl font-extrabold text-primary">{v}</p>
            </div>
          ))}
        </div>
      )}
      <section className="mt-10 rounded-3xl bg-card p-6 shadow-soft">
        <div className="mb-4 flex items-center gap-2">
          <AlertTriangle className="size-5 text-primary" />
          <h2 className="text-lg font-extrabold">Notify Super Admin of Low Stock / New Books</h2>
        </div>
        <form
          className="grid gap-3 sm:grid-cols-[1fr_2fr_auto]"
          onSubmit={(e) => {
            e.preventDefault();
            reportShortage.mutate();
          }}
        >
          <input
            required
            aria-label="Book title or topic"
            className={inputCls}
            placeholder="Book title or subject"
            value={shortageTitle}
            onChange={(e) => setShortageTitle(e.target.value)}
          />
          <input
            required
            aria-label="Shortage reason"
            className={inputCls}
            placeholder="Low copies / high student demand..."
            value={shortageReason}
            onChange={(e) => setShortageReason(e.target.value)}
          />
          <Button disabled={reportShortage.isPending}>
            {reportShortage.isPending ? "Sending…" : "Notify Super Admin"}
          </Button>
        </form>
      </section>
    </>
  );
}
