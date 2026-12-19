import { useState } from "react";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { auth } from "../firebase";
import AuthLayout from "../components/AuthLayout";
import Field from "../components/Field";
import { validateEmail, validatePassword, passwordStrength } from "../utils/validation";
import { friendlyAuthError } from "../utils/authErrors";
import useDocumentTitle from "../hooks/useDocumentTitle";

const BAR_COLORS = ["bg-slate-300", "bg-red-500", "bg-amber-500", "bg-lime-500", "bg-emerald-500"];

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const strength = passwordStrength(password);
  useDocumentTitle("Create account");

  const submit = async (e) => {
    e.preventDefault();
    const found = {
      email: validateEmail(email),
      password: validatePassword(password),
      confirm: confirm !== password ? "Passwords don't match." : "",
    };
    setErrors(found);
    setFormError("");
    if (found.email || found.password || found.confirm) return;

    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      try {
        await sendEmailVerification(cred.user);
        toast.success("Account created — check your inbox to verify your email");
      } catch {
        toast("Account created, but we couldn't send the verification email. You can resend it next.");
      }
      // The new user is signed in; PublicOnlyRoute sends them to the verify-email screen.
    } catch (err) {
      setFormError(friendlyAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="It takes less than a minute"
      footer={<>Already have an account? <Link to="/login" className="link">Log in</Link></>}
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        {formError && <p role="alert" className="auth-error">{formError}</p>}
        <Field label="Email" type="email" name="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} autoFocus />
        <Field label="Password" type="password" name="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} hint="At least 8 characters.">
          {password && (
            <div className="mt-2" aria-live="polite">
              <div className="flex gap-1" aria-hidden="true">
                {[1, 2, 3, 4].map((n) => (
                  <span key={n} className={`h-1.5 flex-1 rounded-full transition-colors ${strength.score >= n ? BAR_COLORS[strength.score] : "bg-slate-200 dark:bg-slate-700"}`} />
                ))}
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Strength: {strength.label}</p>
            </div>
          )}
        </Field>
        <Field label="Confirm password" type="password" name="confirm" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} error={errors.confirm} />
        <button type="submit" className="btn-primary" disabled={loading}>{loading ? "Creating account…" : "Create account"}</button>
      </form>
    </AuthLayout>
  );
}
