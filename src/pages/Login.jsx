import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Welcome back!");
      navigate("/");
    } catch {
      toast.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg">
      <form onSubmit={submit} className="auth-card">
        <h1 className="auth-title">Login</h1>

        <input className="auth-input" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input className="auth-input" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

        <button className="auth-btn" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="flex justify-between text-sm">
          <Link to="/forgot-password">Forgot password?</Link>
          <Link to="/signup">Sign up</Link>
        </div>
      </form>
    </div>
  );
}
