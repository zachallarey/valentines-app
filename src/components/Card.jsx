export default function Card({ children }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md text-center">
      {children}
    </div>
  );
}
