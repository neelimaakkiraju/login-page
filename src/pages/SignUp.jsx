import { useState } from "react";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { auth } from "../firebase";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const signup = async () => {
    setLoading(true);
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      await sendEmailVerification(userCred.user);
      toast.success("Verification email sent");
      navigate("/login");
    } catch (err) {
      toast.error(err.message.replace("Firebase:", ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h1 className="auth-title">Create Account</h1>

        <input className="auth-input" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input className="auth-input" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

        <button onClick={signup} className="auth-btn" disabled={loading}>
          {loading ? "Creating..." : "Sign Up"}
        </button>
      </div>
    </div>
  );
}
