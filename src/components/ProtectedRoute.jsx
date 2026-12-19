import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/auth-context";
import Spinner from "./Spinner";
import VerifyEmail from "./VerifyEmail";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner label="Checking your session…" />;
  // Remember where they were headed so login can send them back.
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (!user.emailVerified) return <VerifyEmail />;
  return children;
}
