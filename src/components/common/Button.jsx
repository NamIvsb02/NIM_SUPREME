export default function Button({ children, variant = "primary", className = "", ...props }) {
  const variants = {
    primary: "bg-primary text-white hover:-translate-y-1",

    secondary: "bg-surface-container text-on-surface",

    danger: "bg-error-container text-on-error-container",
  };

  return (
    <button
      className={`
        px-6 py-4 rounded-full
        transition-all duration-300
        active:scale-95
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
