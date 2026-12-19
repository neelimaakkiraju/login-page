import { missingConfigKeys } from "../firebase";
import AuthLayout from "./AuthLayout";

export default function ConfigMissing() {
  return (
    <AuthLayout title="Firebase isn't configured" subtitle="This app needs a Firebase project to handle authentication.">
      <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
        <p>Copy <code className="code">.env.example</code> to <code className="code">.env.local</code>, fill in your Firebase web-app values, then restart the dev server.</p>
        <p>Missing:</p>
        <ul className="list-inside list-disc font-mono text-xs">
          {missingConfigKeys.map((k) => <li key={k}>VITE_FIREBASE_{k.replace(/([A-Z])/g, "_$1").toUpperCase()}</li>)}
        </ul>
      </div>
    </AuthLayout>
  );
}
