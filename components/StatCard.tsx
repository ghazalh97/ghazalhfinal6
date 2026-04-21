'use client';

interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: string;
  color?: 'blue' | 'green' | 'yellow' | 'purple';
}

const colorClasses = {
  blue: 'bg-gradient-to-br from-blue-50 to-indigo-50 border-indigo-200 text-indigo-900',
  green: 'bg-gradient-to-br from-green-50 to-emerald-50 border-emerald-200 text-emerald-900',
  yellow: 'bg-gradient-to-br from-yellow-50 to-orange-50 border-orange-200 text-orange-900',
  purple: 'bg-gradient-to-br from-purple-50 to-pink-50 border-pink-200 text-pink-900',
};

export function StatCard({
  label,
  value,
  subValue,
  icon,
  color = 'blue',
}: StatCardProps) {
  return (
    <div className={`border rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold opacity-75 uppercase tracking-wide">{label}</p>
          <p className="text-4xl font-bold mt-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{value}</p>
          {subValue && <p className="text-xs mt-2 opacity-75 font-medium">{subValue}</p>}
        </div>
        <div className="text-5xl opacity-80">{icon}</div>
      </div>
    </div>
  );
}
