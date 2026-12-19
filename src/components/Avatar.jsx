export default function Avatar({ name, email, size = "md" }) {
  const initial = (name?.trim()?.charAt(0) || email?.charAt(0) || "?").toUpperCase();
  const dims = size === "lg" ? "h-16 w-16 text-2xl" : "h-10 w-10 text-base";
  return (
    <div
      aria-hidden="true"
      className={`${dims} flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 font-bold text-white shadow`}
    >
      {initial}
    </div>
  );
}
