type RiskLevel = 'High' | 'Medium' | 'Low';

interface RiskScoreProps {
  score: number;
  level: RiskLevel;
  size?: 'sm' | 'lg';
}

const colors: Record<RiskLevel, { stroke: string; text: string; bg: string }> = {
  High: { stroke: '#ef4444', text: 'text-red-600', bg: 'bg-red-50' },
  Medium: { stroke: '#f59e0b', text: 'text-amber-600', bg: 'bg-amber-50' },
  Low: { stroke: '#10b981', text: 'text-emerald-600', bg: 'bg-emerald-50' },
};

export default function RiskScore({ score, level, size = 'lg' }: RiskScoreProps) {
  const radius = size === 'lg' ? 52 : 36;
  const stroke = size === 'lg' ? 8 : 6;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const svgSize = (radius + stroke) * 2 + 4;

  const { stroke: strokeColor, text, bg } = colors[level];

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative inline-flex items-center justify-center">
        <svg
          width={svgSize}
          height={svgSize}
          style={{ transform: 'rotate(-90deg)' }}
        >
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            stroke="#e2e8f0"
            strokeWidth={stroke}
            fill="none"
          />
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
        <div className="absolute text-center">
          <span className={`font-bold ${text} ${size === 'lg' ? 'text-3xl' : 'text-lg'}`}>
            {score}
          </span>
          {size === 'lg' && <span className="text-slate-400 text-sm block">/100</span>}
        </div>
      </div>
      <span
        className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${bg} ${text}`}
      >
        {level} Risk
      </span>
    </div>
  );
}
