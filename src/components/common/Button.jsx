import { Link } from "react-router-dom";

export default function Button({ children, variant = "primary", to, className = "", ...props }) {
  const variants = {
    primary: {
      background: "var(--color-primary)",
      color: "white",
      boxShadow: "0 8px 24px rgba(74,101,73,0.3)",
    },
    secondary: {
      background: "var(--color-surface-container)",
      color: "var(--color-on-surface-variant)",
    },
    danger: {
      background: "rgba(255,218,214,0.4)",
      color: "var(--color-on-error-container)",
    },
  };

  const baseClass = `h-8 p-8 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-95 ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClass} style={variants[variant]} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={baseClass} style={variants[variant]} {...props}>
      {children}
    </button>
  );
}
