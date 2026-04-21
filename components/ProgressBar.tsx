'use client';

interface ProgressBarProps {
  current: number;
  target: number;
  label?: string;
  showPercentage?: boolean;
}

export function ProgressBar({
  current,
  target,
  label,
  showPercentage = true,
}: ProgressBarProps) {
  const percentage = Math.min((current / target) * 100, 100);

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between mb-3">
          <span className="text-sm font-semibold text-gray-700">{label}</span>
          {showPercentage && (
            <span className="text-sm font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {percentage.toFixed(0)}%
            </span>
          )}
        </div>
      )}
      <div className="w-full bg-gradient-to-r from-gray-200 to-gray-100 rounded-full h-3 overflow-hidden shadow-sm">
        <div
          className="h-3 rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {!label && (
        <div className="text-xs text-gray-600 mt-2 font-medium">
          {current} / {target}
        </div>
      )}
    </div>
  );
}
