import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import { useEffect } from "react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/auth-context";
import { useProfile } from "@/hooks/use-library";
import { AppLayout } from "@/components/layout/AppLayout";
import { Logo } from "@/components/shared/Logo";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  component: AuthedLayout,
});

function AuthedLayout() {
  const { user, loading, signOut } = useAuth();
  const { data: profile } = useProfile();

  useEffect(() => {
    if (profile?.accountStatus === "suspended") {
      toast.error("Your account has been suspended. Please contact an administrator.");
      void signOut();
    }
  }, [profile?.accountStatus, signOut]);

  if (loading)
    return (
      <div className="grid min-h-screen place-items-center">
        <Logo className="animate-pulse" />
      </div>
    );
  if (!user) return <Navigate to="/login" replace />;
  if (profile?.accountStatus === "suspended") return <Navigate to="/login" replace />;
  if (!user.email_confirmed_at && !user.confirmed_at) {
    return <Navigate to="/login" search={{ verify: "1" }} replace />;
  }
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}
