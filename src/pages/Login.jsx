import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { auth } from "../firebase";
import AuthLayout from "../components/AuthLayout";
import Field from "../components/Field";
import { validateEmail } from "../utils/validation";
import { friendlyAuthError } from "../utils/authErrors";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  useDocumentTitle("Log in");

  const submit = async (e) => {
    e.preventDefault();
    const found = {
      email: validateEmail(email),
      password: password ? "" : "Enter your password.",
    };
    setErrors(found);
    setFormError("");
    if (found.email || found.password) return;

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      toast.success("Welcome back!");
      // PublicOnlyRoute redirects to the page the user originally asked for.
    } catch (err) {
      setFormError(friendlyAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to your account"
      footer={<>New here? <Link to="/signup" className="link">Create an account</Link></>}
    >
      <form onSubmit={submit} noValidate className="space-y-4">
        {formError && <p role="alert" className="auth-error">{formError}</p>}
        <Field label="Email" type="email" name="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} autoFocus />
        <Field label="Password" type="password" name="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password}>
          <div className="mt-2 text-right text-sm"><Link to="/forgot-password" className="link">Forgot password?</Link></div>
        </Field>
        <button type="submit" className="btn-primary" disabled={loading}>{loading ? "Logging in…" : "Log in"}</button>
      </form>
    </AuthLayout>
  );
}
