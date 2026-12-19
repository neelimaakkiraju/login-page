import { useEffect, useState } from "react";
import { sendEmailVerification, signOut } from "firebase/auth";
import toast from "react-hot-toast";
import { auth } from "../firebase";
import { useAuth } from "../context/auth-context";
import { friendlyAuthError } from "../utils/authErrors";
import AuthLayout from "./AuthLayout";
import useDocumentTitle from "../hooks/useDocumentTitle";

const COOLDOWN_SECONDS = 30;

export default function VerifyEmail() {
  const { user, reloadUser } = useAuth();
  const [cooldown, setCooldown] = useState(0);
  const [busy, setBusy] = useState(false);
  useDocumentTitle("Verify your email");

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  // Verification happens in another tab/app — re-check when the user comes back.
  useEffect(() => {
    const onFocus = () => reloadUser().catch(() => {});
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [reloadUser]);

  const resend = async () => {
    try {
      await sendEmailVerification(user);
      setCooldown(COOLDOWN_SECONDS);
      toast.success("Verification email sent");
    } catch (err) {
      toast.error(friendlyAuthError(err));
    }
  };

  const check = async () => {
    setBusy(true);
    try {
      const fresh = await reloadUser();
      if (!fresh?.emailVerified) toast.error("Not verified yet. Click the link in the email, then try again.");
    } catch (err) {
      toast.error(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      title="Verify your email"
      subtitle={`We sent a link to ${user.email}. Open it to unlock your dashboard.`}
      footer={<button type="button" className="link" onClick={() => signOut(auth)}>Use a different account</button>}
    >
      <div className="space-y-3">
        <button type="button" className="btn-primary" onClick={check} disabled={busy}>
          {busy ? "Checking…" : "I've verified my email"}
        </button>
        <button type="button" className="btn-secondary" onClick={resend} disabled={cooldown > 0}>
          {cooldown > 0 ? `Resend available in ${cooldown}s` : "Resend email"}
        </button>
        <p className="text-center text-xs text-slate-500 dark:text-slate-400">Can&apos;t find it? Check your spam folder.</p>
      </div>
    </AuthLayout>
  );
}
