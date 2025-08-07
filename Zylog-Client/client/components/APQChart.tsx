import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface CircularProgressProps {
  value: number;
  max: number;
  label: string;
  color: string;
  unit?: string;
}

function CircularProgress({
  value,
  max,
  label,
  color,
  unit = "",
}: CircularProgressProps) {
  const percentage = (value / max) * 100;
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#E5E7EB"
            strokeWidth="8"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-300 ease-in-out"
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-800">
              {value}
              {unit}
            </div>
            <div className="text-xs text-gray-500">
              /{max}
              {unit}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-2 text-sm font-medium text-gray-700">{label}</div>
      <div className="text-xs text-gray-500">{percentage.toFixed(1)}%</div>
    </div>
  );
}

interface APQData {
  availability: { current: number; target: number };
  performance: { current: number; target: number };
  quality: { current: number; target: number };
}

const apqData: APQData = {
  availability: { current: 85, target: 90 },
  performance: { current: 78, target: 85 },
  quality: { current: 92, target: 95 },
};

export default function APQChart() {
  return (
    <Card className="bg-white shadow-md">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-zylog-primary">
          A, P & Q Graphical Chart
        </CardTitle>
        <p className="text-sm text-gray-500">
          Availability, Performance & Quality Metrics
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CircularProgress
            value={apqData.availability.current}
            max={apqData.availability.target}
            label="Availability"
            color="#10B981"
            unit="%"
          />
          <CircularProgress
            value={apqData.performance.current}
            max={apqData.performance.target}
            label="Performance"
            color="#F59E0B"
            unit="%"
          />
          <CircularProgress
            value={apqData.quality.current}
            max={apqData.quality.target}
            label="Quality"
            color="#3B82F6"
            unit="%"
          />
        </div>

        {/* Summary Section */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">
                {(
                  (apqData.availability.current / apqData.availability.target) *
                  100
                ).toFixed(1)}
                %
              </div>
              <div className="text-xs text-gray-500">A Target Achievement</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-600">
                {(
                  (apqData.performance.current / apqData.performance.target) *
                  100
                ).toFixed(1)}
                %
              </div>
              <div className="text-xs text-gray-500">P Target Achievement</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">
                {(
                  (apqData.quality.current / apqData.quality.target) *
                  100
                ).toFixed(1)}
                %
              </div>
              <div className="text-xs text-gray-500">Q Target Achievement</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
