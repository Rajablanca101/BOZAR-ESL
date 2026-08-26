"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { User } from "@supabase/supabase-js";

const font = "'Myriad Pro', 'Myriad', 'Helvetica Neue', Arial, sans-serif";

export default function AuthWidget() {
  const [user, setUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const signIn = async () => {
    setLoading(true); setError(""); setMessage("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    else { setOpen(false); setEmail(""); setPassword(""); }
    setLoading(false);
  };

  const signUp = async () => {
    setLoading(true); setError(""); setMessage("");
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) setError(error.message);
    else setMessage("Check your email to confirm your account.");
    setLoading(false);
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setOpen(false);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    fontFamily: font,
    fontSize: "14px",
    background: "var(--navy)",
    border: "1px solid var(--border)",
    borderRadius: "3px",
    color: "var(--cream)",
    padding: "8px 10px",
    boxSizing: "border-box",
    outline: "none",
  };

  const btnStyle = (primary?: boolean): React.CSSProperties => ({
    fontFamily: font,
    fontSize: "13px",
    padding: "8px 16px",
    background: primary ? "var(--amber)" : "transparent",
    border: primary ? "none" : "1px solid var(--border)",
    borderRadius: "3px",
    color: primary ? "#000" : "var(--text-secondary)",
    cursor: "pointer",
    fontWeight: primary ? 600 : 400,
  });

  return (
    <>
      {/* Trigger button */}
      <div style={{ position: "fixed", top: "16px", right: "16px", zIndex: 500 }}>
        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{
              fontFamily: font,
              fontSize: "12px",
              color: "var(--text-muted)",
              maxWidth: "180px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}>
              {user.email}
            </span>
            <button
              onClick={signOut}
              style={{
                fontFamily: font,
                fontSize: "11px",
                padding: "5px 10px",
                background: "var(--navy-light)",
                border: "1px solid var(--border)",
                borderRadius: "3px",
                color: "var(--text-muted)",
                cursor: "pointer",
                letterSpacing: "0.05em",
              }}
            >Sign Out</button>
          </div>
        ) : (
          <button
            onClick={() => setOpen(o => !o)}
            style={{
              fontFamily: font,
              fontSize: "11px",
              padding: "6px 12px",
              background: "var(--navy-light)",
              border: "1px solid var(--border)",
              borderRadius: "3px",
              color: "var(--amber)",
              cursor: "pointer",
              letterSpacing: "0.08em",
              fontWeight: 600,
            }}
          >Sign In</button>
        )}
      </div>

      {/* Login panel */}
      {open && !user && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 400, background: "rgba(0,0,0,0.5)" }}
          onClick={() => setOpen(false)}
        >
          <div
            style={{
              position: "absolute",
              top: "56px",
              right: "16px",
              background: "var(--navy-light)",
              border: "1px solid var(--border)",
              borderRadius: "4px",
              padding: "24px",
              width: "280px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            }}
            onClick={e => e.stopPropagation()}
          >
            <p style={{ fontFamily: font, fontSize: "15px", color: "var(--cream)", marginBottom: "16px", fontWeight: 600 }}>
              Sync Account
            </p>

            <div style={{ marginBottom: "12px" }}>
              <label style={{ fontFamily: font, fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={inputStyle}
                placeholder="you@example.com"
                onKeyDown={e => e.key === "Enter" && signIn()}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "5px" }}>Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={inputStyle}
                placeholder="••••••••"
                onKeyDown={e => e.key === "Enter" && signIn()}
              />
            </div>

            {error && <p style={{ fontFamily: font, fontSize: "12px", color: "#ff6b6b", marginBottom: "12px" }}>{error}</p>}
            {message && <p style={{ fontFamily: font, fontSize: "12px", color: "#4caf50", marginBottom: "12px" }}>{message}</p>}

            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={signIn} disabled={loading} style={btnStyle(true)}>
                {loading ? "..." : "Sign In"}
              </button>
              <button onClick={signUp} disabled={loading} style={btnStyle()}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
