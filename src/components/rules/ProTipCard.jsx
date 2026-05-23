export default function ProTipCard({ text }) {
  return (
    <div className="glass-card rounded-3xl p-8 border border-primary/20">
      <div className="text-sm uppercase tracking-[0.2em] text-primary mb-3">Pro Tip</div>

      <p className="text-lg leading-relaxed">{text}</p>
    </div>
  );
}
