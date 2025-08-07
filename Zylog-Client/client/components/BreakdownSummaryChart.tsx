import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface MonthlyBreakdownData {
  month: string;
  mechanical: number;
  electrical: number;
  software: number;
  operator: number;
  planned: number;
}

const breakdownData: MonthlyBreakdownData[] = [
  {
    month: "Jan",
    mechanical: 45,
    electrical: 30,
    software: 15,
    operator: 20,
    planned: 10,
  },
  {
    month: "Feb",
    mechanical: 38,
    electrical: 25,
    software: 12,
    operator: 18,
    planned: 8,
  },
  {
    month: "Mar",
    mechanical: 52,
    electrical: 35,
    software: 18,
    operator: 22,
    planned: 12,
  },
  {
    month: "Apr",
    mechanical: 41,
    electrical: 28,
    software: 14,
    operator: 16,
    planned: 9,
  },
  {
    month: "May",
    mechanical: 47,
    electrical: 32,
    software: 16,
    operator: 19,
    planned: 11,
  },
  {
    month: "Jun",
    mechanical: 35,
    electrical: 22,
    software: 11,
    operator: 15,
    planned: 7,
  },
  {
    month: "Jul",
    mechanical: 49,
    electrical: 34,
    software: 17,
    operator: 21,
    planned: 13,
  },
  {
    month: "Aug",
    mechanical: 43,
    electrical: 29,
    software: 13,
    operator: 17,
    planned: 10,
  },
  {
    month: "Sep",
    mechanical: 39,
    electrical: 26,
    software: 12,
    operator: 16,
    planned: 8,
  },
  {
    month: "Oct",
    mechanical: 46,
    electrical: 31,
    software: 15,
    operator: 20,
    planned: 12,
  },
  {
    month: "Nov",
    mechanical: 44,
    electrical: 30,
    software: 14,
    operator: 18,
    planned: 9,
  },
  {
    month: "Dec",
    mechanical: 40,
    electrical: 27,
    software: 13,
    operator: 17,
    planned: 10,
  },
];

const breakdownCategories = [
  { name: "Mechanical", color: "#EF4444", key: "mechanical" },
  { name: "Electrical", color: "#F59E0B", key: "electrical" },
  { name: "Software", color: "#3B82F6", key: "software" },
  { name: "Operator Error", color: "#8B5CF6", key: "operator" },
  { name: "Planned Maintenance", color: "#10B981", key: "planned" },
];

interface StackedBarProps {
  data: MonthlyBreakdownData;
  maxValue: number;
}

function StackedBar({ data, maxValue }: StackedBarProps) {
  const total =
    data.mechanical +
    data.electrical +
    data.software +
    data.operator +
    data.planned;
  const barHeight = Math.max((total / maxValue) * 100, 5); // Minimum 5% height for visibility

  let currentOffset = 0;

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative w-12 bg-gray-200 rounded"
        style={{ height: "120px" }}
      >
        {/* Stacked segments */}
        {breakdownCategories.map((category) => {
          const value = data[
            category.key as keyof MonthlyBreakdownData
          ] as number;
          const segmentHeight = (value / total) * barHeight;
          const segment = (
            <div
              key={category.key}
              className="absolute w-full rounded transition-all duration-300 hover:opacity-80 cursor-pointer"
              style={{
                backgroundColor: category.color,
                height: `${segmentHeight}%`,
                bottom: `${currentOffset}%`,
              }}
              title={`${category.name}: ${value} hours`}
            />
          );
          currentOffset += segmentHeight;
          return segment;
        })}

        {/* Total label on top */}
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700">
          {total}h
        </div>
      </div>

      {/* Month label */}
      <div className="mt-2 text-xs text-gray-600 font-medium">{data.month}</div>
    </div>
  );
}

export default function BreakdownSummaryChart() {
  const maxValue = Math.max(
    ...breakdownData.map(
      (d) => d.mechanical + d.electrical + d.software + d.operator + d.planned,
    ),
  );

  const currentMonth = breakdownData[breakdownData.length - 1];
  const currentTotal =
    currentMonth.mechanical +
    currentMonth.electrical +
    currentMonth.software +
    currentMonth.operator +
    currentMonth.planned;

  const previousMonth = breakdownData[breakdownData.length - 2];
  const previousTotal =
    previousMonth.mechanical +
    previousMonth.electrical +
    previousMonth.software +
    previousMonth.operator +
    previousMonth.planned;

  const trend = currentTotal > previousTotal ? "up" : "down";
  const change = Math.abs(currentTotal - previousTotal);

  const yearlyTotal = breakdownData.reduce(
    (sum, month) =>
      sum +
      month.mechanical +
      month.electrical +
      month.software +
      month.operator +
      month.planned,
    0,
  );

  const categoryTotals = breakdownCategories.map((category) => ({
    ...category,
    total: breakdownData.reduce(
      (sum, month) =>
        sum + (month[category.key as keyof MonthlyBreakdownData] as number),
      0,
    ),
  }));

  return (
    <Card className="bg-white shadow-md">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-zylog-primary">
          Breakdown Summary Chart
        </CardTitle>
        <p className="text-sm text-gray-500">
          Monthly equipment breakdown analysis by category
        </p>
      </CardHeader>
      <CardContent>
        {/* Summary Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {currentTotal}h
            </div>
            <div className="text-xs text-gray-600">This Month</div>
            <div
              className={`text-xs ${trend === "up" ? "text-red-600" : "text-green-600"}`}
            >
              {trend === "up" ? "↗" : "↘"} {change}h vs last month
            </div>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">
              {categoryTotals.find((c) => c.key === "mechanical")?.total}h
            </div>
            <div className="text-xs text-gray-600">Mechanical Issues</div>
            <Badge className="mt-1 bg-red-100 text-red-800 text-xs">
              Top Category
            </Badge>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {Math.round(yearlyTotal / 12)}h
            </div>
            <div className="text-xs text-gray-600">Monthly Average</div>
          </div>
          <div className="text-center p-3 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {yearlyTotal}h
            </div>
            <div className="text-xs text-gray-600">Yearly Total</div>
          </div>
        </div>

        {/* Stacked Bar Chart */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-700 mb-4">
            Monthly Breakdown Trends
          </h4>
          <div className="flex justify-between items-end space-x-2 overflow-x-auto">
            {breakdownData.map((monthData, index) => (
              <StackedBar key={index} data={monthData} maxValue={maxValue} />
            ))}
          </div>
        </div>

        {/* Legend and Category Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Legend */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-3">
              Breakdown Categories
            </h4>
            <div className="space-y-3">
              {categoryTotals
                .sort((a, b) => b.total - a.total)
                .map((category) => (
                  <div
                    key={category.key}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: category.color }}
                      ></div>
                      <span className="text-sm text-gray-700">
                        {category.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-800">
                        {category.total}h
                      </div>
                      <div className="text-xs text-gray-500">
                        {((category.total / yearlyTotal) * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Recent Trends */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-3">Recent Trends</h4>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg">
                <div className="text-sm font-medium text-red-800">
                  Highest Breakdown Month
                </div>
                <div className="text-xs text-red-600">
                  {
                    breakdownData.reduce((max, month) => {
                      const total =
                        month.mechanical +
                        month.electrical +
                        month.software +
                        month.operator +
                        month.planned;
                      const maxTotal =
                        max.mechanical +
                        max.electrical +
                        max.software +
                        max.operator +
                        max.planned;
                      return total > maxTotal ? month : max;
                    }).month
                  }{" "}
                  -{" "}
                  {Math.max(
                    ...breakdownData.map(
                      (d) =>
                        d.mechanical +
                        d.electrical +
                        d.software +
                        d.operator +
                        d.planned,
                    ),
                  )}
                  h
                </div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-sm font-medium text-green-800">
                  Best Performance Month
                </div>
                <div className="text-xs text-green-600">
                  {
                    breakdownData.reduce((min, month) => {
                      const total =
                        month.mechanical +
                        month.electrical +
                        month.software +
                        month.operator +
                        month.planned;
                      const minTotal =
                        min.mechanical +
                        min.electrical +
                        min.software +
                        min.operator +
                        min.planned;
                      return total < minTotal ? month : min;
                    }).month
                  }{" "}
                  -{" "}
                  {Math.min(
                    ...breakdownData.map(
                      (d) =>
                        d.mechanical +
                        d.electrical +
                        d.software +
                        d.operator +
                        d.planned,
                    ),
                  )}
                  h
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-sm font-medium text-blue-800">
                  Maintenance Efficiency
                </div>
                <div className="text-xs text-blue-600">
                  {(
                    ((categoryTotals.find((c) => c.key === "planned")?.total ||
                      0) /
                      yearlyTotal) *
                    100
                  ).toFixed(1)}
                  % planned vs unplanned
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
