import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { hasSupabaseConfig } from "@/integrations/supabase/config";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";

interface AuthState {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const qc = useQueryClient();
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!hasSupabaseConfig()) {
      setLoading(false);
      return;
    }

    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s);
      setLoading(false);
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
        router.invalidate();
        if (event === "SIGNED_IN" || event === "USER_UPDATED") {
          qc.invalidateQueries();
        }
      }
    });
    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (error) {
          console.error("[auth] unable to restore session:", error.message);
        }
        setSession(data.session);
        setLoading(false);
      })
      .catch((error) => {
        console.error("[auth] unable to restore session:", error);
        setSession(null);
        setLoading(false);
      });
    return () => sub.subscription.unsubscribe();
  }, [qc, router]);

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        loading,
        signOut: async () => {
          await qc.cancelQueries();
          qc.clear();
          const { error } = await supabase.auth.signOut();
          if (error) {
            console.error("[auth] sign-out failed:", error.message);
          }
          setSession(null);
          setLoading(false);
          await router.navigate({ to: "/login", replace: true });
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
