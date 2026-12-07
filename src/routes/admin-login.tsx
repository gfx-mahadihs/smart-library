import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/auth-context";
import { library } from "@/services";
import { canEnterManagement, getPostLoginTarget } from "@/lib/management";
import { adminRegisterSchema } from "@/lib/register-validation";
import { Button } from "@/components/ui/button";
import { AuthShell, Field, inputCls } from "@/components/forms/AuthShell";

export const Route = createFileRoute("/admin-login")({
  head: () => ({
    meta: [
      { title: "Admin & Super Admin Portal — গ্রন্থাগার" },
      { name: "description", content: "Sign in or register for administrative library access." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminAuthPage,
});

const loginSchema = z.object({
  identifier: z.string().trim().min(3, "Enter your email or mobile number"),
  password: z.string().min(1, "Enter your password"),
});

type AdminRegisterForm = z.input<typeof adminRegisterSchema>;

function AdminAuthPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [loginForm, setLoginForm] = useState({ identifier: "", password: "" });
  const [regForm, setRegForm] = useState<AdminRegisterForm>({
    fullName: "",
    email: "",
    phone: "",
    employeeId: "",
    designation: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    void (async () => {
      try {
        const [profile, access] = await Promise.all([
          library.getProfile(user.id).catch(() => null),
          library.managementAccess().catch(() => null),
        ]);
        if (!active) return;
        if (profile?.accountStatus === "suspended") {
          toast.error("Your account has been suspended. Please contact a Super Admin.");
          await signOut();
          return;
        }
        if (!canEnterManagement(access)) {
          toast.error("Administrative privileges are required for this portal.");
          navigate({ to: "/dashboard", replace: true });
          return;
        }
        navigate({ to: getPostLoginTarget(access), replace: true });
      } catch {
        if (active) navigate({ to: "/dashboard", replace: true });
      }
    })();
    return () => {
      active = false;
    };
  }, [user, navigate, signOut]);

  const submitLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = loginSchema.safeParse(loginForm);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [i.path[0], i.message])));
      return;
    }
    setErrors({});
    setBusy(true);
    const id = parsed.data.identifier;
    const credentials = id.includes("@")
      ? { email: id, password: parsed.data.password }
      : { phone: id, password: parsed.data.password };
    const { data, error } = await supabase.auth.signInWithPassword(credentials);
    setBusy(false);
    if (error) {
      toast.error(
        error.message === "Invalid login credentials"
          ? "Incorrect credentials."
          : "Could not sign in. Please try again.",
      );
      return;
    }
    if (data.user) {
      const profile = await library.getProfile(data.user.id).catch(() => null);
      if (profile?.accountStatus === "suspended") {
        await supabase.auth.signOut();
        toast.error("Your account has been suspended. Please contact a Super Admin.");
        return;
      }
    }
    toast.success("Welcome to the administrative portal!");
  };

  const submitRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = adminRegisterSchema.safeParse(regForm);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [i.path[0], i.message])));
      return;
    }
    setErrors({});
    setBusy(true);
    const { error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth-callback`,
        data: {
          full_name: parsed.data.fullName,
          phone: parsed.data.phone,
          ...(parsed.data.employeeId ? { employee_id: parsed.data.employeeId } : {}),
          ...(parsed.data.designation ? { designation: parsed.data.designation } : {}),
          requested_portal: "admin",
        },
      },
    });
    setBusy(false);
    if (error) {
      toast.error(error.message || "Could not create administrative account.");
      return;
    }
    setSentTo(parsed.data.email);
  };

  if (sentTo) {
    return (
      <AuthShell muted="Verification Sent" title="Confirm Admin Email" compact>
        <p className="text-center text-sm text-muted-foreground">
          We sent a confirmation link to <b className="text-foreground">{sentTo}</b>. Verify your
          email, then an authorized Super Admin can confirm your role.
        </p>
        <Button variant="hero" size="xl" className="mt-4" onClick={() => setSentTo(null)}>
          Back to Admin Sign In
        </Button>
      </AuthShell>
    );
  }

  return (
    <AuthShell muted="Administrative Portal" title="Admin & Super Admin" compact>
      <div className="mb-4 grid grid-cols-2 gap-2 rounded-2xl bg-muted p-1">
        {(
          [
            ["login", "Sign In"],
            ["register", "Register"],
          ] as const
        ).map(([tab, label]) => (
          <button
            key={tab}
            type="button"
            onClick={() => {
              setErrors({});
              setMode(tab);
            }}
            className={`h-10 rounded-xl text-sm font-semibold transition-colors ${
              mode === tab
                ? "bg-primary text-primary-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "login" ? (
        <form onSubmit={submitLogin} noValidate className="space-y-4">
          <Field id="admin-identifier" label="Email or Mobile Number" error={errors.identifier}>
            <input
              id="admin-identifier"
              type="text"
              className={inputCls}
              value={loginForm.identifier}
              onChange={(e) => setLoginForm({ ...loginForm, identifier: e.target.value })}
              placeholder="admin@university.edu or +8801..."
            />
          </Field>
          <Field id="admin-password" label="Password" error={errors.password}>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                className={`${inputCls} pr-12`}
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                placeholder="••••••••"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </Field>
          <Button type="submit" variant="hero" size="xl" disabled={busy}>
            <ShieldCheck className="!size-5" />
            {busy ? "Signing in…" : "Sign in to Admin Portal"}
          </Button>
        </form>
      ) : (
        <form onSubmit={submitRegister} noValidate className="space-y-3">
          <Field id="admin-name" label="Full Name" error={errors.fullName}>
            <input
              id="admin-name"
              className={inputCls}
              value={regForm.fullName}
              onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
              placeholder="Nadia Karim"
            />
          </Field>
          <Field id="admin-email" label="Email Address" error={errors.email}>
            <input
              id="admin-email"
              type="email"
              className={inputCls}
              value={regForm.email}
              onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
              placeholder="admin@university.edu"
            />
          </Field>
          <Field id="admin-phone" label="Mobile Contact Number" error={errors.phone}>
            <input
              id="admin-phone"
              type="tel"
              className={inputCls}
              value={regForm.phone}
              onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
              placeholder="+8801700000000"
            />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field id="admin-emp" label="Employee ID (optional)" error={errors.employeeId}>
              <input
                id="admin-emp"
                className={inputCls}
                value={regForm.employeeId}
                onChange={(e) => setRegForm({ ...regForm, employeeId: e.target.value })}
                placeholder="EMP-102"
              />
            </Field>
            <Field id="admin-desig" label="Designation (optional)" error={errors.designation}>
              <input
                id="admin-desig"
                className={inputCls}
                value={regForm.designation}
                onChange={(e) => setRegForm({ ...regForm, designation: e.target.value })}
                placeholder="Head Librarian"
              />
            </Field>
          </div>
          <Field id="admin-reg-pw" label="Password" error={errors.password}>
            <input
              id="admin-reg-pw"
              type="password"
              className={inputCls}
              value={regForm.password}
              onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
              placeholder="At least 8 characters"
            />
          </Field>
          <Field id="admin-reg-cpw" label="Confirm Password" error={errors.confirmPassword}>
            <input
              id="admin-reg-cpw"
              type="password"
              className={inputCls}
              value={regForm.confirmPassword}
              onChange={(e) => setRegForm({ ...regForm, confirmPassword: e.target.value })}
              placeholder="Repeat password"
            />
          </Field>
          <p className="text-xs text-muted-foreground">
            Super Admin privileges cannot be self-assigned and must be granted by an existing Super
            Admin.
          </p>
          <Button type="submit" variant="hero" size="xl" disabled={busy}>
            {busy ? "Creating account…" : "Create Admin Account"}
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Student or Faculty member?{" "}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Go to Student & Faculty Login
        </Link>
      </p>
    </AuthShell>
  );
}
