# Auth Starter

A production-style email/password authentication starter: **React 19 + Vite + Firebase Auth + Tailwind CSS**.
Sign up, verify your email, log in, reset your password, and manage a profile — all behind protected routes, with a dark mode and full keyboard / screen-reader support.

**Live demo:** https://authentication-setup.netlify.app/login

| Log in | Dark mode | Dashboard |
| --- | --- | --- |
| ![Login](docs/login.png) | ![Login, dark](docs/login-dark.png) | ![Dashboard](docs/dashboard.png) |

## Features

- **Sign up with email verification** — a verification email is sent on sign-up. Unverified users are held on a *Verify your email* screen with *Resend* (30 s cooldown), *I've verified my email* and *Use a different account*. The app also re-checks when you return to the tab.
- **Log in / log out** with clear, human error messages (wrong credentials, too many attempts, network problems) mapped from Firebase error codes.
- **Forgot password** — never reveals whether an account exists for an address.
- **Protected routes** that remember where you were headed and send you back after logging in; signed-in users are kept away from the auth pages.
- **Dashboard & profile** — account status, sign-in method, member-since / last sign-in, send a password-reset link, edit your display name (the header updates instantly).
- **Dark mode** that follows your OS by default, can be toggled, is remembered, and doesn't flash on load.
- **Accessible forms** — real `<label>`s, inline errors tied to inputs (`aria-describedby`), show/hide password, password strength meter, correct `autocomplete` values, skip link, focus rings, reduced-motion support.
- **Helpful setup** — if Firebase isn't configured the app explains exactly which variables are missing instead of showing a blank page.
- **Fast** — route-level code splitting and no unused Firebase modules.

## Getting started

1. Create a Firebase project and enable **Authentication → Sign-in method → Email/Password**.
2. Register a Web app and copy its config.
3. Copy `.env.example` to `.env.local` and fill it in:

   ```bash
   cp .env.example .env.local
   ```

4. Install and run:

   ```bash
   npm install
   npm run dev        # http://localhost:5173
   npm test           # unit + component tests (Vitest, Testing Library)
   npm run lint
   npm run build
   ```

When deploying (e.g. Netlify), add the same `VITE_FIREBASE_*` variables to the host's environment settings, and add your deployed domain under **Authentication → Settings → Authorized domains**. `public/_redirects` makes client-side routes work on refresh.

> Firebase web config values identify your project and are not secrets — access is controlled by Firebase security rules and authorised domains. `.env*` files are still git-ignored.

## Project structure

```
src/
  components/   AuthLayout, AppShell, Field, VerifyEmail, ProtectedRoute, PublicOnlyRoute, ThemeToggle, …
  context/      AuthProvider + useAuth (single onAuthStateChanged subscription)
  hooks/        useTheme, useDocumentTitle
  pages/        Login, SignUp, ForgotPassword, Dashboard, Profile, NotFound
  utils/        validation (+ password strength), authErrors (Firebase code → message)
  test/         auth-flow tests with Firebase mocked
```

## Tech stack

React 19 · React Router 7 · Firebase Auth · Tailwind CSS 3 (class-based dark mode) · react-hot-toast · Vite 7 · Vitest + Testing Library · ESLint 9
