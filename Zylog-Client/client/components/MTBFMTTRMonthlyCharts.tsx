import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { X, Download, Calendar, TrendingUp, TrendingDown } from "lucide-react";

interface MonthlyData {
  month: string;
  mtbf: number;
  mttr: number;
  target_mtbf: number;
  target_mttr: number;
}

const monthlyData: MonthlyData[] = [
  { month: "Jan", mtbf: 120, mttr: 3.2, target_mtbf: 150, target_mttr: 2.0 },
  { month: "Feb", mtbf: 135, mttr: 2.8, target_mtbf: 150, target_mttr: 2.0 },
  { month: "Mar", mtbf: 145, mttr: 2.5, target_mtbf: 150, target_mttr: 2.0 },
  { month: "Apr", mtbf: 142, mttr: 2.7, target_mtbf: 150, target_mttr: 2.0 },
  { month: "May", mtbf: 155, mttr: 2.1, target_mtbf: 150, target_mttr: 2.0 },
  { month: "Jun", mtbf: 148, mttr: 2.4, target_mtbf: 150, target_mttr: 2.0 },
  { month: "Jul", mtbf: 162, mttr: 1.9, target_mtbf: 150, target_mttr: 2.0 },
  { month: "Aug", mtbf: 158, mttr: 2.0, target_mtbf: 150, target_mttr: 2.0 },
  { month: "Sep", mtbf: 151, mttr: 2.3, target_mtbf: 150, target_mttr: 2.0 },
  { month: "Oct", mtbf: 165, mttr: 1.8, target_mtbf: 150, target_mttr: 2.0 },
  { month: "Nov", mtbf: 172, mttr: 1.6, target_mtbf: 150, target_mttr: 2.0 },
  { month: "Dec", mtbf: 168, mttr: 1.7, target_mtbf: 150, target_mttr: 2.0 },
];

interface BarChartProps {
  data: MonthlyData[];
  type: "mtbf" | "mttr";
  title: string;
  color: string;
  unit: string;
}

function BarChart({ data, type, title, color, unit }: BarChartProps) {
  const values = data.map((d) => d[type]);
  const targets = data.map((d) =>
    type === "mtbf" ? d.target_mtbf : d.target_mttr,
  );
  const maxValue = Math.max(...values, ...targets) * 1.1;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <div className={`w-3 h-3 ${color} rounded`}></div>
            <span className="text-xs text-gray-600">Actual</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-200 border-2 border-red-500 rounded"></div>
            <span className="text-xs text-gray-600">Target</span>
          </div>
        </div>
      </div>

      <div className="relative h-64 bg-gray-50 rounded-lg p-4">
        <div className="flex items-end justify-between h-full space-x-1">
          {data.map((item, index) => {
            const value = item[type];
            const target =
              type === "mtbf" ? item.target_mtbf : item.target_mttr;
            const barHeight = (value / maxValue) * 100;
            const targetHeight = (target / maxValue) * 100;

            return (
              <div
                key={index}
                className="flex-1 relative flex flex-col items-center"
              >
                {/* Target line */}
                <div
                  className="absolute w-full border-t-2 border-red-500 border-dashed"
                  style={{ bottom: `${targetHeight}%` }}
                ></div>

                {/* Bar */}
                <div className="w-full flex justify-center">
                  <div
                    className={`w-8 ${color} rounded-t transition-all duration-500 ease-in-out hover:opacity-80 cursor-pointer relative group`}
                    style={{ height: `${barHeight}%` }}
                  >
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs rounded py-1 px-2 whitespace-nowrap">
                      {value}
                      {unit}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-2 border-transparent border-t-gray-800"></div>
                    </div>
                  </div>
                </div>

                {/* Month label */}
                <div className="text-xs text-gray-600 mt-2">{item.month}</div>

                {/* Value label */}
                <div className="text-xs font-semibold text-gray-800">
                  {value}
                  {unit}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface MTBFMTTRMonthlyChartsProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MTBFMTTRMonthlyCharts({
  isOpen,
  onClose,
}: MTBFMTTRMonthlyChartsProps) {
  if (!isOpen) return null;

  // Calculate trends
  const latestMTBF = monthlyData[monthlyData.length - 1].mtbf;
  const previousMTBF = monthlyData[monthlyData.length - 2].mtbf;
  const mtbfTrend = latestMTBF > previousMTBF ? "up" : "down";
  const mtbfChange = Math.abs(latestMTBF - previousMTBF);

  const latestMTTR = monthlyData[monthlyData.length - 1].mttr;
  const previousMTTR = monthlyData[monthlyData.length - 2].mttr;
  const mttrTrend = latestMTTR < previousMTTR ? "up" : "down"; // Lower MTTR is better
  const mttrChange = Math.abs(latestMTTR - previousMTTR);

  const avgMTBF =
    monthlyData.reduce((sum, d) => sum + d.mtbf, 0) / monthlyData.length;
  const avgMTTR =
    monthlyData.reduce((sum, d) => sum + d.mttr, 0) / monthlyData.length;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-zylog-primary">
              MTBF & MTTR Monthly Analysis
            </h2>
            <p className="text-gray-600">
              12-month performance tracking and trends
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="flex items-center space-x-2"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">
                  {latestMTBF}h
                </div>
                <div className="text-sm text-gray-600">Current MTBF</div>
                <div className="flex items-center justify-center mt-1">
                  {mtbfTrend === "up" ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <span
                    className={`text-xs ml-1 ${mtbfTrend === "up" ? "text-green-600" : "text-red-600"}`}
                  >
                    {mtbfChange.toFixed(1)}h
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {latestMTTR}h
                </div>
                <div className="text-sm text-gray-600">Current MTTR</div>
                <div className="flex items-center justify-center mt-1">
                  {mttrTrend === "up" ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <span
                    className={`text-xs ml-1 ${mttrTrend === "up" ? "text-green-600" : "text-red-600"}`}
                  >
                    {mttrChange.toFixed(1)}h
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {avgMTBF.toFixed(1)}h
                </div>
                <div className="text-sm text-gray-600">Avg MTBF</div>
                <Badge className="mt-1 bg-blue-100 text-blue-800 text-xs">
                  12 Months
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {avgMTTR.toFixed(1)}h
                </div>
                <div className="text-sm text-gray-600">Avg MTTR</div>
                <Badge className="mt-1 bg-purple-100 text-purple-800 text-xs">
                  12 Months
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>MTBF Monthly Trend</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart
                  data={monthlyData}
                  type="mtbf"
                  title="Mean Time Between Failures"
                  color="bg-green-500"
                  unit="h"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>MTTR Monthly Trend</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart
                  data={monthlyData}
                  type="mttr"
                  title="Mean Time To Repair"
                  color="bg-orange-500"
                  unit="h"
                />
              </CardContent>
            </Card>
          </div>

          {/* Analysis Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Analysis Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">
                    MTBF Performance
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>
                        Target achievement:{" "}
                        <strong>
                          {(
                            (latestMTBF / monthlyData[0].target_mtbf) *
                            100
                          ).toFixed(1)}
                          %
                        </strong>
                      </span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>
                        Best month:{" "}
                        <strong>
                          Nov ({Math.max(...monthlyData.map((d) => d.mtbf))}h)
                        </strong>
                      </span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span>
                        Improvement trend:{" "}
                        <strong>
                          +
                          {(
                            ((latestMTBF - monthlyData[0].mtbf) /
                              monthlyData[0].mtbf) *
                            100
                          ).toFixed(1)}
                          %
                        </strong>
                      </span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">
                    MTTR Performance
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>
                        Below target:{" "}
                        <strong>
                          {latestMTTR < monthlyData[0].target_mttr
                            ? "Yes"
                            : "No"}
                        </strong>
                      </span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>
                        Best month:{" "}
                        <strong>
                          Nov ({Math.min(...monthlyData.map((d) => d.mttr))}h)
                        </strong>
                      </span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span>
                        Improvement:{" "}
                        <strong>
                          {(
                            ((monthlyData[0].mttr - latestMTTR) /
                              monthlyData[0].mttr) *
                            100
                          ).toFixed(1)}
                          %
                        </strong>
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
