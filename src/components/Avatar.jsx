export default function Avatar({ name, email }) {
  const initial = name?.charAt(0) || email?.charAt(0);

  return (
    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold uppercase">
      {initial}
    </div>
  );
}
