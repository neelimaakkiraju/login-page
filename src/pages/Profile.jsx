import { useState } from "react";
import { updateProfile } from "firebase/auth";
import toast from "react-hot-toast";
import { useAuth } from "../context/auth-context";
import AppShell from "../components/AppShell";
import Avatar from "../components/Avatar";
import Field from "../components/Field";
import { friendlyAuthError } from "../utils/authErrors";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Profile() {
  const { user, reloadUser } = useAuth();
  const [name, setName] = useState(user.displayName || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  useDocumentTitle("Profile");

  const unchanged = name.trim() === (user.displayName || "");

  const save = async (e) => {
    e.preventDefault();
    const value = name.trim();
    if (value.length > 50) return setError("Keep your name under 50 characters.");
    setError("");
    setLoading(true);
    try {
      await updateProfile(user, { displayName: value });
      await reloadUser();
      toast.success("Profile updated");
    } catch (err) {
      toast.error(friendlyAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Your profile</h1>
      <form onSubmit={save} noValidate className="dash-card mt-6 max-w-lg space-y-5">
        <div className="flex items-center gap-4">
          <Avatar name={name} email={user.email} size="lg" />
          <p className="text-sm text-slate-600 dark:text-slate-400">Your avatar uses the first letter of your name.</p>
        </div>
        <Field label="Display name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={error} />
        <Field label="Email" type="email" value={user.email || ""} readOnly aria-readonly="true" hint="Your email can't be changed here." />
        <button type="submit" className="btn-primary sm:!w-auto sm:px-6" disabled={loading || unchanged}>
          {loading ? "Saving…" : "Save changes"}
        </button>
      </form>
    </AppShell>
  );
}
