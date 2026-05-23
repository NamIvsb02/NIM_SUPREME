export default function Card({ children, className = "" }) {
  return (
    <div
      className={`
        glass-card rounded-xl
        p-6
        shadow-sm
        ${className}
      `}
    >
      {children}
    </div>
  );
}
