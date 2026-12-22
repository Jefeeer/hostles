"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signIn(formData: FormData) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.DEMO_MODE !== "1") redirect("/login?error=config");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
  });
  if (error) redirect("/login?error=invalid");

  // Only allow same-site relative redirects. Browsers read "/\\evil.com" and "/<tab>/evil.com" as "//evil.com".
  const next = String(formData.get("next") ?? "/dashboard");
  redirect(/^\/(?!\/)[^\\\x00-\x1f]*$/.test(next) ? next : "/dashboard");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
