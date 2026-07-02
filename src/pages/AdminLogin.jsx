import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { signInWithPassword, useAuth } from "../lib/auth.js";

export default function AdminLogin() {
  const { session, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (session) navigate("/admin", { replace: true });
  }, [navigate, session]);

  if (!loading && session) return <Navigate to="/admin" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    const { error: signInError } = await signInWithPassword(email, password);
    setSaving(false);
    if (signInError) {
      setError(signInError.message);
      return;
    }
    navigate("/admin", { replace: true });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-navy px-4 py-10 font-body">
      <form onSubmit={submit} className="w-full max-w-md border-t-4 border-gold bg-ivory p-6 shadow-2xl sm:p-8">
        <p className="font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">Admin Login</p>
        <h1 className="mt-3 font-heading text-4xl font-bold text-navy">Stellar Chess</h1>
        <label className="mt-8 block">
          <span className="font-label text-xs font-bold uppercase tracking-[0.12em] text-navy">Email</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            required
            className="mt-2 min-h-11 w-full border-0 border-b border-gold/60 bg-transparent px-1 py-3 outline-none focus:border-navy"
          />
        </label>
        <label className="mt-5 block">
          <span className="font-label text-xs font-bold uppercase tracking-[0.12em] text-navy">Password</span>
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            required
            className="mt-2 min-h-11 w-full border-0 border-b border-gold/60 bg-transparent px-1 py-3 outline-none focus:border-navy"
          />
        </label>
        {error && <p className="mt-5 bg-white px-4 py-3 text-sm font-semibold text-navy">{error}</p>}
        <button
          type="submit"
          disabled={saving}
          className="mt-8 min-h-11 w-full rounded-full bg-gold px-6 py-3 font-label text-xs font-extrabold uppercase tracking-[0.12em] text-navy transition hover:bg-navy hover:text-gold disabled:opacity-60"
        >
          {saving ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}
