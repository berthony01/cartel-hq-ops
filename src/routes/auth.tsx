import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { captureReferralCode, normalizeReferralCode } from "@/lib/partners";
import { fetchActivePolicies, recordAcceptances } from "@/lib/policy-acceptance";
import { PolicyConsent } from "@/components/cartel/PolicyConsent";
import { LegalFooter } from "@/components/cartel/LegalFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type AuthMode = "signin" | "signup" | "reset" | "update-password";
type AuthSearch = { redirect?: string; mode?: AuthMode; ref?: string };

function safeRedirect(value: unknown): string {
  if (typeof value !== "string") return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//")) return "/dashboard";
  if (value.startsWith("/auth")) return "/dashboard";
  if (value === "/") return "/dashboard";
  return value;
}

export const Route = createFileRoute("/auth")({
  ssr: false,
  validateSearch: (search: Record<string, unknown>): AuthSearch => {
    const out: AuthSearch = {};
    if (typeof search['redirect'] === "string") out.redirect = search['redirect'];
    if (search['mode'] === "signup") out.mode = "signup";
    if (search['mode'] === "reset") out.mode = "reset";
    if (search['mode'] === "update-password") out.mode = "update-password";
    // Optional partner referral code: only a normalized ^[a-z0-9]{10}$ value is kept.
    const ref = normalizeReferralCode(search['ref']);
    if (ref) out.ref = ref;
    return out;
  },

  head: () => ({
    meta: [
      { title: "Sign in or start free — CARTEL HQ" },
      {
        name: "description",
        content: "Sign in to CARTEL HQ or create a free account — no credit card required.",
      },
      { property: "og:title", content: "Sign in or start free — CARTEL HQ" },
      {
        property: "og:description",
        content: "Access the PEPECARTEL creative and campaign operating layer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

/**
 * Sign in, or self-service Free account creation (?mode=signup).
 * Email/password only, no credit card. With email confirmation enabled,
 * signUp returns no session: we show a "check your email" state and never
 * treat the user as signed in. The auth callback route is unchanged.
 */
function AuthPage() {
  const navigate = useNavigate();
  const search = useSearch({ from: "/auth" });
  const destination = safeRedirect(search.redirect);

  const mode: AuthMode =
    search.mode === "signup" || search.mode === "reset" || search.mode === "update-password"
      ? search.mode
      : "signin";
  const isSignup = mode === "signup";
  const isReset = mode === "reset";
  const isUpdatePassword = mode === "update-password";
  const [confirmSentTo, setConfirmSentTo] = useState<string | null>(null);
  const [resetSentTo, setResetSentTo] = useState<string | null>(null);
  const [recoveryReady, setRecoveryReady] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);

  // Exchange a valid referral code for a server-issued opaque token; only
  // { token, expiresAt } is stored. No client timestamp is ever authority.
  useEffect(() => {
    if (search.ref) void captureReferralCode(search.ref);
  }, [search.ref]);

  useEffect(() => {
    // A password recovery link creates a session. Do not bounce it to the
    // dashboard before the new password is set.
    if (isUpdatePassword) {
      let active = true;
      supabase.auth.getSession().then(({ data }) => {
        if (active) setRecoveryReady(!!data.session);
      });
      return () => {
        active = false;
      };
    }
    if (isReset) return;
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active && data.session) navigate({ to: destination, replace: true });
    });
    return () => {
      active = false;
    };
  }, [destination, navigate, isReset, isUpdatePassword]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      if (isReset) {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/auth/callback?type=recovery`,
        });
        if (resetError) throw resetError;
        setResetSentTo(email.trim());
        return;
      }
      if (isUpdatePassword) {
        const { error: updateError } = await supabase.auth.updateUser({ password });
        if (updateError) throw updateError;
        toast.success("Password updated");
        navigate({ to: destination, replace: true });
        return;
      }
      if (isSignup) {
        // Unchecked consent blocks signup.
        if (!consent) throw new Error("Please accept the Terms of Service to continue.");
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
        });
        if (signUpError) throw signUpError;
        if (data.session) {
          // Record acceptance only of EFFECTIVE versions. With none active
          // (current state) nothing is recorded; without a session the
          // in-app prompt collects it after first sign-in.
          try {
            await recordAcceptances(await fetchActivePolicies(), "signup");
          } catch {
            /* prompt will re-ask; never blocks an already-created account */
          }
          toast.success("Account created");
          navigate({ to: destination, replace: true });
        } else {
          setConfirmSentTo(email.trim());
          setPassword("");
        }
        return;
      }
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) throw signInError;
      toast.success("Signed in");
      navigate({ to: destination, replace: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="rise-in w-full max-w-md min-w-0">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="flex size-11 items-center justify-center rounded-md border border-gold/40 bg-surface-raised text-gold shadow-elevated">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </span>
          <p className="type-eyebrow mt-4 text-muted-foreground">{isSignup ? "Start free" : isReset ? "Forgot password" : isUpdatePassword ? "Set a new password" : "Sign in"}</p>
          <h1 className="mt-2 font-display text-3xl uppercase tracking-widest text-gold sm:text-4xl">
            CARTEL HQ
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The operating layer for PEPECARTEL creative tools, campaigns, creators, and
            distribution.
          </p>
        </div>

        <div className="cartel-panel relative overflow-hidden rounded-xl p-6 shadow-elevated">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gold/50"
            aria-hidden="true"
          />
          <div className="rounded-md border border-gold/35 bg-gold/5 px-3 py-2 text-xs leading-relaxed text-foreground">
            {isSignup
              ? "Free includes 1 project and 1 Telegram community. No credit card required."
              : isReset
                ? "Enter your account email and we will send a password reset link."
                : isUpdatePassword
                  ? "Choose a new password for your account."
                  : "Sign in to your CARTEL HQ account."}
          </div>

          {resetSentTo ? (
            <div role="status" className="mt-6 space-y-2 text-sm leading-relaxed text-foreground">
              <p className="font-semibold text-gold">Check your email</p>
              <p className="text-muted-foreground">
                If an account exists for {resetSentTo}, we sent a password reset link. Open the
                most recent link to set a new password.
              </p>
            </div>
          ) : isUpdatePassword && recoveryReady === false ? (
            <div role="alert" className="mt-6 space-y-3 text-sm leading-relaxed text-foreground">
              <p className="font-semibold text-gold">This reset link is missing or has expired</p>
              <p className="text-muted-foreground">Request a fresh password reset link and open the most recent email.</p>
              <Button type="button" className="min-h-11 w-full" onClick={() => navigate({ to: "/auth", search: { mode: "reset" as const }, replace: true })}>
                Request a new reset link
              </Button>
            </div>
          ) : confirmSentTo ? (
            <div role="status" className="mt-6 space-y-2 text-sm leading-relaxed text-foreground">
              <p className="font-semibold text-gold">Check your email</p>
              <p className="text-muted-foreground">
                We sent a confirmation link to {confirmSentTo}. You are not signed in yet — open
                the link to confirm your account, then sign in.
              </p>
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {!isUpdatePassword ? (
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                autoComplete="email"
                className="mt-2 min-h-11"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            ) : null}

            {!isReset ? (
            <div>
              <Label htmlFor="password">{isUpdatePassword ? "New password" : "Password"}</Label>
              <Input
                id="password"
                type="password"
                required
                minLength={6}
                autoComplete={isSignup || isUpdatePassword ? "new-password" : "current-password"}
                className="mt-2 min-h-11"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            ) : null}
            {mode === "signin" ? (
              <div className="text-right">
                <button
                  type="button"
                  className="min-h-11 text-xs font-semibold text-gold underline-offset-4 hover:underline"
                  onClick={() => {
                    setError(null);
                    navigate({
                      to: "/auth",
                      search: { ...(search.redirect ? { redirect: search.redirect } : {}), ...(search.ref ? { ref: search.ref } : {}), mode: "reset" as const },
                      replace: true,
                    });
                  }}
                >
                  Forgot password?
                </button>
              </div>
            ) : null}

            {isSignup ? <PolicyConsent variant="signup" checked={consent} onChange={setConsent} /> : null}

            {error ? (
              <p role="alert" className="text-xs text-signal">
                {error}
              </p>
            ) : null}

            <Button type="submit" disabled={busy || (isSignup && !consent)} className="min-h-11 w-full">
              {busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
              {isSignup ? "Create free account" : isReset ? "Send reset link" : isUpdatePassword ? "Set new password" : "Sign in"}
            </Button>
          </form>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {isSignup || isReset || isUpdatePassword ? "Already have an account? " : "New to CARTEL HQ? "}
          <button
            type="button"
            className="min-h-11 font-semibold text-gold underline-offset-4 hover:underline"
            onClick={() => {
              setError(null);
              setConfirmSentTo(null);
              setResetSentTo(null);
              navigate({
                to: "/auth",
                search: { ...(search.redirect ? { redirect: search.redirect } : {}), ...(search.ref ? { ref: search.ref } : {}), ...(mode === "signin" ? { mode: "signup" as const } : {}) },
                replace: true,
              });
            }}
          >
            {isSignup || isReset || isUpdatePassword ? "Sign in" : "Start free"}
          </button>
        </p>
        <LegalFooter className="mt-4" />
      </div>
    </main>
  );
}
