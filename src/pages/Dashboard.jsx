import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import Avatar from "../components/Avatar";
import ThemeToggle from "../components/ThemeToggle";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Dashboard() {
  const user = auth.currentUser;

  const logout = async () => {
    await signOut(auth);
    toast.success("Logged out");
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <header className="dashboard-header dark:bg-gray-800 dark:text-white">
        <div className="flex items-center gap-3">
          <Avatar name={user.displayName} email={user.email} />
          <div>
            <p className="font-medium">{user.displayName || "User"}</p>
            <p className="text-xs">{user.email}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <ThemeToggle />
          <Link to="/profile" className="px-3 py-1 border rounded-lg text-sm">
            Profile
          </Link>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </header>

      <section className="dashboard-grid">
        <div className="dashboard-card dark:bg-gray-800 dark:text-white">
          <h2>Email Status</h2>
          <p>{user.emailVerified ? "Verified ✅" : "Not Verified ❌"}</p>
        </div>

        <div className="dashboard-card dark:bg-gray-800 dark:text-white">
          <h2>Account Type</h2>
          <p>Firebase Auth User</p>
        </div>
      </section>
    </div>
  );
}
