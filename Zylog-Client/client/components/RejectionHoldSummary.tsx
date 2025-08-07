import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface PieSlice {
  value: number;
  label: string;
  color: string;
  percentage: number;
}

interface RejectionData {
  total: number;
  categories: PieSlice[];
}

const rejectionData: RejectionData = {
  total: 245,
  categories: [
    {
      value: 98,
      label: "Quality Issues",
      color: "#EF4444",
      percentage: 40,
    },
    {
      value: 74,
      label: "Machine Defects",
      color: "#F97316",
      percentage: 30.2,
    },
    {
      value: 49,
      label: "Material Issues",
      color: "#F59E0B",
      percentage: 20,
    },
    {
      value: 24,
      label: "Process Errors",
      color: "#10B981",
      percentage: 9.8,
    },
  ],
};

function PieChart({ data }: { data: RejectionData }) {
  const radius = 80;
  const centerX = 100;
  const centerY = 100;
  let currentAngle = 0;

  const createPath = (startAngle: number, endAngle: number) => {
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;

    const x1 = centerX + radius * Math.cos(startAngleRad);
    const y1 = centerY + radius * Math.sin(startAngleRad);
    const x2 = centerX + radius * Math.cos(endAngleRad);
    const y2 = centerY + radius * Math.sin(endAngleRad);

    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

    return [
      "M",
      centerX,
      centerY,
      "L",
      x1,
      y1,
      "A",
      radius,
      radius,
      0,
      largeArcFlag,
      1,
      x2,
      y2,
      "Z",
    ].join(" ");
  };

  return (
    <div className="flex items-center justify-center">
      <div className="relative">
        <svg width="200" height="200" viewBox="0 0 200 200">
          {data.categories.map((slice, index) => {
            const sliceAngle = (slice.percentage / 100) * 360;
            const path = createPath(currentAngle, currentAngle + sliceAngle);
            currentAngle += sliceAngle;

            return (
              <path
                key={index}
                d={path}
                fill={slice.color}
                stroke="white"
                strokeWidth="2"
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />
            );
          })}
          {/* Center circle */}
          <circle
            cx={centerX}
            cy={centerY}
            r="25"
            fill="white"
            stroke="#E5E7EB"
            strokeWidth="2"
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-800">{data.total}</div>
            <div className="text-xs text-gray-500">Total</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RejectionHoldSummary() {
  return (
    <Card className="bg-white shadow-md">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-zylog-primary">
          Rejection/Hold Summary
        </CardTitle>
        <p className="text-sm text-gray-500">
          Production quality analysis breakdown
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pie Chart */}
          <div className="flex flex-col items-center">
            <PieChart data={rejectionData} />
          </div>

          {/* Legend and Details */}
          <div className="space-y-4">
            <div className="space-y-3">
              {rejectionData.categories.map((category, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: category.color }}
                    ></div>
                    <span className="text-sm text-gray-700">
                      {category.label}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-800">
                      {category.value}
                    </div>
                    <div className="text-xs text-gray-500">
                      {category.percentage}%
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Stats */}
            <div className="pt-4 border-t border-gray-200 space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <div className="text-xl font-bold text-red-600">
                    {rejectionData.categories[0].value}
                  </div>
                  <div className="text-xs text-gray-600">Highest Issue</div>
                  <Badge className="mt-1 bg-red-100 text-red-800 text-xs">
                    Quality
                  </Badge>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                  <div className="text-xl font-bold text-yellow-600">
                    {rejectionData.categories
                      .slice(0, 2)
                      .reduce((sum, cat) => sum + cat.value, 0)}
                  </div>
                  <div className="text-xs text-gray-600">Top 2 Issues</div>
                  <Badge className="mt-1 bg-yellow-100 text-yellow-800 text-xs">
                    {(
                      rejectionData.categories[0].percentage +
                      rejectionData.categories[1].percentage
                    ).toFixed(1)}
                    %
                  </Badge>
                </div>
              </div>

              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600">
                  Rejection Rate:
                  <span className="font-semibold text-gray-800 ml-1">
                    {((rejectionData.total / 1200) * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Based on 1,200 total production units
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
