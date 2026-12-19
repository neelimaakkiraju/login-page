import { useCallback, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { AuthContext } from "./auth-context";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(auth));
  // Firebase mutates the same User object on reload()/updateProfile(), so bump a counter
  // to make consumers re-render with the fresh values.
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!auth) return undefined;
    return onAuthStateChanged(auth, (next) => {
      setUser(next);
      setLoading(false);
    });
  }, []);

  const reloadUser = useCallback(async () => {
    if (!auth?.currentUser) return null;
    await auth.currentUser.reload();
    setVersion((v) => v + 1);
    return auth.currentUser;
  }, []);

  const value = useMemo(() => ({ user, loading, reloadUser, version }), [user, loading, reloadUser, version]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
