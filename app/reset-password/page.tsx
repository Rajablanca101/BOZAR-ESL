"use client";
import { useState } from "react";
import { supabase } from "../lib/supabase";

const font = "'Myriad Pro', Arial, sans-serif";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
    }
  };

  if (success) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "var(--navy)" }}>
        <div style={{ textAlign: "center", fontFamily: font }}>
          <div style={{ fontSize: "28px", fontWeight: 700, color: "#4caf50", marginBottom: "12px" }}>Password updated!</div>
          <div style={{ fontSize: "15px", color: "var(--text-muted)", marginBottom: "24px" }}>You can now sign in with your new password.</div>
          <a href="/admin" style={{ color: "var(--amber)", textDecoration: "none", fontSize: "15px" }}>Go to Admin →</a>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "var(--navy)" }}>
      <form
        onSubmit={handleSubmit}
        style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "6px", padding: "40px 48px", width: "340px" }}
      >
        <div style={{ fontFamily: font, fontSize: "22px", fontWeight: 700, color: "var(--amber)", marginBottom: "28px", letterSpacing: "0.06em" }}>
          Reset Password
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>
            New Password
          </label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{ width: "100%", fontFamily: font, fontSize: "15px", background: "var(--navy)", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--cream)", padding: "8px 12px", boxSizing: "border-box" }}
          />
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>
            Confirm Password
          </label>
          <input
            type="password"
            value={confirm}
            onChange={e => setConfirm(e.target.value)}
            required
            style={{ width: "100%", fontFamily: font, fontSize: "15px", background: "var(--navy)", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--cream)", padding: "8px 12px", boxSizing: "border-box" }}
          />
        </div>

        {error && (
          <div style={{ fontFamily: font, fontSize: "13px", color: "#ff7070", marginBottom: "16px" }}>{error}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{ width: "100%", fontFamily: font, fontSize: "15px", fontWeight: 600, padding: "10px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1 }}
        >
          {loading ? "Updating..." : "Set New Password"}
        </button>
      </form>
    </div>
  );
}
