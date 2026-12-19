import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { Link } from "react-router-dom";
import { auth } from "../firebase";
import AuthLayout from "../components/AuthLayout";
import Field from "../components/Field";
import { validateEmail } from "../utils/validation";
import { friendlyAuthError } from "../utils/authErrors";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  useDocumentTitle("Reset password");

  const submit = async (e) => {
    e.preventDefault();
    const problem = validateEmail(email);
    setError(problem);
    setFormError("");
    if (problem) return;

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setSent(true);
    } catch (err) {
      // Don't reveal whether an account exists for this address.
      if (err?.code === "auth/user-not-found") setSent(true);
      else setFormError(friendlyAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const back = <>Back to <Link to="/login" className="link">log in</Link></>;

  if (sent) {
    return (
      <AuthLayout title="Check your inbox" subtitle={`If an account exists for ${email.trim()}, a reset link is on its way.`} footer={back}>
        <div role="status" className="rounded-lg bg-emerald-50 p-3 text-center text-sm text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">
          The link expires soon, so use it right away.
        </div>
        <button type="button" className="btn-secondary" onClick={() => setSent(false)}>Use a different email</button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Reset your password" subtitle="Enter your email and we'll send you a reset link." footer={back}>
      <form onSubmit={submit} noValidate className="space-y-4">
        {formError && <p role="alert" className="auth-error">{formError}</p>}
        <Field label="Email" type="email" name="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error} autoFocus />
        <button type="submit" className="btn-primary" disabled={loading}>{loading ? "Sending…" : "Send reset link"}</button>
      </form>
    </AuthLayout>
  );
}
