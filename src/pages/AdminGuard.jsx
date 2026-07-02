import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../lib/auth.js";

export default function AdminGuard() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-navy font-label text-sm font-extrabold uppercase tracking-[0.18em] text-gold">
        Loading admin...
      </main>
    );
  }

  if (!session) return <Navigate to="/admin/login" replace />;

  return <Outlet />;
}
