import RuleCard from "./RuleCard";

export default function RuleList({ rules }) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {rules.map((rule) => (
        <RuleCard key={rule.id} rule={rule} />
      ))}
    </div>
  );
}
