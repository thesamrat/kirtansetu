import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/lib/lang";
import { AppHeader } from "@/components/AppHeader";

/** Only same-origin paths may be used as a post-login destination (no open redirects). */
const safeNext = (raw: string | null) => (raw && /^\/(?![/\\])/.test(raw) ? raw : "/");

const Auth = () => {
  const hi = useLang() === "hi";
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"));
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { if (data.session) navigate(next, { replace: true }); });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => { if (s) navigate(next, { replace: true }); });
    return () => data.subscription.unsubscribe();
  }, [navigate, next]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "up") {
        const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: new URL(next, window.location.origin).href } });
        if (error) throw error;
        toast.success(hi ? "ईमेल पर भेजा गया लिंक खोलकर खाता सत्यापित करें।" : "Check your email to confirm your account.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : hi ? "कुछ गलत हुआ" : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen pt-16">
      <AppHeader />
      <main className="mx-auto max-w-sm px-4 py-12">
        <h1 className="text-2xl text-foreground mb-1">{mode === "in" ? (hi ? "साइन इन" : "Sign in") : (hi ? "खाता बनाएँ" : "Create account")}</h1>
        <p className="text-sm text-muted-foreground mb-6">{hi ? "मंदिर जोड़ने और सेवा के लिए साइन इन आवश्यक है।" : "Sign in to register temples and add events."}</p>
        <form onSubmit={submit} className="space-y-3 rounded-2xl border border-border bg-card/70 p-5">
          <label className="block text-sm text-foreground/85">
            {hi ? "ईमेल" : "Email"}
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground" />
          </label>
          <label className="block text-sm text-foreground/85">
            {hi ? "पासवर्ड" : "Password"}
            <input type="password" required minLength={8} autoComplete={mode === "in" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground" />
          </label>
          <button type="submit" disabled={busy} className="w-full rounded-lg bg-primary text-primary-foreground font-semibold py-2.5 disabled:opacity-60">
            {mode === "in" ? (hi ? "साइन इन" : "Sign in") : (hi ? "खाता बनाएँ" : "Sign up")}
          </button>
        </form>
        <button type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-4 text-sm text-secondary underline underline-offset-4">
          {mode === "in" ? (hi ? "नया खाता बनाएँ" : "New here? Create an account") : (hi ? "पहले से खाता है? साइन इन" : "Have an account? Sign in")}
        </button>
      </main>
    </div>
  );
};

export default Auth;
