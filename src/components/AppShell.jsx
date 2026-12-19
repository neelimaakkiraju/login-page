import { NavLink } from "react-router-dom";
import { signOut } from "firebase/auth";
import toast from "react-hot-toast";
import { auth } from "../firebase";
import { useAuth } from "../context/auth-context";
import Avatar from "./Avatar";
import ThemeToggle from "./ThemeToggle";

const navClass = ({ isActive }) =>
  `rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
    isActive ? "bg-ink text-white dark:bg-brand-500/20 dark:text-brand-200" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-ink-800"
  }`;

export default function AppShell({ children }) {
  const { user, version } = useAuth();

  const logout = async () => {
    try {
      await signOut(auth);
      toast.success("You've been logged out");
    } catch {
      toast.error("Couldn't log out. Please try again.");
    }
  };

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#F4F8F9] dark:bg-ink-900" data-version={version}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[28rem] w-[28rem] animate-drift rounded-full bg-brand-100/70 blur-3xl dark:bg-brand-500/10" />
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow dark:focus:bg-slate-800">
        Skip to content
      </a>
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl dark:border-ink-700 dark:bg-ink-900/80">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <Avatar name={user?.displayName} email={user?.email} />
            <div className="leading-tight">
              <p className="font-semibold text-slate-900 dark:text-white">{user?.displayName || "Your account"}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
            </div>
          </div>
          <nav aria-label="Main" className="flex items-center gap-2">
            <NavLink to="/" end className={navClass}>Dashboard</NavLink>
            <NavLink to="/profile" className={navClass}>Profile</NavLink>
            <ThemeToggle />
            <button type="button" onClick={logout} className="btn-danger">Log out</button>
          </nav>
        </div>
      </header>
      <main id="content" className="mx-auto max-w-5xl animate-fade-up px-4 py-10">{children}</main>
    </div>
  );
}
