import { useState } from "react";
import { auth } from "../firebase";
import { updateProfile } from "firebase/auth";
import toast from "react-hot-toast";

export default function Profile() {
  const user = auth.currentUser;
  const [name, setName] = useState(user.displayName || "");
  const [loading, setLoading] = useState(false);

  const saveProfile = async () => {
    setLoading(true);
    try {
      await updateProfile(user, { displayName: name });
      toast.success("Profile updated");
    } catch {
      toast.error("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Edit Profile</h2>

      <label className="text-sm">Display Name</label>
      <input
        className="auth-input"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={saveProfile} className="auth-btn mt-4" disabled={loading}>
        {loading ? "Saving..." : "Save Changes"}
      </button>
    </div>
  );
}
