export default function Button({ children, ...props }) {
  return (
    <button
      {...props}
      className="bg-pink-500 text-white px-6 py-3 rounded-2xl shadow-md hover:scale-105 active:scale-95 transition font-semibold"
    >
      {children}
    </button>
  );
}
