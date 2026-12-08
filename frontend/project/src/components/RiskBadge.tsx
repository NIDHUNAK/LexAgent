type RiskLevel = 'High' | 'Medium' | 'Low';

interface RiskBadgeProps {
  level: RiskLevel;
  size?: 'sm' | 'md';
}

const styles: Record<RiskLevel, string> = {
  High: 'bg-red-100 text-red-700 border-red-200',
  Medium: 'bg-amber-100 text-amber-700 border-amber-200',
  Low: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

const dots: Record<RiskLevel, string> = {
  High: 'bg-red-500',
  Medium: 'bg-amber-500',
  Low: 'bg-emerald-500',
};

export default function RiskBadge({ level, size = 'md' }: RiskBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold border rounded-full ${styles[level]} ${
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-xs'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dots[level]}`} />
      {level} Risk
    </span>
  );
}
