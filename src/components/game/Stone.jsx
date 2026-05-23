export default function Stone({ selected, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-16 h-16 rounded-full border-2
        transition-all duration-300
        active:scale-90
        ${disabled ? "cursor-default" : "cursor-pointer hover:scale-110"}
        ${selected ? "stone-selected" : ""}
      `}
      style={{
        background: selected ? "var(--color-primary)" : "var(--color-primary-container)",
        borderColor: selected ? "var(--color-on-primary-container)" : "rgba(74,101,73,0.2)",
        boxShadow: selected ? "0 10px 20px rgba(74,101,73,0.3)" : "none",
      }}
    />
  );
}
