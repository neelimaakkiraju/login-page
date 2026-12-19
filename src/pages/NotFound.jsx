import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <AuthLayout title="Page not found" subtitle="The page you're looking for doesn't exist.">
      <Link to="/" className="btn-primary">Go to dashboard</Link>
    </AuthLayout>
  );
}
