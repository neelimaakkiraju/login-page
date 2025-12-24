import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged, sendEmailVerification } from "firebase/auth";
import toast from "react-hot-toast";

export default function ProtectedRoute({ children }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => setUser(u));
  }, []);

  if (user === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 rounded-full border-t-transparent" />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" />;

  if (!user.emailVerified) {
    return (
      <div className="auth-bg">
        <div className="auth-card text-center">
          <h2 className="text-xl font-semibold mb-2">Verify your email</h2>
          <p className="mb-4 text-sm text-gray-600">
            Please verify your email to access the dashboard.
          </p>

          <button
            className="auth-btn"
            onClick={async () => {
              await sendEmailVerification(user);
              toast.success("Verification email resent");
            }}
          >
            Resend Email
          </button>
        </div>
      </div>
    );
  }

  return children;
}
