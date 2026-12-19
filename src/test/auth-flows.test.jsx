import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";

const state = vi.hoisted(() => ({ user: null, loading: false }));

vi.mock("../firebase", () => ({ auth: { currentUser: null }, isFirebaseConfigured: true, missingConfigKeys: [] }));
vi.mock("firebase/auth", () => ({
  signInWithEmailAndPassword: vi.fn(),
  createUserWithEmailAndPassword: vi.fn(),
  sendEmailVerification: vi.fn(),
  sendPasswordResetEmail: vi.fn(),
  updateProfile: vi.fn(),
  signOut: vi.fn(),
  onAuthStateChanged: vi.fn(),
}));
vi.mock("../context/auth-context", () => ({
  useAuth: () => ({ user: state.user, loading: state.loading, reloadUser: vi.fn().mockResolvedValue(state.user), version: 0 }),
}));
vi.mock("react-hot-toast", () => ({ default: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }) }));

import { signInWithEmailAndPassword, createUserWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail } from "firebase/auth";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import ForgotPassword from "../pages/ForgotPassword";
import ProtectedRoute from "../components/ProtectedRoute";
import PublicOnlyRoute from "../components/PublicOnlyRoute";

const renderAt = (path, ui) => render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>);

beforeEach(() => {
  vi.clearAllMocks();
  state.user = null;
  state.loading = false;
});

describe("Login", () => {
  it("validates before calling Firebase", async () => {
    renderAt("/login", <Login />);
    await userEvent.click(screen.getByRole("button", { name: /^log in$/i }));
    expect(screen.getByText(/enter your email/i)).toBeInTheDocument();
    expect(screen.getByText(/enter your password/i)).toBeInTheDocument();
    expect(signInWithEmailAndPassword).not.toHaveBeenCalled();
  });

  it("signs in with trimmed email", async () => {
    signInWithEmailAndPassword.mockResolvedValue({});
    renderAt("/login", <Login />);
    await userEvent.type(screen.getByLabelText(/^email/i), "  me@example.com ");
    await userEvent.type(screen.getByLabelText(/^password/i), "hunter2hunter2");
    await userEvent.click(screen.getByRole("button", { name: /^log in$/i }));
    expect(signInWithEmailAndPassword).toHaveBeenCalledWith(expect.anything(), "me@example.com", "hunter2hunter2");
  });

  it("shows a friendly message for wrong credentials", async () => {
    signInWithEmailAndPassword.mockRejectedValue({ code: "auth/invalid-credential" });
    renderAt("/login", <Login />);
    await userEvent.type(screen.getByLabelText(/^email/i), "me@example.com");
    await userEvent.type(screen.getByLabelText(/^password/i), "wrongpass");
    await userEvent.click(screen.getByRole("button", { name: /^log in$/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/don't match/i);
  });

  it("toggles password visibility", async () => {
    renderAt("/login", <Login />);
    const input = screen.getByLabelText(/^password/i);
    expect(input).toHaveAttribute("type", "password");
    await userEvent.click(screen.getByRole("button", { name: /show password/i }));
    expect(input).toHaveAttribute("type", "text");
  });
});

describe("SignUp", () => {
  const fill = async (pw, confirm) => {
    await userEvent.type(screen.getByLabelText(/^email/i), "new@example.com");
    await userEvent.type(screen.getByLabelText(/^password/i), pw);
    await userEvent.type(screen.getByLabelText(/confirm password/i), confirm);
    await userEvent.click(screen.getByRole("button", { name: /create account/i }));
  };

  it("rejects mismatched passwords", async () => {
    renderAt("/signup", <SignUp />);
    await fill("Correct-horse-1", "different");
    expect(screen.getByText(/passwords don't match/i)).toBeInTheDocument();
    expect(createUserWithEmailAndPassword).not.toHaveBeenCalled();
  });

  it("creates the account and sends a verification email", async () => {
    createUserWithEmailAndPassword.mockResolvedValue({ user: { uid: "1" } });
    renderAt("/signup", <SignUp />);
    await fill("Correct-horse-1", "Correct-horse-1");
    await waitFor(() => expect(sendEmailVerification).toHaveBeenCalledWith({ uid: "1" }));
  });

  it("shows a friendly error when the email is taken", async () => {
    createUserWithEmailAndPassword.mockRejectedValue({ code: "auth/email-already-in-use" });
    renderAt("/signup", <SignUp />);
    await fill("Correct-horse-1", "Correct-horse-1");
    expect(await screen.findByRole("alert")).toHaveTextContent(/already exists/i);
  });

  it("shows live password strength", async () => {
    renderAt("/signup", <SignUp />);
    await userEvent.type(screen.getByLabelText(/^password/i), "abc");
    expect(screen.getByText(/strength: too short/i)).toBeInTheDocument();
  });
});

describe("ForgotPassword", () => {
  it("confirms without revealing whether the account exists", async () => {
    sendPasswordResetEmail.mockRejectedValue({ code: "auth/user-not-found" });
    renderAt("/forgot-password", <ForgotPassword />);
    await userEvent.type(screen.getByLabelText(/^email/i), "ghost@example.com");
    await userEvent.click(screen.getByRole("button", { name: /send reset link/i }));
    expect(await screen.findByText(/check your inbox/i)).toBeInTheDocument();
  });
});

describe("route guards", () => {
  const app = (initial) =>
    renderAt(
      initial,
      <Routes>
        <Route path="/login" element={<PublicOnlyRoute><div>login page</div></PublicOnlyRoute>} />
        <Route path="/" element={<ProtectedRoute><div>secret dashboard</div></ProtectedRoute>} />
      </Routes>
    );

  it("redirects anonymous users to /login", () => {
    app("/");
    expect(screen.getByText("login page")).toBeInTheDocument();
  });

  it("shows a spinner while the session loads", () => {
    state.loading = true;
    app("/");
    expect(screen.getByRole("status")).toHaveTextContent(/checking your session/i);
  });

  it("holds unverified users on the verify-email screen", () => {
    state.user = { email: "me@example.com", emailVerified: false };
    app("/");
    expect(screen.getByRole("heading", { name: /verify your email/i })).toBeInTheDocument();
    expect(screen.queryByText("secret dashboard")).not.toBeInTheDocument();
  });

  it("lets verified users in and keeps them out of /login", () => {
    state.user = { email: "me@example.com", emailVerified: true };
    app("/");
    expect(screen.getByText("secret dashboard")).toBeInTheDocument();
  });

  it("sends signed-in users away from /login", () => {
    state.user = { email: "me@example.com", emailVerified: true };
    app("/login");
    expect(screen.getByText("secret dashboard")).toBeInTheDocument();
  });
});
