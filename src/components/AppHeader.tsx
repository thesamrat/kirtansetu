import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LogIn, LogOut } from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { setLang, useLang } from "@/lib/lang";

/** Fixed 64px bar: brand, the app's one language switch, and sign in/out. */
export const AppHeader = () => {
  const lang = useLang();
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const hi = lang === "hi";
  return (
    <header className="fixed top-0 inset-x-0 z-40 h-16 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto h-full max-w-6xl px-4 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <span aria-hidden className="w-8 h-8 rounded-lg bg-saffron grid place-items-center text-primary-foreground font-display text-lg">क</span>
          <span className="font-display text-lg text-foreground truncate">{hi ? "कीर्तनसेतु" : "KirtanSetu"}</span>
        </Link>
        <nav aria-label="Account and language" className="flex items-center gap-2">
          <div role="group" aria-label={hi ? "भाषा" : "Language"} className="flex rounded-lg border border-border overflow-hidden text-xs">
            {(["hi", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className={`px-3 py-1.5 transition ${lang === l ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:text-foreground"}`}
              >
                {l === "hi" ? "हिंदी" : "EN"}
              </button>
            ))}
          </div>
          {session ? (
            <button type="button" onClick={() => supabase.auth.signOut()} className="px-3 py-1.5 rounded-lg border border-border text-xs text-foreground/85 hover:text-foreground flex items-center gap-1.5">
              <LogOut className="w-3.5 h-3.5" aria-hidden />
              <span>{hi ? "साइन आउट" : "Sign out"}</span>
            </button>
          ) : (
            <Link to="/auth?next=%2F" className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold flex items-center gap-1.5">
              <LogIn className="w-3.5 h-3.5" aria-hidden />
              <span>{hi ? "साइन इन" : "Sign in"}</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};
