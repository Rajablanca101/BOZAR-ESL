"use client";
import { useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function AuthRedirect() {
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        window.location.href = "/reset-password";
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  return null;
}
