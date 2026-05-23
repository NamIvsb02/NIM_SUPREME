export default function RuleCard({ rule }) {
  return (
    <div className="glass-card rounded-3xl p-6 hover-lift">
      <div className="mb-3 text-sm text-primary font-bold">0{rule.id}</div>

      <h3 className="text-2xl font-bold mb-2">{rule.title}</h3>

      <p className="text-on-surface-variant leading-relaxed">{rule.description}</p>
    </div>
  );
}
