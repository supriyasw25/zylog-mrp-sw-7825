import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useState } from "react";
import MTBFMTTRMonthlyCharts from "./MTBFMTTRMonthlyCharts";

interface GaugeProps {
  value: number;
  max: number;
  label: string;
  unit: string;
  color: string;
  target?: number;
}

function Gauge({ value, max, label, unit, color, target }: GaugeProps) {
  const percentage = Math.min((value / max) * 100, 100);
  const targetPercentage = target ? Math.min((target / max) * 100, 100) : 0;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-20 overflow-hidden">
        <svg
          className="w-32 h-20"
          viewBox="0 0 128 64"
          style={{ transform: "rotate(0deg)" }}
        >
          {/* Background arc */}
          <path
            d="M 10 54 A 54 54 0 0 1 118 54"
            stroke="#E5E7EB"
            strokeWidth="8"
            fill="none"
          />
          {/* Progress arc */}
          <path
            d="M 10 54 A 54 54 0 0 1 118 54"
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeDasharray={`${(percentage / 100) * 169.65} 169.65`}
            strokeLinecap="round"
            className="transition-all duration-500 ease-in-out"
          />
          {/* Target line */}
          {target && (
            <line
              x1={10 + (targetPercentage / 100) * 108}
              y1="50"
              x2={10 + (targetPercentage / 100) * 108}
              y2="58"
              stroke="#EF4444"
              strokeWidth="2"
            />
          )}
        </svg>
        {/* Center value */}
        <div className="absolute inset-0 flex items-end justify-center pb-2">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-800">
              {value}
              {unit}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-2 text-sm font-medium text-gray-700">{label}</div>
      <div className="text-xs text-gray-500">
        {percentage.toFixed(1)}% of max
      </div>
      {target && (
        <div className="text-xs text-red-500">
          Target: {target}
          {unit}
        </div>
      )}
    </div>
  );
}

interface MTBFMTTRData {
  mtbf: {
    current: number;
    target: number;
    max: number;
    trend: "up" | "down" | "stable";
  };
  mttr: {
    current: number;
    target: number;
    max: number;
    trend: "up" | "down" | "stable";
  };
  reliability: number;
  availability: number;
}

const mtbfMttrData: MTBFMTTRData = {
  mtbf: {
    current: 142.5,
    target: 150,
    max: 200,
    trend: "up",
  },
  mttr: {
    current: 2.8,
    target: 2.0,
    max: 10,
    trend: "down",
  },
  reliability: 98.2,
  availability: 94.7,
};

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case "up":
      return "↗️";
    case "down":
      return "↘️";
    default:
      return "➡️";
  }
};

const getTrendColor = (trend: string, isGood: boolean) => {
  if (trend === "stable") return "text-gray-500";
  return (trend === "up" && isGood) || (trend === "down" && !isGood)
    ? "text-green-600"
    : "text-red-600";
};

export default function MTBFMTTRDetails() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Card className="bg-white shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold text-zylog-primary">
                Real Time MTBF-MTTR Details
              </CardTitle>
              <p className="text-sm text-gray-500">
                Mean Time Between Failures & Mean Time To Repair
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="text-xs"
            >
              View Monthly Charts
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <Gauge
              value={mtbfMttrData.mtbf.current}
              max={mtbfMttrData.mtbf.max}
              target={mtbfMttrData.mtbf.target}
              label="MTBF (Mean Time Between Failures)"
              unit="h"
              color="#10B981"
            />
            <Gauge
              value={mtbfMttrData.mttr.current}
              max={mtbfMttrData.mttr.max}
              target={mtbfMttrData.mttr.target}
              label="MTTR (Mean Time To Repair)"
              unit="h"
              color="#EF4444"
            />
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {mtbfMttrData.mtbf.current}h
              </div>
              <div className="text-xs text-gray-500">Current MTBF</div>
              <div
                className={`text-xs ${getTrendColor(mtbfMttrData.mtbf.trend, true)}`}
              >
                {getTrendIcon(mtbfMttrData.mtbf.trend)} Trending
              </div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">
                {mtbfMttrData.mttr.current}h
              </div>
              <div className="text-xs text-gray-500">Current MTTR</div>
              <div
                className={`text-xs ${getTrendColor(mtbfMttrData.mttr.trend, false)}`}
              >
                {getTrendIcon(mtbfMttrData.mttr.trend)} Trending
              </div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {mtbfMttrData.reliability}%
              </div>
              <div className="text-xs text-gray-500">Reliability</div>
              <Badge className="mt-1 bg-green-100 text-green-800">
                Excellent
              </Badge>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {mtbfMttrData.availability}%
              </div>
              <div className="text-xs text-gray-500">Availability</div>
              <Badge className="mt-1 bg-blue-100 text-blue-800">Good</Badge>
            </div>
          </div>

          {/* Status Indicators */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">MTBF Target Met</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-600">MTTR Above Target</span>
            </div>
            <div className="text-sm text-gray-500">
              Last Updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
        </CardContent>
      </Card>

      <MTBFMTTRMonthlyCharts
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
