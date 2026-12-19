import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { auth } from "../firebase";
import { useAuth } from "../context/auth-context";
import AppShell from "../components/AppShell";
import { friendlyAuthError } from "../utils/authErrors";
import useDocumentTitle from "../hooks/useDocumentTitle";

const PROVIDERS = { password: "Email & password", "google.com": "Google", "github.com": "GitHub" };

function formatDate(value) {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function Stat({ label, children }) {
  return (
    <div className="dash-card">
      <h2 className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</h2>
      <div className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{children}</div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [sending, setSending] = useState(false);
  useDocumentTitle("Dashboard");

  const firstName = user.displayName?.trim().split(" ")[0];
  const provider = PROVIDERS[user.providerData?.[0]?.providerId] || "Email & password";

  const resetPassword = async () => {
    setSending(true);
    try {
      await sendPasswordResetEmail(auth, user.email);
      toast.success(`Password reset link sent to ${user.email}`);
    } catch (err) {
      toast.error(friendlyAuthError(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <AppShell>
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Welcome back{firstName ? `, ${firstName}` : ""} 👋</h1>
      <p className="mt-1 text-slate-600 dark:text-slate-400">Here&apos;s a summary of your account.</p>

      <section aria-label="Account summary" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Email status">
          <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden="true" />Verified</span>
        </Stat>
        <Stat label="Sign-in method">{provider}</Stat>
        <Stat label="Member since">{formatDate(user.metadata?.creationTime)}</Stat>
        <Stat label="Last sign-in">{formatDate(user.metadata?.lastSignInTime)}</Stat>
      </section>

      <section aria-labelledby="security" className="dash-card mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="security" className="font-semibold text-slate-900 dark:text-white">Security</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">Change your password by email, or update how your name appears.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/profile" className="btn-secondary !w-auto px-4">Edit profile</Link>
          <button type="button" onClick={resetPassword} disabled={sending} className="btn-primary !w-auto px-4">
            {sending ? "Sending…" : "Send password reset"}
          </button>
        </div>
      </section>
    </AppShell>
  );
}
