export default function Button({ children, className = "", variant = "primary", ...props }) {
  const base =
    "inline-flex items-center justify-center rounded-2xl px-5 py-3 font-semibold " +
    "transition active:scale-[0.98] hover:scale-[1.02] select-none";

  const styles = {
    primary:
      "text-purple-800 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 " +
      "border border-white/80 shadow-[0_10px_25px_rgba(255,180,220,0.35),0_6px_18px_rgba(180,210,255,0.30)] " +
      "hover:shadow-[0_12px_30px_rgba(255,180,220,0.45),0_8px_22px_rgba(180,210,255,0.35)]",
    soft:
      "text-purple-800 bg-white/70 border border-white/80 shadow-md hover:shadow-lg",
  };

  return (
    <button
      {...props}
      className={`${base} ${styles[variant] || styles.primary} ${className}`}
    >
      {children}
    </button>
  );
}
