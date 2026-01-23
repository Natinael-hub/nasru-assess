"use client";

import { supabaseBrowser } from "@/lib/supabase/client";

export function LogoutButton() {
  const supabase = supabaseBrowser();

  async function signOut() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  return (
    <button
      onClick={signOut}
      className="text-sm nasru-muted hover:text-white transition-colors"
    >
      Sign out
    </button>
  );
}
