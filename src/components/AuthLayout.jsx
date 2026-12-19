import ThemeToggle from "./ThemeToggle";

const FEATURES = [
  "Email & password sign-up with verification",
  "Protected routes that remember where you were going",
  "Password reset, profile editing and dark mode",
];

function LockMark({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

/* Decorative brand panel shown beside the form on large screens. */
function BrandPanel() {
  return (
    <aside
      aria-hidden="true"
      className="relative hidden overflow-hidden bg-gradient-to-br from-brand-400 via-brand-500 to-accent-400 p-12 text-white lg:flex lg:flex-col lg:justify-between"
    >
      <div className="absolute -right-24 -top-24 h-96 w-96 animate-drift rounded-full bg-brand-300/30 blur-3xl" />
      <div className="absolute -bottom-32 -left-20 h-96 w-96 animate-drift rounded-full bg-accent-400/25 blur-3xl [animation-delay:-8s]" />
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,.18)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_60%_40%,#000,transparent_75%)]" />

      <div className="relative flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/15 backdrop-blur">
          <LockMark className="h-5 w-5" />
        </span>
        <span className="font-display text-lg font-extrabold tracking-tight">Auth Starter</span>
      </div>

      {/* Orbiting shield illustration */}
      <div className="relative mx-auto my-10 grid h-64 w-64 place-items-center">
        <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-white/25">
          <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-brand-200 shadow-[0_0_18px_rgba(207,211,254,.9)]" />
          <span className="absolute -bottom-1.5 left-1/4 h-3 w-3 rounded-full bg-accent-300" />
        </div>
        <div className="absolute inset-10 rounded-full border border-white/15" />
        <div className="relative grid h-28 w-28 animate-float place-items-center rounded-[2rem] bg-white/15 shadow-2xl ring-1 ring-white/25 backdrop-blur-md">
          <svg viewBox="0 0 24 24" className="h-14 w-14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </div>
        <div className="absolute -right-6 top-10 animate-float rounded-2xl bg-white/90 px-3 py-2 text-xs font-semibold text-ink shadow-xl [animation-delay:-2s]">
          <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-500" />
          Session secured
        </div>
        <div className="absolute -left-8 bottom-8 animate-float rounded-2xl bg-white/90 px-3 py-2 text-xs font-semibold text-ink shadow-xl [animation-delay:-4s]">
          ✉️ Email verified
        </div>
      </div>

      <div className="relative space-y-5">
        <h2 className="max-w-sm text-3xl font-extrabold leading-tight">Sign-in that feels effortless, and stays secure.</h2>
        <ul className="space-y-2.5 text-sm text-white/80">
          {FEATURES.map((f) => (
            <li key={f} className="flex items-center gap-2.5">
              <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-white/15 text-[11px]">✓</span>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <BrandPanel />
      <div className="auth-bg overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-brand-100/70 blur-3xl dark:bg-brand-500/10 lg:hidden" />
        <div className="absolute right-4 top-4"><ThemeToggle /></div>
        <main className="auth-card relative animate-fade-up" aria-labelledby="auth-title">
          <div>
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-[0_10px_24px_-10px_rgba(98,96,211,.9)]" aria-hidden="true">
              <LockMark className="h-6 w-6" />
            </div>
            <h1 id="auth-title" className="auth-title">{title}</h1>
            {subtitle && <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
          </div>
          {children}
          {footer && <div className="auth-footer">{footer}</div>}
        </main>
      </div>
    </div>
  );
}
