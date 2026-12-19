export default function Spinner({ label = "Loading…", fullScreen = true }) {
  return (
    <div role="status" className={`flex items-center justify-center ${fullScreen ? "min-h-screen" : "py-10"}`}>
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
